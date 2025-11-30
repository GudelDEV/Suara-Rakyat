import prisma from "./src/config/db.js"; // pastikan path sesuai
import bcrypt from "bcryptjs";

async function main() {
  const username = "admin";
  const defaultEmail = "admin@example.com";
  const defaultPassword = "kazeali07";
  const defaultName = "Super Admin";
  const defaultAlamat = "Kantor Pusat"; // alamat wajib
  const defaultRole = "ADMIN"; // enum Role: ADMIN

  // 1. Cek apakah admin default sudah ada
  const existingAdmin = await prisma.user.findUnique({
    where: { username: username },
  });

  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash(defaultPassword, 10);

    await prisma.user.create({
      data: {
        name: defaultName,
        email: defaultEmail,
        username: username,
        password: hashedPassword,
        alamat: defaultAlamat,
        role: defaultRole,
      },
    });

    console.log("Admin default berhasil dibuat.");
  } else {
    console.log("Admin default sudah ada.");
  }
}

// Jalankan script
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
