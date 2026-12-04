# LKP 4B — REST API Menu Kafe dengan MongoDB Atlas (Express + Mongoose)

Lanjutan LKP 4A. Data menu kafe sekarang disimpan **permanen** di MongoDB Atlas,
sehingga tidak hilang ketika server di-restart.

- **Mata kuliah:** Pemrograman Berbasis Platform
- **Pertemuan:** 7 — Integrasi Database (MongoDB)
- **Nama / NIM:** Puput Navilda / 240511195

## Teknologi
Node.js, Express.js, Mongoose, MongoDB Atlas (Free Tier M0), dotenv, nodemon, curl (pengujian)

## Struktur Project
```
lkp-4b/
├── .env              (tidak di-commit, berisi connection string)
├── .env.example      (contoh isi .env)
├── .gitignore
├── package.json
├── server.js
├── models/
│   └── Menu.js
├── routes/
│   └── menu.js
└── screenshots/
```

## Cara Menjalankan
1. Buat cluster di MongoDB Atlas, buat database user, dan izinkan akses IP (lihat bagian Setup Atlas).
2. Salin `.env.example` menjadi `.env`, lalu isi `MONGODB_URI` dengan connection string milik sendiri.
3. Jalankan:
```bash
npm install
npm run dev     # mode development (nodemon)
# atau
npm start
```
Jika berhasil, terminal menampilkan `✅ MongoDB terhubung` dan `🚀 Server: http://localhost:3000`.

> File `.env` berisi password database dan **tidak boleh** di-commit (sudah masuk `.gitignore`).

## Setup MongoDB Atlas
1. Daftar di mongodb.com/cloud/atlas.
2. Buat cluster Free Tier (M0).
3. Buat database user dan password.
4. Network Access: tambahkan IP `0.0.0.0/0` (hanya untuk development).
5. Salin connection string (Connect → Drivers) ke `.env`, dengan nama database `pbp_db`.

## Skema Data (Model `Menu`)
| Field     | Tipe   | Validasi                                      |
|-----------|--------|-----------------------------------------------|
| _id       | ObjectId | Dibuat otomatis oleh MongoDB                |
| nama      | String | Wajib ("Nama wajib diisi")                    |
| harga     | Number | Wajib, minimal 0 ("Harga tidak boleh negatif") |
| kategori  | String | Opsional, default `"lainnya"`                 |
| createdAt | Date   | Otomatis (`timestamps`)                       |
| updatedAt | Date   | Otomatis (`timestamps`)                       |

Koleksi di Atlas bernama `menus` (Mongoose membuat nama jamak dari model `Menu`).

## Dokumentasi Endpoint
| Method | Endpoint                     | Fungsi                        | Status sukses |
|--------|------------------------------|-------------------------------|---------------|
| GET    | `/api/menu`                  | Ambil semua menu (terbaru dulu) | 200         |
| GET    | `/api/menu?kategori=minuman` | Filter berdasarkan kategori   | 200           |
| GET    | `/api/menu/:id`              | Ambil satu menu               | 200           |
| POST   | `/api/menu`                  | Tambah menu                   | 201           |
| PUT    | `/api/menu/:id`              | Ubah menu                     | 200           |
| DELETE | `/api/menu/:id`              | Hapus menu                    | 200           |

`:id` adalah nilai `_id` dari MongoDB (contoh: `665f1c2e9b1d8a0012ab34cd`).

### Contoh
**POST `/api/menu`**
```json
{ "nama": "Es Teh Manis", "harga": 8000, "kategori": "minuman" }
```
**Response 201**
```json
{
  "sukses": true,
  "data": {
    "_id": "665f1c2e9b1d8a0012ab34cd",
    "nama": "Es Teh Manis",
    "harga": 8000,
    "kategori": "minuman",
    "createdAt": "2026-12-03T10:00:00.000Z",
    "updatedAt": "2026-12-03T10:00:00.000Z",
    "__v": 0
  }
}
```
**Response 400** (validasi gagal, misalnya harga negatif)
```json
{ "sukses": false, "pesan": "Menu validation failed: harga: Harga tidak boleh negatif" }
```
**Response 404** (id valid tetapi data tidak ada)
```json
{ "sukses": false, "pesan": "Menu tidak ditemukan" }
```
**Response 400** (format id salah)
```json
{ "sukses": false, "pesan": "ID tidak valid" }
```

## Status Code
| Code | Makna                                          |
|------|------------------------------------------------|
| 200  | OK                                             |
| 201  | Created (setelah POST berhasil)                |
| 400  | Bad Request (validasi gagal / id tidak valid / JSON rusak) |
| 404  | Not Found                                      |
| 500  | Internal Server Error                          |

## Hasil Pengujian (curl)
Screenshot ada di folder `screenshots/`:

| File | Keterangan |
|------|------------|
| `00-koneksi.png` | Server berjalan dan MongoDB terhubung |
| `01-get-all.png` | GET semua menu (200) |
| `02-post.png` | POST menu baru (201), berisi `_id`, `createdAt`, `updatedAt` |
| `03-get-by-id.png` | GET menu berdasarkan `_id` (200) |
| `04-put.png` | PUT ubah harga (200), `updatedAt` berubah |
| `05-delete.png` | DELETE menu (200) |
| `06-mongodb-atlas.png` | Koleksi `menus` di MongoDB Atlas berisi data |
| `07-data-persisten.png` | Data masih ada setelah server di-restart |
| `08-error-404.png` | GET menu yang sudah dihapus (404) |
| `09-error-400.png` | POST dengan harga negatif ditolak (400) |
Repository: https://github.com/puputnavilda/pbp-pertemuan-7-lkp-4b-mongodb
