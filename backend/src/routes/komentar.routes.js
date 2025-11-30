import express from "express";
import prisma from "../config/db.js";

const router = express.Router();

// POST komentar tanpa verifikasi token
router.post("/add", async (req, res) => {
  try {
    const { laporanId, content, userId } = req.body;

    if (!content) {
      return res.status(400).json({ message: "Komentar tidak boleh kosong" });
    }

    const komentar = await prisma.komentar.create({
      data: {
        content,
        laporanId: Number(laporanId),
        userId: Number(userId),
      },
      include: {
        user: true,
      },
    });

    res.json({
      success: true,
      data: komentar,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

router.get("/by-laporan/:laporanId", async (req, res) => {
  try {
    const laporanId = Number(req.params.laporanId);

    const komentar = await prisma.komentar.findMany({
      where: { laporanId },
      orderBy: { createdAt: "desc" },
      include: {
        user: true,
      },
    });

    res.json({
      success: true,
      data: komentar,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
