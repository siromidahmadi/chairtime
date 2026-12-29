CREATE TABLE `devices` (
	`endpoint` text PRIMARY KEY NOT NULL,
	`role` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `limits` (
	`id` text PRIMARY KEY NOT NULL,
	`until` integer NOT NULL
);
--> statement-breakpoint
ALTER TABLE `bookings` ADD `contact` text;--> statement-breakpoint
ALTER TABLE `bookings` ADD `reminder` text;