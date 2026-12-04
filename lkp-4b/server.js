require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const menuRouter = require("./routes/menu");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ pesan: "API Menu Kafe + MongoDB - gunakan endpoint /api/menu" });
});

app.use("/api/menu", menuRouter);

// Endpoint tidak dikenal -> 404
app.use((req, res) => {
  res.status(404).json({ sukses: false, pesan: "Endpoint tidak ditemukan" });
});

// JSON rusak / error lain
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ sukses: false, pesan: "Format JSON tidak valid" });
  }
  res.status(500).json({ sukses: false, pesan: "Terjadi kesalahan pada server" });
});

const PORT = process.env.PORT || 3000;

if (!process.env.MONGODB_URI) {
  console.error("❌ MONGODB_URI belum diisi. Buat file .env (lihat .env.example).");
  process.exit(1);
}

// Server baru dijalankan setelah koneksi database berhasil
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB terhubung");
    app.listen(PORT, () => console.log(`🚀 Server: http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error("❌ Gagal koneksi MongoDB:", err.message);
    process.exit(1);
  });
