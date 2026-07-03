/*
  Warnings:

  - You are about to drop the column `demo` on the `software` table. All the data in the column will be lost.
  - You are about to drop the column `github` on the `software` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `software` table. All the data in the column will be lost.
  - Added the required column `UserId` to the `Software` table without a default value. This is not possible if the table is not empty.
  - Added the required column `categoryId` to the `Software` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shortDescription` to the `Software` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `Software` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `software` DROP COLUMN `demo`,
    DROP COLUMN `github`,
    DROP COLUMN `name`,
    ADD COLUMN `UserId` INTEGER NOT NULL,
    ADD COLUMN `banner` VARCHAR(191) NULL,
    ADD COLUMN `categoryId` INTEGER NOT NULL,
    ADD COLUMN `demoUrl` VARCHAR(191) NULL,
    ADD COLUMN `documentationUrl` VARCHAR(191) NULL,
    ADD COLUMN `downloadUrl` VARCHAR(191) NULL,
    ADD COLUMN `downloads` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `featured` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `githubUrl` VARCHAR(191) NULL,
    ADD COLUMN `license` VARCHAR(191) NULL,
    ADD COLUMN `logo` VARCHAR(191) NULL,
    ADD COLUMN `shortDescription` VARCHAR(191) NOT NULL,
    ADD COLUMN `status` ENUM('DEVELOPMENT', 'BETA', 'STABLE', 'DEPRECATED') NOT NULL DEFAULT 'DEVELOPMENT',
    ADD COLUMN `title` VARCHAR(191) NOT NULL,
    ADD COLUMN `views` INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE `User` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `avatar` VARCHAR(191) NULL,
    `role` ENUM('ADIMN', 'EDITOR') NOT NULL DEFAULT 'EDITOR',
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `lastLogin` DATETIME(3) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `User_email_key`(`email`),
    INDEX `User_email_idx`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Category` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `description` VARCHAR(191) NULL,
    `icon` VARCHAR(191) NULL,
    `color` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Category_slug_key`(`slug`),
    INDEX `Category_slug_idx`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Technology` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `icon` VARCHAR(191) NULL,
    `website` VARCHAR(191) NULL,
    `color` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Technology_name_key`(`name`),
    INDEX `Technology_name_idx`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Tag` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `color` VARCHAR(191) NULL,

    UNIQUE INDEX `Tag_name_key`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Screenshot` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `image` VARCHAR(191) NOT NULL,
    `caption` VARCHAR(191) NULL,
    `order` INTEGER NOT NULL DEFAULT 0,
    `SoftwareId` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Version` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `versions` VARCHAR(191) NOT NULL,
    `changelog` VARCHAR(191) NOT NULL,
    `downloadUrl` VARCHAR(191) NULL,
    `releaseData` DATETIME(3) NOT NULL,
    `SoftwareId` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Massage` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `subject` VARCHAR(191) NOT NULL,
    `massage` VARCHAR(191) NOT NULL,
    `isRead` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_SoftwareToTechnology` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_SoftwareToTechnology_AB_unique`(`A`, `B`),
    INDEX `_SoftwareToTechnology_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_SoftwareToTag` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_SoftwareToTag_AB_unique`(`A`, `B`),
    INDEX `_SoftwareToTag_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `Software_slug_idx` ON `Software`(`slug`);

-- CreateIndex
CREATE INDEX `Software_categoryId_idx` ON `Software`(`categoryId`);

-- CreateIndex
CREATE INDEX `Software_UserId_idx` ON `Software`(`UserId`);

-- CreateIndex
CREATE INDEX `Software_status_idx` ON `Software`(`status`);

-- AddForeignKey
ALTER TABLE `Software` ADD CONSTRAINT `Software_categoryId_fkey` FOREIGN KEY (`categoryId`) REFERENCES `Category`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Software` ADD CONSTRAINT `Software_UserId_fkey` FOREIGN KEY (`UserId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Screenshot` ADD CONSTRAINT `Screenshot_SoftwareId_fkey` FOREIGN KEY (`SoftwareId`) REFERENCES `Software`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Version` ADD CONSTRAINT `Version_SoftwareId_fkey` FOREIGN KEY (`SoftwareId`) REFERENCES `Software`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_SoftwareToTechnology` ADD CONSTRAINT `_SoftwareToTechnology_A_fkey` FOREIGN KEY (`A`) REFERENCES `Software`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_SoftwareToTechnology` ADD CONSTRAINT `_SoftwareToTechnology_B_fkey` FOREIGN KEY (`B`) REFERENCES `Technology`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_SoftwareToTag` ADD CONSTRAINT `_SoftwareToTag_A_fkey` FOREIGN KEY (`A`) REFERENCES `Software`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_SoftwareToTag` ADD CONSTRAINT `_SoftwareToTag_B_fkey` FOREIGN KEY (`B`) REFERENCES `Tag`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
