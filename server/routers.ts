import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { notifyOwner } from "./_core/notification";
import { sendAllNotifications } from "./notifications";
import { COOKIE_NAME } from "@shared/const";
import { createLead, getLeads, getLeadById, updateLeadStatus, getLeadCount } from "./db";
import { handleTelegramCallback, getMetrics, processQueuedMessages } from "./telegram";

const RAPIDFUNNEL_WEBHOOK_URL = "https://thrivewithtwtapp.com/dc/539/359986/20884010";

// Simple in-memory rate limiter (IP -> submission timestamps)
const submissionLog = new Map<string, number[]>();
const MAX_SUBMISSIONS_PER_HOUR = 5;
const HOUR_IN_MS = 60 * 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const userSubmissions = submissionLog.get(ip) || [];
  
  // Remove submissions older than 1 hour
  const recentSubmissions = userSubmissions.filter(timestamp => now - timestamp < HOUR_IN_MS);
  
  if (recentSubmissions.length >= MAX_SUBMISSIONS_PER_HOUR) {
    return false; // Rate limit exceeded
  }
  
  // Add current submission
  recentSubmissions.push(now);
  submissionLog.set(ip, recentSubmissions);
  
  return true; // Rate limit OK
}

function getClientIP(req: any): string {
  return (
    req.headers["x-forwarded-for"]?.split(",")[0].trim() ||
    req.headers["x-real-ip"] ||
    req.socket?.remoteAddress ||
    "unknown"
  );
}

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  leads: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string()
            .min(2, "Name must be at least 2 characters")
            .max(100, "Name must not exceed 100 characters")
            .trim(),
          email: z.string()
            .email("Invalid email address")
            .max(255, "Email must not exceed 255 characters")
            .toLowerCase(),
          phone: z.string()
            .optional()
            .refine(
              (val) => !val || /^[\d\s\-\+\(\)]+$/.test(val),
              "Phone number contains invalid characters"
            )
            .refine(
              (val) => !val || val.replace(/\D/g, "").length >= 7,
              "Phone number must have at least 7 digits"
            ),
          businessType: z.string()
            .min(1, "Business type is required")
            .max(100, "Business type must not exceed 100 characters"),
          message: z.string()
            .optional()
            .refine(
              (val) => !val || val.length <= 1000,
              "Message must not exceed 1000 characters"
            ),
          gdprConsent: z.boolean()
            .refine(
              (val) => val === true,
              "You must accept the privacy policy to continue"
            ),
        })
      )
      .mutation(async ({ input, ctx }) => {
        try {
          // Rate limiting check
          const clientIP = getClientIP(ctx.req);
          if (!checkRateLimit(clientIP)) {
            console.warn(`Rate limit exceeded for IP: ${clientIP}`);
            return {
              success: false,
              error: "Too many submissions. Please try again later.",
            };
          }

          const response = await fetch(RAPIDFUNNEL_WEBHOOK_URL, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name: input.name,
              email: input.email,
              phone: input.phone || "",
              businessType: input.businessType || "",
              message: input.message || "",
              timestamp: new Date().toISOString(),
              ip: clientIP,
            }),
          });

          if (!response.ok) {
            console.error("RapidFunnel webhook error:", response.status, response.statusText);
            return {
              success: false,
              error: "Failed to submit lead. Please try again.",
            };
          }

          // Save lead to database
          try {
            await createLead({
              name: input.name,
              email: input.email,
              phone: input.phone || null,
              businessType: input.businessType || null,
              message: input.message || null,
              source: "website",
              ipAddress: clientIP,
              status: "new",
            });
          } catch (dbError) {
            console.error("Failed to save lead to database:", dbError);
          }

          // Send multi-platform notifications (Telegram, Slack, Email)
          try {
            const notificationResult = await sendAllNotifications(
              {
                name: input.name,
                email: input.email,
                phone: input.phone,
                businessType: input.businessType,
                message: input.message,
              },
              notifyOwner
            );

            if (!notificationResult.allSuccessful) {
              console.warn(
                "⚠️ Some notifications failed. Status:",
                notificationResult
              );
            }
          } catch (notificationError) {
            console.error("❌ Notification system error:", notificationError);
            // Don't fail the lead submission if notifications fail
          }

          return {
            success: true,
            message: "Lead submitted successfully!",
          };
        } catch (error) {
          console.error("Lead submission error:", error);
          return {
            success: false,
            error: "An error occurred. Please try again later.",
          };
        }
      }),

    // Admin endpoints for lead management
    list: protectedProcedure
      .input(
        z.object({
          limit: z.number().min(1).max(100).default(50),
          offset: z.number().min(0).default(0),
          status: z.string().optional(),
          search: z.string().optional(),
        })
      )
      .query(async ({ input, ctx }) => {
        // Only admins can view leads
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized");
        }

        const leads = await getLeads(input.limit, input.offset, input.status, input.search);
        const total = await getLeadCount(input.status);

        return {
          leads,
          total,
          page: Math.floor(input.offset / input.limit) + 1,
          pages: Math.ceil(total / input.limit),
        };
      }),

    get: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized");
        }

        return await getLeadById(input.id);
      }),

    updateStatus: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["new", "contacted", "qualified", "closed", "spam"]),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized");
        }

        return await updateLeadStatus(input.id, input.status, input.notes);
      }),

    stats: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user?.role !== "admin") {
        throw new Error("Unauthorized");
      }

      const newCount = await getLeadCount("new");
      const contactedCount = await getLeadCount("contacted");
      const qualifiedCount = await getLeadCount("qualified");
      const closedCount = await getLeadCount("closed");
      const spamCount = await getLeadCount("spam");
      const totalCount = newCount + contactedCount + qualifiedCount + closedCount + spamCount;

      return {
        total: totalCount,
        new: newCount,
        contacted: contactedCount,
        qualified: qualifiedCount,
        closed: closedCount,
        spam: spamCount,
      };
    }),

    exportAll: protectedProcedure
      .input(
        z.object({
          status: z.string().optional(),
        })
      )
      .query(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized");
        }

        const leads = await getLeads(10000, 0, input.status, undefined);
        
        return {
          leads,
          count: leads.length,
          timestamp: new Date().toISOString(),
        };
      }),
  }),

  telegram: router({
    webhook: publicProcedure
      .input(
        z.object({
          update_id: z.number(),
          callback_query: z.object({
            id: z.string(),
            from: z.object({
              id: z.number(),
              first_name: z.string(),
            }),
            data: z.string(),
            message: z.object({
              message_id: z.number(),
              chat: z.object({ id: z.number() }),
            }).optional(),
          }).optional(),
        })
      )
      .mutation(async ({ input }) => {
        if (!input.callback_query) {
          return { ok: true };
        }

        const success = await handleTelegramCallback(input.callback_query);
        return { ok: success };
      }),

    metrics: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user?.role !== "admin") {
        throw new Error("Unauthorized");
      }

      const metrics = await getMetrics();
      return metrics || {
        totalSent: 0,
        totalFailed: 0,
        totalRetried: 0,
        averageDeliveryTime: 0,
        successRate: "0.00",
      };
    }),

    processQueue: protectedProcedure.mutation(async ({ ctx }) => {
      if (ctx.user?.role !== "admin") {
        throw new Error("Unauthorized");
      }

      const result = await processQueuedMessages();
      return result;
    }),
  }),
});
export type AppRouter = typeof appRouter;
