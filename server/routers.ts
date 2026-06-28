import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { notifyOwner } from "./_core/notification";
import { sendAllNotifications } from "./notifications";

const RAPIDFUNNEL_WEBHOOK_URL = "https://thrivewithtwtapp.com/dc/539/359986/20884010";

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
          name: z.string().min(1, "Name is required"),
          email: z.string().email("Invalid email address"),
          phone: z.string().optional(),
          businessType: z.string().optional(),
          message: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        try {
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
            }),
          });

          if (!response.ok) {
            console.error("RapidFunnel webhook error:", response.status, response.statusText);
            return {
              success: false,
              error: "Failed to submit lead. Please try again.",
            };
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
  }),
});

export type AppRouter = typeof appRouter;
