// src/routes/adminRoutes.js
import express from "express";
import prisma from "../config/db.js"; // sesuaikan path

const router = express.Router();

// Route untuk sidebar counts
router.get("/sidebar-counts", async (req, res) => {
  try {
    const newLaporanCount = await prisma.laporan.count({
      where: { status: "Belum direspons" }, // laporan yang belum dikirim/respons
    });

    const newTestimonialCount = await prisma.testimonial.count({
      where: { status: "pending" }, // testimonial yang pending
    });

    res.json({ newLaporanCount, newTestimonialCount });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
