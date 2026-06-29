/**
 * Multi-platform notification system for lead management
 * Sends notifications to Telegram, Slack, and Email simultaneously
 */

import { ENV } from "./_core/env";

export interface LeadNotificationData {
  name: string;
  email: string;
  phone?: string;
  businessType?: string;
  message?: string;
  id?: string;
}

/**
 * Format lead data for Telegram notification (HTML format)
 */
function formatTelegramMessage(lead: LeadNotificationData): string {
  return `🎯 <b>New Lead - Veritas of Grace</b>

👤 <b>Name:</b> ${escapeHtml(lead.name)}
📧 <b>Email:</b> ${escapeHtml(lead.email)}
📱 <b>Phone:</b> ${lead.phone ? escapeHtml(lead.phone) : "Not provided"}
🏢 <b>Business:</b> ${lead.businessType ? escapeHtml(lead.businessType) : "Not specified"}
💬 <b>Message:</b> ${lead.message ? escapeHtml(lead.message) : "No message"}

⏰ <i>Submitted at ${new Date().toLocaleString()}</i>`;
}

/**
 * Format lead data for Slack notification (Markdown format)
 */
function formatSlackMessage(lead: LeadNotificationData): string {
  return `🎯 *New Lead - Veritas of Grace*

👤 *Name:* ${lead.name}
📧 *Email:* ${lead.email}
📱 *Phone:* ${lead.phone || "Not provided"}
🏢 *Business:* ${lead.businessType || "Not specified"}
💬 *Message:* ${lead.message || "No message"}

⏰ _Submitted at ${new Date().toLocaleString()}_`;
}

/**
 * Escape HTML special characters for Telegram
 */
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

/**
 * Build interactive keyboard markup for Telegram buttons
 */
function buildTelegramKeyboard(leadId: string) {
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

/**
 * Send notification to Telegram
 */
export async function sendTelegramNotification(lead: LeadNotificationData): Promise<boolean> {
  if (!ENV.telegramBotToken || !ENV.telegramChatId) {
    console.warn("⚠️ Telegram credentials not configured - skipping Telegram notification");
    return false;
  }

  try {
    const url = `https://api.telegram.org/bot${ENV.telegramBotToken}/sendMessage`;
    const message = formatTelegramMessage(lead);
    const keyboard = lead.id ? buildTelegramKeyboard(lead.id) : undefined;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: ENV.telegramChatId,
        text: message,
        parse_mode: "HTML",
        ...(keyboard && { reply_markup: keyboard }),
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("❌ Telegram notification failed:", response.status, error);
      return false;
    }

    console.log("✅ Telegram notification sent successfully with interactive buttons");
    return true;
  } catch (error) {
    console.error("❌ Telegram notification error:", error);
    return false;
  }
}

/**
 * Send notification to Slack
 */
export async function sendSlackNotification(lead: LeadNotificationData): Promise<boolean> {
  if (!ENV.slackWebhookUrl) {
    console.warn("⚠️ Slack webhook not configured - skipping Slack notification");
    return false;
  }

  try {
    const message = formatSlackMessage(lead);

    const response = await fetch(ENV.slackWebhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: message,
        blocks: [
          {
            type: "section",
            text: {
              type: "mrkdwn",
              text: message,
            },
          },
          {
            type: "divider",
          },
          {
            type: "actions",
            elements: [
              {
                type: "button",
                text: {
                  type: "plain_text",
                  text: "View in RapidFunnel",
                  emoji: true,
                },
                url: "https://thrivewithtwtapp.com/",
                style: "primary",
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("❌ Slack notification failed:", response.status, error);
      return false;
    }

    console.log("✅ Slack notification sent successfully");
    return true;
  } catch (error) {
    console.error("❌ Slack notification error:", error);
    return false;
  }
}

/**
 * Send email notification to owner addresses
 * Uses Manus built-in notification system
 */
export async function sendEmailNotification(
  lead: LeadNotificationData,
  notifyOwnerFn: (payload: { title: string; content: string }) => Promise<boolean>
): Promise<boolean> {
  if (!ENV.ownerEmail1 && !ENV.ownerEmail2) {
    console.warn("⚠️ Email addresses not configured - skipping email notification");
    return false;
  }

  try {
    const emailContent = `New Lead Submission - Veritas of Grace

Customer Details:
─────────────────
Name: ${lead.name}
Email: ${lead.email}
Phone: ${lead.phone || "Not provided"}
Business Type: ${lead.businessType || "Not specified"}

Message:
─────────────────
${lead.message || "No message provided"}

─────────────────
Submitted: ${new Date().toLocaleString()}
Source: Veritas of Grace Website

Next Steps:
1. Review lead in RapidFunnel CRM
2. Schedule consultation via Google Calendar
3. Send confirmation email to customer
4. Add to nurture sequence`;

    await notifyOwnerFn({
      title: "New Lead Submission - Veritas of Grace",
      content: emailContent,
    });

    console.log("✅ Email notification sent successfully");
    return true;
  } catch (error) {
    console.error("❌ Email notification error:", error);
    return false;
  }
}

/**
 * Send all notifications simultaneously
 * Returns summary of delivery status
 */
export async function sendAllNotifications(
  lead: LeadNotificationData,
  notifyOwnerFn: (payload: { title: string; content: string }) => Promise<boolean>
): Promise<{
  telegram: boolean;
  slack: boolean;
  email: boolean;
  allSuccessful: boolean;
}> {
  console.log(`\n📨 Sending notifications for lead: ${lead.name} (${lead.email})`);

  const results = await Promise.all([
    sendTelegramNotification(lead),
    sendSlackNotification(lead),
    sendEmailNotification(lead, notifyOwnerFn),
  ]);

  const [telegram, slack, email] = results;
  const allSuccessful = telegram || slack || email; // At least one should succeed

  console.log(`\n📊 Notification Summary:`);
  console.log(`   Telegram: ${telegram ? "✅ Sent" : "⏭️ Skipped"}`);
  console.log(`   Slack: ${slack ? "✅ Sent" : "⏭️ Skipped"}`);
  console.log(`   Email: ${email ? "✅ Sent" : "⏭️ Skipped"}`);
  console.log(`   Overall: ${allSuccessful ? "✅ Success" : "❌ All failed"}\n`);

  return {
    telegram,
    slack,
    email,
    allSuccessful,
  };
}
