import express from "express";
import prisma from "../config/db.js";
import { upload } from "../middlewares/upload.js"; // middleware multer

const router = express.Router();

// route buat bikin laporan baru
router.post(
  "/",
  upload.fields([
    { name: "images", maxCount: 10 },
    { name: "files", maxCount: 10 },
  ]),
  async (req, res) => {
    try {
      console.log("Files:", req.files);
      console.log(req.body);

      const images = req.files["images"]?.map((f) => f.filename) || [];
      const files = req.files["files"]?.map((f) => f.filename) || [];

      // Data form
      const { title, description, lokasi, userId, kategori } = req.body;

      const laporan = await prisma.laporan.create({
        data: {
          title,
          description,
          lokasi,
          userId: Number(userId),
          images: images,
          files: files,
          kategori: kategori,
        },
      });

      res.json({ success: true, laporan });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Gagal membuat laporan" });
    }
  }
);

// get semnua laporan
router.get("/", async (_, res) => {
  try {
    const data = await prisma.laporan.findMany({
      include: {
        user: true,
        komentar: true,
        tanggapan: true,
      },
      orderBy: {
        id: "desc",
      },
    });

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "Gagal Mengambil Data Laporan",
    });
  }
});

// Get laporan by id detail-laporan
router.get("/detail-laporan/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const data = await prisma.laporan.findUnique({
      where: { id },
      include: {
        user: true,
        komentar: true,
        tanggapan: true,
      },
    });

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "Gagal Mengambil Data Laporan",
    });
  }
});

router.get("/user/:id", async (req, res) => {
  try {
    const userId = Number(req.params.id);
    if (!userId) {
      return res
        .status(400)
        .json({ success: false, message: "User ID tidak valid" });
    }

    const laporan = await prisma.laporan.findMany({
      where: { userId },
      include: {
        user: true,
        tanggapan: true,
        komentar: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return res.json({ success: true, data: laporan });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ success: false, message: "Terjadi kesalahan server" });
  }
});

export default router;
