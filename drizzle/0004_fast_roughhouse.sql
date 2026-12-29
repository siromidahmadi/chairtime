CREATE TABLE `profiles` (
	`id` text PRIMARY KEY NOT NULL,
	`data` text NOT NULL
);
--> statement-breakpoint
ALTER TABLE `bookings` ADD `customer` text;--> statement-breakpoint
ALTER TABLE `bookings` ADD `note` text;--> statement-breakpoint
ALTER TABLE `bookings` ADD `reference` text;--> statement-breakpoint
ALTER TABLE `bookings` ADD `rating` integer;--> statement-breakpoint
ALTER TABLE `bookings` ADD `review` text;