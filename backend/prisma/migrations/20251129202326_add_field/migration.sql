/*
  Warnings:

  - Added the required column `kategori` to the `Laporan` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `laporan` ADD COLUMN `kategori` VARCHAR(191) NOT NULL;
