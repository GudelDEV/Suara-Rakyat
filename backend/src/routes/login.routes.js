import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../config/db.js"; // sesuaikan path

const router = express.Router();
const JWT_SECRET = "super_secret_key"; // ganti dengan env

// LOGIN
router.post("/", async (req, res) => {
  const { username, password } = req.body;
  console.log(req.body);

  if (!username || !password)
    return res
      .status(400)
      .json({ success: false, message: "userrname dan password wajib diisi" });

  try {
    // 1. Cari user berdasarkan username
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: username }, // input bisa email
          { username: username }, // input bisa username
        ],
      },
    });
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User tidak ditemukan" });

    // 2. Verifikasi password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res
        .status(401)
        .json({ success: false, message: "Password salah" });

    // 3. Generate JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 4. Kirim response
    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        username: user.username,
        alamat: user.alamat,
        role: user.role,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
