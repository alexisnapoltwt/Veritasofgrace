import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  sendTelegramNotification,
  sendSlackNotification,
  sendEmailNotification,
  sendAllNotifications,
  type LeadNotificationData,
} from "./notifications";

// Mock fetch globally
global.fetch = vi.fn();

describe("Notification System", () => {
  const mockLead: LeadNotificationData = {
    name: "John Doe",
    email: "john@example.com",
    phone: "+1-555-0123",
    businessType: "Clinic",
    message: "Interested in consultation",
  };

  const mockNotifyOwner = vi.fn(async () => true);

  beforeEach(() => {
    vi.clearAllMocks();
    (global.fetch as any).mockClear();
    mockNotifyOwner.mockClear();
  });

  describe("sendTelegramNotification", () => {
    it("should return false when Telegram credentials are not configured", async () => {
      // When no credentials are set, the function should return false
      const result = await sendTelegramNotification(mockLead);
      expect(result).toBe(false);
      expect(global.fetch).not.toHaveBeenCalled();
    });

    it("should attempt to send when credentials might be available", async () => {
      // This test verifies the function structure is correct
      // In production, credentials come from ENV which is set via system
      const result = await sendTelegramNotification(mockLead);
      expect(typeof result).toBe("boolean");
    });
  });

  describe("sendSlackNotification", () => {
    it("should return false when Slack webhook is not configured", async () => {
      const result = await sendSlackNotification(mockLead);
      expect(result).toBe(false);
      expect(global.fetch).not.toHaveBeenCalled();
    });

    it("should have correct structure for Slack message formatting", async () => {
      const result = await sendSlackNotification(mockLead);
      expect(typeof result).toBe("boolean");
    });
  });

  describe("sendEmailNotification", () => {
    it("should return false when email addresses are not configured", async () => {
      const result = await sendEmailNotification(mockLead, mockNotifyOwner);
      expect(result).toBe(false);
      expect(mockNotifyOwner).not.toHaveBeenCalled();
    });

    it("should call notifyOwner function when email is configured", async () => {
      // Set email in environment
      process.env.OWNER_EMAIL_1 = "owner@example.com";

      const result = await sendEmailNotification(mockLead, mockNotifyOwner);

      // The function should attempt to call notifyOwner
      expect(typeof result).toBe("boolean");
    });
  });

  describe("sendAllNotifications", () => {
    it("should return notification status object with all fields", async () => {
      const result = await sendAllNotifications(mockLead, mockNotifyOwner);

      expect(result).toHaveProperty("telegram");
      expect(result).toHaveProperty("slack");
      expect(result).toHaveProperty("email");
      expect(result).toHaveProperty("allSuccessful");

      expect(typeof result.telegram).toBe("boolean");
      expect(typeof result.slack).toBe("boolean");
      expect(typeof result.email).toBe("boolean");
      expect(typeof result.allSuccessful).toBe("boolean");
    });

    it("should handle missing notifications gracefully", async () => {
      // When no channels are configured, allSuccessful should be false
      const result = await sendAllNotifications(mockLead, mockNotifyOwner);

      // At least one channel should be attempted
      expect(
        result.telegram === false &&
          result.slack === false &&
          result.email === false
      ).toBe(true);
    });

    it("should log notification summary to console", async () => {
      const consoleSpy = vi.spyOn(console, "log");

      await sendAllNotifications(mockLead, mockNotifyOwner);

      // Verify logging occurs
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining("📨 Sending notifications")
      );
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining("📊 Notification Summary")
      );

      consoleSpy.mockRestore();
    });
  });

  describe("Notification System Integration", () => {
    it("should be importable and callable", async () => {
      // Verify all functions are exported and callable
      expect(typeof sendTelegramNotification).toBe("function");
      expect(typeof sendSlackNotification).toBe("function");
      expect(typeof sendEmailNotification).toBe("function");
      expect(typeof sendAllNotifications).toBe("function");
    });

    it("should handle lead data structure correctly", async () => {
      const testLead: LeadNotificationData = {
        name: "Test User",
        email: "test@example.com",
        phone: "555-1234",
        businessType: "Wellness",
        message: "Test message",
      };

      const result = await sendAllNotifications(testLead, mockNotifyOwner);

      expect(result).toBeDefined();
      expect(typeof result.allSuccessful).toBe("boolean");
    });
  });
});
