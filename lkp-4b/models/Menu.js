const mongoose = require("mongoose");

// Schema menu kafe, lengkap dengan validasi
const menuSchema = new mongoose.Schema(
  {
    nama: { type: String, required: [true, "Nama wajib diisi"], trim: true },
    harga: {
      type: Number,
      required: [true, "Harga wajib diisi"],
      min: [0, "Harga tidak boleh negatif"]
    },
    kategori: { type: String, default: "lainnya", trim: true }
  },
  { timestamps: true } // otomatis menambah createdAt dan updatedAt
);

module.exports = mongoose.model("Menu", menuSchema);
