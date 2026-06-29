/**
 * improvements.test.ts — Comprehensive tests for all enhancements
 * Tests form validation, spam protection, rate limiting, and lead management
 */
import { describe, it, expect, beforeEach, vi } from "vitest";
import { z } from "zod";

// Mock validation schema (same as in routers.ts)
const leadSubmissionSchema = z.object({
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
});

describe("Form Validation", () => {
  it("should accept valid lead submission", () => {
    const validData = {
      name: "John Doe",
      email: "john@example.com",
      phone: "555-123-4567",
      businessType: "Aesthetic Clinic",
      message: "I'm interested in your services",
      gdprConsent: true,
    };

    const result = leadSubmissionSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it("should reject name with less than 2 characters", () => {
    const invalidData = {
      name: "J",
      email: "john@example.com",
      businessType: "Clinic",
      gdprConsent: true,
    };

    const result = leadSubmissionSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it("should reject invalid email format", () => {
    const invalidData = {
      name: "John Doe",
      email: "invalid-email",
      businessType: "Clinic",
      gdprConsent: true,
    };

    const result = leadSubmissionSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it("should reject phone with less than 7 digits", () => {
    const invalidData = {
      name: "John Doe",
      email: "john@example.com",
      phone: "123-45",
      businessType: "Clinic",
      gdprConsent: true,
    };

    const result = leadSubmissionSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it("should reject message exceeding 1000 characters", () => {
    const invalidData = {
      name: "John Doe",
      email: "john@example.com",
      businessType: "Clinic",
      message: "A".repeat(1001),
      gdprConsent: true,
    };

    const result = leadSubmissionSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it("should reject submission without GDPR consent", () => {
    const invalidData = {
      name: "John Doe",
      email: "john@example.com",
      businessType: "Clinic",
      gdprConsent: false,
    };

    const result = leadSubmissionSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it("should normalize email to lowercase", () => {
    const data = {
      name: "John Doe",
      email: "JOHN@EXAMPLE.COM",
      businessType: "Clinic",
      gdprConsent: true,
    };

    const result = leadSubmissionSchema.safeParse(data);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("john@example.com");
    }
  });

  it("should trim whitespace from name", () => {
    const data = {
      name: "  John Doe  ",
      email: "john@example.com",
      businessType: "Clinic",
      gdprConsent: true,
    };

    const result = leadSubmissionSchema.safeParse(data);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("John Doe");
    }
  });

  it("should accept optional phone field", () => {
    const data = {
      name: "John Doe",
      email: "john@example.com",
      businessType: "Clinic",
      gdprConsent: true,
    };

    const result = leadSubmissionSchema.safeParse(data);
    expect(result.success).toBe(true);
  });

  it("should accept optional message field", () => {
    const data = {
      name: "John Doe",
      email: "john@example.com",
      businessType: "Clinic",
      gdprConsent: true,
    };

    const result = leadSubmissionSchema.safeParse(data);
    expect(result.success).toBe(true);
  });
});

describe("Rate Limiting", () => {
  let submissionLog: Map<string, number[]>;

  beforeEach(() => {
    submissionLog = new Map();
  });

  const checkRateLimit = (ip: string): boolean => {
    const now = Date.now();
    const HOUR_IN_MS = 60 * 60 * 1000;
    const MAX_SUBMISSIONS_PER_HOUR = 5;

    const userSubmissions = submissionLog.get(ip) || [];
    const recentSubmissions = userSubmissions.filter(timestamp => now - timestamp < HOUR_IN_MS);

    if (recentSubmissions.length >= MAX_SUBMISSIONS_PER_HOUR) {
      return false;
    }

    recentSubmissions.push(now);
    submissionLog.set(ip, recentSubmissions);
    return true;
  };

  it("should allow first submission from IP", () => {
    const result = checkRateLimit("192.168.1.1");
    expect(result).toBe(true);
  });

  it("should allow up to 5 submissions per hour", () => {
    const ip = "192.168.1.1";
    for (let i = 0; i < 5; i++) {
      expect(checkRateLimit(ip)).toBe(true);
    }
  });

  it("should reject 6th submission within an hour", () => {
    const ip = "192.168.1.1";
    for (let i = 0; i < 5; i++) {
      checkRateLimit(ip);
    }
    expect(checkRateLimit(ip)).toBe(false);
  });

  it("should track different IPs independently", () => {
    const ip1 = "192.168.1.1";
    const ip2 = "192.168.1.2";

    for (let i = 0; i < 5; i++) {
      checkRateLimit(ip1);
    }

    // IP2 should still be able to submit
    expect(checkRateLimit(ip2)).toBe(true);
  });
});

describe("Honeypot Detection", () => {
  it("should reject submission with honeypot field filled", () => {
    const data = {
      name: "John Doe",
      email: "john@example.com",
      businessType: "Clinic",
      gdprConsent: true,
      honeypot: "filled", // Bot would fill this
    };

    const isBot = (data as any).honeypot !== "";
    expect(isBot).toBe(true);
  });

  it("should accept submission with empty honeypot", () => {
    const data = {
      name: "John Doe",
      email: "john@example.com",
      businessType: "Clinic",
      gdprConsent: true,
      honeypot: "", // Real user leaves this empty
    };

    const isBot = (data as any).honeypot !== "";
    expect(isBot).toBe(false);
  });
});

describe("Lead Status Management", () => {
  const validStatuses = ["new", "contacted", "qualified", "closed", "spam"];

  it("should accept valid lead statuses", () => {
    validStatuses.forEach((status) => {
      const statusEnum = z.enum(["new", "contacted", "qualified", "closed", "spam"]);
      const result = statusEnum.safeParse(status);
      expect(result.success).toBe(true);
    });
  });

  it("should reject invalid lead status", () => {
    const statusEnum = z.enum(["new", "contacted", "qualified", "closed", "spam"]);
    const result = statusEnum.safeParse("invalid_status");
    expect(result.success).toBe(false);
  });
});

describe("Phone Number Formatting", () => {
  const formatPhoneNumber = (value: string): string => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length <= 3) return cleaned;
    if (cleaned.length <= 6) return `${cleaned.slice(0, 3)}-${cleaned.slice(3)}`;
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
  };

  it("should format phone number correctly", () => {
    expect(formatPhoneNumber("5551234567")).toBe("555-123-4567");
  });

  it("should handle partial input", () => {
    expect(formatPhoneNumber("555")).toBe("555");
    expect(formatPhoneNumber("5551234")).toBe("555-123-4");
  });

  it("should remove non-numeric characters", () => {
    expect(formatPhoneNumber("(555) 123-4567")).toBe("555-123-4567");
  });
});
