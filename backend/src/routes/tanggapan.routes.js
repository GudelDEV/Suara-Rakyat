import express from "express";
import prisma from "../config/db.js";
import { upload } from "../middlewares/upload.js";

const router = express.Router();

router.post(
  "/",
  upload.fields([
    { name: "images", maxCount: 10 },
    { name: "files", maxCount: 10 },
  ]),
  async (req, res) => {
    try {
      const { laporanId, adminId, content } = req.body;

      // Ambil path file
      const imageFiles = (req.files["images"] || []).map(
        (f) => "/imageBook/" + f.filename
      );
      const otherFiles = (req.files["files"] || []).map(
        (f) => "/imageBook/" + f.filename
      );

      if (!laporanId || !adminId || !content) {
        return res.json({ success: false, message: "Data tidak lengkap" });
      }

      const existing = await prisma.tanggapanAdmin.findUnique({
        where: { laporanId: Number(laporanId) },
      });

      let tanggapan;

      if (existing) {
        tanggapan = await prisma.tanggapanAdmin.update({
          where: { laporanId: Number(laporanId) },
          data: {
            content,
            images: imageFiles,
            files: otherFiles,
          },
        });
      } else {
        tanggapan = await prisma.tanggapanAdmin.create({
          data: {
            laporanId: Number(laporanId),
            adminId: Number(adminId),
            content,
            images: imageFiles,
            files: otherFiles,
          },
        });
      }

      await prisma.laporan.update({
        where: { id: Number(laporanId) },
        data: { status: "Sudah direspons" },
      });

      res.json({ success: true, data: tanggapan });
    } catch (err) {
      console.log(err);
      res.json({ success: false, message: "Gagal menyimpan tanggapan" });
    }
  }
);

router.put(
  "/update/:laporanId",
  upload.fields([
    { name: "images", maxCount: 10 },
    { name: "files", maxCount: 10 },
  ]),
  async (req, res) => {
    try {
      const laporanId = Number(req.params.laporanId);
      const { content } = req.body;

      if (!content) {
        return res.json({
          success: false,
          message: "Content tidak boleh kosong",
        });
      }

      // Path file upload
      const imageFiles = (req.files?.images || []).map(
        (f) => "/imageBook/" + f.filename
      );
      const otherFiles = (req.files?.files || []).map(
        (f) => "/imageBook/" + f.filename
      );

      // Cek apakah tanggapan sudah ada
      const existing = await prisma.tanggapanAdmin.findFirst({
        where: { laporanId },
      });

      if (!existing) {
        return res.json({
          success: false,
          message: "Tanggapan belum ada, gunakan endpoint create.",
        });
      }

      // Update tanggapan
      const updated = await prisma.tanggapanAdmin.update({
        where: { id: existing.id },
        data: {
          content,
          images: imageFiles.length > 0 ? imageFiles : existing.images,
          files: otherFiles.length > 0 ? otherFiles : existing.files,
        },
      });

      // === UPDATE STATUS LAPORAN ===
      await prisma.laporan.update({
        where: { id: laporanId },
        data: { status: "Diupdate" }, // ganti sesuai status yg lo mau
      });

      res.json({
        success: true,
        message: "Tanggapan berhasil diperbarui dan status laporan diupdate",
        data: updated,
      });
    } catch (err) {
      console.log(err);
      res.json({
        success: false,
        message: "Gagal update tanggapan",
      });
    }
  }
);

export default router;
