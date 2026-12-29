CREATE TABLE `bookings` (
	`slot` text PRIMARY KEY NOT NULL,
	`service` text NOT NULL,
	`id` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `bookings_id_unique` ON `bookings` (`id`);