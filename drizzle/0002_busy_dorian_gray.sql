CREATE TABLE `telegramCallbacks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`leadId` int,
	`callbackData` varchar(255) NOT NULL,
	`action` varchar(50) NOT NULL,
	`actionValue` varchar(255),
	`userId` varchar(100),
	`result` enum('success','failed','pending') NOT NULL DEFAULT 'pending',
	`errorMessage` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`processedAt` timestamp,
	CONSTRAINT `telegramCallbacks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `telegramMetrics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`totalSent` int NOT NULL DEFAULT 0,
	`totalFailed` int NOT NULL DEFAULT 0,
	`totalRetried` int NOT NULL DEFAULT 0,
	`averageDeliveryTime` int NOT NULL DEFAULT 0,
	`successRate` varchar(10) NOT NULL DEFAULT '100.00',
	`lastSentAt` timestamp,
	`lastFailureAt` timestamp,
	`lastUpdatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `telegramMetrics_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `telegramQueue` (
	`id` int AUTO_INCREMENT NOT NULL,
	`leadId` int,
	`messageText` text NOT NULL,
	`status` enum('pending','sent','failed','abandoned') NOT NULL DEFAULT 'pending',
	`attempts` int NOT NULL DEFAULT 0,
	`maxAttempts` int NOT NULL DEFAULT 3,
	`nextRetryAt` timestamp NOT NULL,
	`lastError` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`sentAt` timestamp,
	CONSTRAINT `telegramQueue_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `telegramTemplates` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`description` text,
	`content` text NOT NULL,
	`variables` text,
	`isActive` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `telegramTemplates_id` PRIMARY KEY(`id`),
	CONSTRAINT `telegramTemplates_name_unique` UNIQUE(`name`)
);
--> statement-breakpoint
ALTER TABLE `telegramCallbacks` ADD CONSTRAINT `telegramCallbacks_leadId_leads_id_fk` FOREIGN KEY (`leadId`) REFERENCES `leads`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `telegramQueue` ADD CONSTRAINT `telegramQueue_leadId_leads_id_fk` FOREIGN KEY (`leadId`) REFERENCES `leads`(`id`) ON DELETE no action ON UPDATE no action;