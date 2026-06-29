CREATE TABLE `leads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`email` varchar(255) NOT NULL,
	`phone` varchar(20),
	`businessType` varchar(100),
	`message` text,
	`status` enum('new','contacted','qualified','closed','spam') NOT NULL DEFAULT 'new',
	`notes` text,
	`source` varchar(100) NOT NULL DEFAULT 'website',
	`ipAddress` varchar(45),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`contactedAt` timestamp,
	CONSTRAINT `leads_id` PRIMARY KEY(`id`)
);
