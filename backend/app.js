import express from "express";
import cors from "cors";
import { serveImages } from "./src/middlewares/upload.js";
import { configDotenv } from "dotenv";

import loginRoutes from "./src/routes/login.routes.js";
import registerRoutes from "./src/routes/register.routes.js";
import userRoutes from "./src/routes/user.routes.js";
import adminRoutes from "./src/routes/admin.routes.js";
import laporanRoutes from "./src/routes/laporan.routes.js";
import komentarRoutes from "./src/routes/komentar.routes.js";
import tanggapanRoutes from "./src/routes/tanggapan.routes.js";
import testimonialRoutes from "./src/routes/testimonial.routes.js";
const app = express();
app.use(cors());
app.use(express.json());
configDotenv();
// Serve static images
serveImages(app);

// Routes
app.use("/api/login", loginRoutes);
app.use("/api/register", registerRoutes);
app.use("/api/user", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/laporan", laporanRoutes);
app.use("/api/komentar", komentarRoutes);
app.use("/api/tanggapan", tanggapanRoutes);
app.use("/api/testimonials", testimonialRoutes);

export default app;
