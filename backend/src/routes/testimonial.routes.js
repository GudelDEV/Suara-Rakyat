import express from "express";
import prisma from "../config/db.js";

const router = express.Router();

// POST /api/testimonials
router.post("/", async (req, res) => {
  try {
    const { name, email, content, rating } = req.body;
    const userId = req.body.userId || null; // ambil dari body, bisa null jika anonim

    if (!name || !content) {
      return res
        .status(400)
        .json({ success: false, message: "Nama dan komentar wajib diisi" });
    }

    const newTestimonial = await prisma.testimonial.create({
      data: {
        name,
        email,
        content,
        rating: rating || null,
        userId,
        status: "pending", // otomatis pending
      },
    });

    res.json({ success: true, data: newTestimonial });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Terjadi kesalahan server" });
  }
});

router.post("/filter", async (req, res) => {
  try {
    const { status } = req.body; // ambil status dari body
    if (!status) {
      return res
        .status(400)
        .json({ success: false, message: "Status harus diisi" });
    }

    const data = await prisma.testimonial.findMany({
      where: { status }, // filter sesuai status
      orderBy: { createdAt: "desc" },
    });

    res.json({ success: true, data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// GET semua testimonial
router.get("/", async (req, res) => {
  try {
    const { status } = req.query;
    const where = status ? { status } : {};
    const data = await prisma.testimonial.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
    res.json({ success: true, data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// PATCH /:id/approve
router.patch("/:id/approve", async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await prisma.testimonial.update({
      where: { id: Number(id) },
      data: { status: "Approved" },
    });
    res.json({ success: true, data: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// DELETE /:id
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.testimonial.delete({ where: { id: Number(id) } });
    res.json({ success: true, message: "Testimonial deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
