import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// TODO: Add your tables here

/**
 * Leads table for storing form submissions from the contact form.
 * Tracks all lead information, status, and timestamps.
 */
export const leads = mysqlTable("leads", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  businessType: varchar("businessType", { length: 100 }),
  message: text("message"),
  status: mysqlEnum("status", ["new", "contacted", "qualified", "closed", "spam"]).default("new").notNull(),
  notes: text("notes"),
  source: varchar("source", { length: 100 }).default("website").notNull(),
  ipAddress: varchar("ipAddress", { length: 45 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  contactedAt: timestamp("contactedAt"),
});

export type Lead = typeof leads.$inferSelect;
export type InsertLead = typeof leads.$inferInsert;

/**
 * Telegram message queue for reliable delivery with retry logic.
 * Stores messages that need to be sent or have failed.
 */
export const telegramQueue = mysqlTable("telegramQueue", {
  id: int("id").autoincrement().primaryKey(),
  leadId: int("leadId").references(() => leads.id),
  messageText: text("messageText").notNull(),
  status: mysqlEnum("status", ["pending", "sent", "failed", "abandoned"]).default("pending").notNull(),
  attempts: int("attempts").default(0).notNull(),
  maxAttempts: int("maxAttempts").default(3).notNull(),
  nextRetryAt: timestamp("nextRetryAt").notNull(),
  lastError: text("lastError"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  sentAt: timestamp("sentAt"),
});

export type TelegramQueue = typeof telegramQueue.$inferSelect;
export type InsertTelegramQueue = typeof telegramQueue.$inferInsert;

/**
 * Telegram metrics for monitoring bot performance and health.
 */
export const telegramMetrics = mysqlTable("telegramMetrics", {
  id: int("id").autoincrement().primaryKey(),
  totalSent: int("totalSent").default(0).notNull(),
  totalFailed: int("totalFailed").default(0).notNull(),
  totalRetried: int("totalRetried").default(0).notNull(),
  averageDeliveryTime: int("averageDeliveryTime").default(0).notNull(),
  successRate: varchar("successRate", { length: 10 }).default("100.00").notNull(),
  lastSentAt: timestamp("lastSentAt"),
  lastFailureAt: timestamp("lastFailureAt"),
  lastUpdatedAt: timestamp("lastUpdatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TelegramMetrics = typeof telegramMetrics.$inferSelect;
export type InsertTelegramMetrics = typeof telegramMetrics.$inferInsert;

/**
 * Telegram message templates for customizable notifications.
 */
export const telegramTemplates = mysqlTable("telegramTemplates", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  description: text("description"),
  content: text("content").notNull(),
  variables: text("variables"), // JSON array of variable names
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TelegramTemplate = typeof telegramTemplates.$inferSelect;
export type InsertTelegramTemplate = typeof telegramTemplates.$inferInsert;

/**
 * Telegram callback actions log for tracking user interactions.
 */
export const telegramCallbacks = mysqlTable("telegramCallbacks", {
  id: int("id").autoincrement().primaryKey(),
  leadId: int("leadId").references(() => leads.id),
  callbackData: varchar("callbackData", { length: 255 }).notNull(),
  action: varchar("action", { length: 50 }).notNull(),
  actionValue: varchar("actionValue", { length: 255 }),
  userId: varchar("userId", { length: 100 }),
  result: mysqlEnum("result", ["success", "failed", "pending"]).default("pending").notNull(),
  errorMessage: text("errorMessage"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  processedAt: timestamp("processedAt"),
});

export type TelegramCallback = typeof telegramCallbacks.$inferSelect;
export type InsertTelegramCallback = typeof telegramCallbacks.$inferInsert;
