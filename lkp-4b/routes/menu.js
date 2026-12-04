const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Menu = require("../models/Menu");

// Middleware kecil: pastikan id berformat ObjectId yang valid
const cekId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ sukses: false, pesan: "ID tidak valid" });
  }
  next();
};

// GET semua (opsional filter: /api/menu?kategori=minuman)
router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.kategori) filter.kategori = req.query.kategori.toLowerCase();
    const data = await Menu.find(filter).sort({ createdAt: -1 });
    res.json({ sukses: true, jumlah: data.length, data });
  } catch (err) {
    res.status(500).json({ sukses: false, pesan: err.message });
  }
});

// GET by id
router.get("/:id", cekId, async (req, res) => {
  try {
    const item = await Menu.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ sukses: false, pesan: "Menu tidak ditemukan" });
    }
    res.json({ sukses: true, data: item });
  } catch (err) {
    res.status(500).json({ sukses: false, pesan: err.message });
  }
});

// POST
router.post("/", async (req, res) => {
  try {
    const item = await Menu.create(req.body);
    res.status(201).json({ sukses: true, data: item });
  } catch (err) {
    // ValidationError dari Mongoose -> 400
    const status = err.name === "ValidationError" || err.name === "CastError" ? 400 : 500;
    res.status(status).json({ sukses: false, pesan: err.message });
  }
});

// PUT
router.put("/:id", cekId, async (req, res) => {
  try {
    const item = await Menu.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!item) {
      return res.status(404).json({ sukses: false, pesan: "Menu tidak ditemukan" });
    }
    res.json({ sukses: true, data: item });
  } catch (err) {
    const status = err.name === "ValidationError" || err.name === "CastError" ? 400 : 500;
    res.status(status).json({ sukses: false, pesan: err.message });
  }
});

// DELETE
router.delete("/:id", cekId, async (req, res) => {
  try {
    const item = await Menu.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ sukses: false, pesan: "Menu tidak ditemukan" });
    }
    res.json({ sukses: true, pesan: "Menu berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ sukses: false, pesan: err.message });
  }
});

module.exports = router;
