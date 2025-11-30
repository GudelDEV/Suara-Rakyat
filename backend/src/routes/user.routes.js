import express from "express";
import prisma from "../config/db.js"; // prisma client

const router = express.Router();

// GET /api/users/:id
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) }, // pastikan id tipe number
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    if (!user) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }

    res.json(user);
  } catch (error) {
    console.error("Error fetch user:", error);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
});

export default router;
