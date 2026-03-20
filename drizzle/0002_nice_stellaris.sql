DROP TABLE `appointments`;--> statement-breakpoint
DROP TABLE `clinics`;--> statement-breakpoint
DROP TABLE `doctors`;--> statement-breakpoint
DROP TABLE `weatherAlerts`;--> statement-breakpoint
DROP TABLE `workingHours`;--> statement-breakpoint
ALTER TABLE `users` DROP INDEX `users_email_unique`;--> statement-breakpoint
ALTER TABLE `users` DROP INDEX `users_cpf_unique`;--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('user','admin') NOT NULL DEFAULT 'user';--> statement-breakpoint
ALTER TABLE `users` DROP COLUMN `phone`;--> statement-breakpoint
ALTER TABLE `users` DROP COLUMN `cpf`;