-- AlterTable
ALTER TABLE `usersettings` ADD COLUMN `assistants` JSON NOT NULL,
    ADD COLUMN `phoneNumbers` JSON NOT NULL;
