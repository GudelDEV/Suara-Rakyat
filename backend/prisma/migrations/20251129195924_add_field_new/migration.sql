-- AlterTable
ALTER TABLE `laporan` ADD COLUMN `status` VARCHAR(191) NOT NULL DEFAULT 'Belum direspons';

-- AlterTable
ALTER TABLE `testimonial` ADD COLUMN `status` VARCHAR(191) NOT NULL DEFAULT 'pending';
