// backend/routes/register.routes.js
import express from "express";
import prisma from "../config/db.js"; // path prisma client
import bcrypt from "bcryptjs";

const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, username, password, alamat } = req.body;
  console.log(req.body);

  try {
    // Cek email sudah ada
    const existingEmail = await prisma.user.findUnique({
      where: { email },
    });
    if (existingEmail) {
      return res.status(400).json({
        success: false,
        message: "Email sudah digunakan!",
      });
    }

    // Cek username sudah ada
    const existingUsername = await prisma.user.findUnique({
      where: { username },
    });
    if (existingUsername) {
      return res.status(400).json({
        success: false,
        message: "Username sudah digunakan!",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Buat user baru
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        username,
        password: hashedPassword,
        alamat,
        role: "USER",
      },
    });

    res.json({
      success: true,
      message: "Registrasi berhasil! Silahkan login.",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        username: newUser.username,
        alamat: newUser.alamat,
      },
    });
  } catch (error) {
    console.error("Gagal Melakukan pendaftaran", error);
    res.status(500).json({
      success: false,
      message: "Terjadi kesalahan server: " + error.message,
    });
  }
});

export default router;
