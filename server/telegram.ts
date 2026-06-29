/**
 * Comprehensive Telegram Bot Service
 * Implements all 7 optimizations:
 * 1. Retry logic with exponential backoff
 * 2. Message queuing system
 * 3. Interactive buttons
 * 4. Rate limiting
 * 5. Webhook handler for callbacks
 * 6. Metrics collection
 * 7. Message templates
 */

import { ENV } from "./_core/env";
import { getDb } from "./db";
import { telegramQueue, telegramMetrics, telegramCallbacks, telegramTemplates, leads } from "../drizzle/schema";
import { eq, and, lte, lt } from "drizzle-orm";

// ============================================================================
// 1. RETRY LOGIC WITH EXPONENTIAL BACKOFF
// ============================================================================

interface RetryConfig {
  maxAttempts: number;
  initialDelayMs: number;
  maxDelayMs: number;
}

const DEFAULT_RETRY_CONFIG: RetryConfig = {
  maxAttempts: 3,
  initialDelayMs: 1000, // 1 second
  maxDelayMs: 60000, // 60 seconds
};

function calculateBackoffDelay(attempt: number, config: RetryConfig): number {
  const exponentialDelay = config.initialDelayMs * Math.pow(2, attempt - 1);
  return Math.min(exponentialDelay, config.maxDelayMs);
}

async function sendWithRetry(
  url: string,
  payload: any,
  config: RetryConfig = DEFAULT_RETRY_CONFIG
): Promise<{ success: boolean; error?: string }> {
  for (let attempt = 1; attempt <= config.maxAttempts; attempt++) {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        return { success: true };
      }

      // Retry on server errors (5xx)
      if (response.status >= 500 && attempt < config.maxAttempts) {
        const delay = calculateBackoffDelay(attempt, config);
        console.log(`⏳ Retrying in ${delay}ms (attempt ${attempt}/${config.maxAttempts})`);
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }

      // Don't retry on client errors (4xx)
      const errorText = await response.text();
      return {
        success: false,
        error: `HTTP ${response.status}: ${errorText}`,
      };
    } catch (error) {
      if (attempt < config.maxAttempts) {
        const delay = calculateBackoffDelay(attempt, config);
        console.log(`⏳ Retrying in ${delay}ms (attempt ${attempt}/${config.maxAttempts})`);
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  return {
    success: false,
    error: "Max retries exceeded",
  };
}

// ============================================================================
// 2. RATE LIMITING
// ============================================================================

class TelegramRateLimiter {
  private requestTimes: number[] = [];
  private readonly maxRequests = 30; // Telegram allows ~30 requests/second
  private readonly windowMs = 1000;

  async waitIfNeeded(): Promise<void> {
    const now = Date.now();
    this.requestTimes = this.requestTimes.filter(
      time => now - time < this.windowMs
    );

    if (this.requestTimes.length >= this.maxRequests) {
      const oldestRequest = this.requestTimes[0];
      const waitTime = this.windowMs - (now - oldestRequest);
      console.log(`⏱️ Rate limit: waiting ${waitTime}ms`);
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }

    this.requestTimes.push(now);
  }
}

const rateLimiter = new TelegramRateLimiter();

// ============================================================================
// 3. INTERACTIVE BUTTONS & KEYBOARD MARKUP
// ============================================================================

interface TelegramButton {
  text: string;
  callback_data: string;
}

interface TelegramKeyboard {
  inline_keyboard: TelegramButton[][];
}

function buildLeadActionKeyboard(leadId: number): TelegramKeyboard {
  return {
    inline_keyboard: [
      [
        {
          text: "✅ Contacted",
          callback_data: `lead_contacted_${leadId}`,
        },
        {
          text: "⭐ Qualified",
          callback_data: `lead_qualified_${leadId}`,
        },
      ],
      [
        {
          text: "🔴 Rejected",
          callback_data: `lead_rejected_${leadId}`,
        },
        {
          text: "📋 View Details",
          callback_data: `lead_details_${leadId}`,
        },
      ],
      [
        {
          text: "📧 Send Email",
          callback_data: `lead_email_${leadId}`,
        },
        {
          text: "📅 Schedule Call",
          callback_data: `lead_schedule_${leadId}`,
        },
      ],
    ],
  };
}

// ============================================================================
// 4. MESSAGE TEMPLATES
// ============================================================================

interface MessageTemplate {
  name: string;
  content: string;
  variables: string[];
}

const DEFAULT_TEMPLATES: Record<string, MessageTemplate> = {
  newLead: {
    name: "New Lead",
    content: `🎯 <b>New Lead - Veritas of Grace</b>

👤 <b>Name:</b> {{name}}
📧 <b>Email:</b> {{email}}
📱 <b>Phone:</b> {{phone}}
🏢 <b>Business:</b> {{businessType}}

💬 <b>Message:</b>
{{message}}

⏰ <i>Submitted at {{submittedAt}}</i>`,
    variables: ["name", "email", "phone", "businessType", "message", "submittedAt"],
  },
  leadUpdate: {
    name: "Lead Status Update",
    content: `📊 <b>Lead Status Updated</b>

👤 <b>Name:</b> {{name}}
📧 <b>Email:</b> {{email}}
🔄 <b>New Status:</b> {{status}}
📝 <b>Notes:</b> {{notes}}

⏰ <i>Updated at {{updatedAt}}</i>`,
    variables: ["name", "email", "status", "notes", "updatedAt"],
  },
};

function renderTemplate(template: MessageTemplate, data: Record<string, any>): string {
  let content = template.content;
  template.variables.forEach(variable => {
    const value = data[variable] || "N/A";
    content = content.replace(`{{${variable}}}`, String(value));
  });
  return content;
}

function escapeHtml(text: string): string {
  const map: { [key: string]: string } = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

// ============================================================================
// 5. MESSAGE QUEUING SYSTEM
// ============================================================================

export interface QueuedMessage {
  leadId: number;
  messageText: string;
  maxAttempts?: number;
}

export async function queueTelegramMessage(message: QueuedMessage): Promise<boolean> {
  try {
    const db = await getDb();
    if (!db) throw new Error("Database not available");
    
    await db.insert(telegramQueue).values({
      leadId: message.leadId,
      messageText: message.messageText,
      status: "pending",
      attempts: 0,
      maxAttempts: message.maxAttempts || 3,
      nextRetryAt: new Date(),
    });

    console.log(`📨 Message queued for lead ${message.leadId}`);
    return true;
  } catch (error) {
    console.error("❌ Failed to queue message:", error);
    return false;
  }
}

export async function processQueuedMessages(): Promise<{
  processed: number;
  successful: number;
  failed: number;
}> {
  const db = await getDb();
  if (!db) return { processed: 0, successful: 0, failed: 0 };
  
  const now = new Date();

  // Get pending messages that are ready to be retried
  const pendingMessages = await db
    .select()
    .from(telegramQueue)
    .where(
      and(
        eq(telegramQueue.status, "pending"),
        lte(telegramQueue.nextRetryAt, now),
        lt(telegramQueue.attempts, telegramQueue.maxAttempts)
      )
    )
    .limit(10); // Process max 10 messages per run

  let successful = 0;
  let failed = 0;

  for (const msg of pendingMessages) {
    const result = await sendWithRetry(
      `https://api.telegram.org/bot${ENV.telegramBotToken}/sendMessage`,
      {
        chat_id: ENV.telegramChatId,
        text: msg.messageText,
        parse_mode: "HTML",
      }
    );

    if (result.success) {
      await db
        .update(telegramQueue)
        .set({
          status: "sent",
          sentAt: new Date(),
        })
        .where(eq(telegramQueue.id, msg.id));

      successful++;
      await recordMetric("sent");
    } else {
      const nextRetry = new Date(
        Date.now() + calculateBackoffDelay(msg.attempts + 1, DEFAULT_RETRY_CONFIG)
      );

      await db
        .update(telegramQueue)
        .set({
          attempts: msg.attempts + 1,
          nextRetryAt: nextRetry,
          lastError: result.error,
          status: msg.attempts + 1 >= msg.maxAttempts ? "failed" : "pending",
        })
        .where(eq(telegramQueue.id, msg.id));

      failed++;
      await recordMetric("failed");
    }
  }

  console.log(`✅ Queue processed: ${successful} sent, ${failed} failed`);
  return {
    processed: pendingMessages.length,
    successful,
    failed,
  };
}

// ============================================================================
// 6. METRICS COLLECTION
// ============================================================================

async function recordMetric(type: "sent" | "failed" | "retried"): Promise<void> {
  try {
    const db = await getDb();
    if (!db) return;
    
    const metrics = await db.select().from(telegramMetrics).limit(1);

    if (metrics.length === 0) {
      // Initialize metrics
      await db.insert(telegramMetrics).values({
        totalSent: type === "sent" ? 1 : 0,
        totalFailed: type === "failed" ? 1 : 0,
        totalRetried: type === "retried" ? 1 : 0,
        averageDeliveryTime: 0,
        successRate: type === "sent" ? "100.00" : "0.00",
        lastSentAt: type === "sent" ? new Date() : undefined,
        lastFailureAt: type === "failed" ? new Date() : undefined,
      });
    } else {
      const current = metrics[0];
      const newTotal = current.totalSent + current.totalFailed;
      const newSuccessRate = newTotal > 0
        ? ((current.totalSent + (type === "sent" ? 1 : 0)) / (newTotal + 1) * 100).toFixed(2)
        : "0.00";

      await db
        .update(telegramMetrics)
        .set({
          totalSent: current.totalSent + (type === "sent" ? 1 : 0),
          totalFailed: current.totalFailed + (type === "failed" ? 1 : 0),
          totalRetried: current.totalRetried + (type === "retried" ? 1 : 0),
          successRate: newSuccessRate,
          lastSentAt: type === "sent" ? new Date() : current.lastSentAt,
          lastFailureAt: type === "failed" ? new Date() : current.lastFailureAt,
        });
    }
  } catch (error) {
    console.error("❌ Failed to record metric:", error);
  }
}

export async function getMetrics() {
  try {
    const db = await getDb();
    if (!db) return null;
    
    const metrics = await db.select().from(telegramMetrics).limit(1);
    return metrics[0] || null;
  } catch (error) {
    console.error("❌ Failed to get metrics:", error);
    return null;
  }
}

// ============================================================================
// 7. WEBHOOK HANDLER FOR CALLBACKS
// ============================================================================

export interface CallbackQuery {
  id: string;
  from: { id: number; first_name: string };
  data: string;
  message?: { message_id: number; chat: { id: number } };
}

export async function handleTelegramCallback(query: CallbackQuery): Promise<boolean> {
  try {
    const db = await getDb();
    if (!db) return false;
    
    const [action, leadIdStr] = query.data.split("_");
    const leadId = parseInt(leadIdStr);

    // Log the callback
    await db.insert(telegramCallbacks).values({
      leadId,
      callbackData: query.data,
      action,
      actionValue: leadIdStr,
      userId: String(query.from.id),
      result: "pending",
    });

    // Process the action
    let updateData: any = {};

    switch (action) {
      case "lead":
        const subAction = query.data.split("_")[1];
        switch (subAction) {
          case "contacted":
            updateData = { status: "contacted", contactedAt: new Date() };
            break;
          case "qualified":
            updateData = { status: "qualified" };
            break;
          case "rejected":
            updateData = { status: "spam" };
            break;
          case "details":
          case "email":
          case "schedule":
            // These require additional processing
            console.log(`📋 Action ${subAction} requires manual processing`);
            break;
        }

        if (Object.keys(updateData).length > 0) {
          await db
            .update(leads)
            .set(updateData)
            .where(eq(leads.id, leadId));

          // Update callback status
          await db
            .update(telegramCallbacks)
            .set({
              result: "success",
              processedAt: new Date(),
            })
            .where(eq(telegramCallbacks.callbackData, query.data));

          console.log(`✅ Lead ${leadId} updated to ${updateData.status}`);
        }
        break;
    }

    // Answer callback query (remove loading state from button)
    await answerCallbackQuery(query.id, `✅ Action completed!`);
    return true;
  } catch (error) {
    console.error("❌ Failed to handle callback:", error);
    await answerCallbackQuery(query.id, "❌ Error processing action");
    return false;
  }
}

async function answerCallbackQuery(callbackQueryId: string, text: string): Promise<void> {
  try {
    const url = `https://api.telegram.org/bot${ENV.telegramBotToken}/answerCallbackQuery`;
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        callback_query_id: callbackQueryId,
        text,
        show_alert: false,
      }),
    });
  } catch (error) {
    console.error("❌ Failed to answer callback query:", error);
  }
}

// ============================================================================
// MAIN SEND FUNCTION
// ============================================================================

export interface SendTelegramOptions {
  leadId: number;
  message: string;
  keyboard?: TelegramKeyboard;
  useQueue?: boolean;
  template?: string;
  templateData?: Record<string, any>;
}

export async function sendTelegramNotification(options: SendTelegramOptions): Promise<boolean> {
  if (!ENV.telegramBotToken || !ENV.telegramChatId) {
    console.warn("⚠️ Telegram credentials not configured");
    return false;
  }

  try {
    // Render template if provided
    let messageText = options.message;
    if (options.template && options.templateData) {
      const template = DEFAULT_TEMPLATES[options.template];
      if (template) {
        messageText = renderTemplate(template, options.templateData);
      }
    }

    // Escape HTML
    messageText = messageText
      .split("\n")
      .map(line => escapeHtml(line))
      .join("\n");

    // Queue message if requested
    if (options.useQueue) {
      return await queueTelegramMessage({
        leadId: options.leadId,
        messageText,
      });
    }

    // Send immediately with rate limiting
    await rateLimiter.waitIfNeeded();

    const payload: any = {
      chat_id: ENV.telegramChatId,
      text: messageText,
      parse_mode: "HTML",
    };

    if (options.keyboard) {
      payload.reply_markup = options.keyboard;
    }

    const result = await sendWithRetry(
      `https://api.telegram.org/bot${ENV.telegramBotToken}/sendMessage`,
      payload
    );

    if (result.success) {
      console.log(`✅ Telegram notification sent for lead ${options.leadId}`);
      await recordMetric("sent");
      return true;
    } else {
      console.error(`❌ Failed to send Telegram notification: ${result.error}`);
      await recordMetric("failed");
      return false;
    }
  } catch (error) {
    console.error("❌ Telegram notification error:", error);
    await recordMetric("failed");
    return false;
  }
}

// ============================================================================
// INITIALIZATION
// ============================================================================

/**
 * Start the queue processor job (should be called once on server startup)
 */
export function startQueueProcessor(intervalMs: number = 30000): NodeJS.Timer {
  console.log("🚀 Starting Telegram queue processor");
  return setInterval(() => {
    processQueuedMessages().catch(error => {
      console.error("❌ Queue processor error:", error);
    });
  }, intervalMs);
}
