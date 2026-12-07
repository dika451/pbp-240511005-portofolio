# LKP 4B: Integrasi API dengan MongoDB Atlas

REST API Express yang menyimpan data barang (item) secara permanen di MongoDB Atlas
memakai Mongoose. Pengembangan dari LKP 4A (data in-memory).

- Mata kuliah: Pemrograman Berbasis Platform
- Pertemuan: 7 (LKP 4B)
- Teknologi: Node.js, Express, Mongoose, dotenv, MongoDB Atlas

## Struktur Project

```text
lpk-4b/
├── .env              (TIDAK di-commit, berisi kredensial)
├── .env.example      (contoh isi .env tanpa kredensial)
├── .gitignore
├── package.json
├── server.js
├── models/
│   └── Item.js
└── routes/
    └── items.js
```

## Cara Menjalankan

1. Siapkan MongoDB Atlas: buat cluster gratis (M0), buat database user dan password,
   izinkan akses IP (`0.0.0.0/0` hanya untuk pengembangan), lalu salin connection string.
2. Salin `.env.example` menjadi `.env`, lalu isi `MONGODB_URI` dengan connection string Atlas
   (format `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/pbp_db`).
3. Pasang dependensi dan jalankan:

```bash
cd lpk-4b
npm install
npm run dev     # nodemon
# atau
npm start
```

Bila berhasil, terminal menampilkan `✅ MongoDB terhubung` dan `🚀 Server: http://localhost:3000`.

## Skema Data (models/Item.js)

| Field | Tipe | Aturan |
| --- | --- | --- |
| nama | String | Wajib ("Nama wajib diisi") |
| harga | Number | Wajib, minimal 0 ("Harga tidak boleh negatif") |
| kategori | String | Bawaan `"umum"` |
| _id | ObjectId | Dibuat otomatis oleh MongoDB |
| createdAt, updatedAt | Date | Dibuat otomatis (`timestamps: true`) |

## Endpoint

| Method | Endpoint | Fungsi | Status sukses |
| --- | --- | --- | --- |
| GET | `/api/items` | Semua item, terbaru lebih dulu | 200 |
| GET | `/api/items/:id` | Satu item berdasarkan `_id` | 200 |
| POST | `/api/items` | Tambah item | 201 |
| PUT | `/api/items/:id` | Ubah item (validasi dijalankan) | 200 |
| DELETE | `/api/items/:id` | Hapus item | 200 |

### Contoh Request dan Respons

POST `/api/items`:

```http
POST /api/items
Content-Type: application/json

{ "nama": "Keyboard", "harga": 300000, "kategori": "elektronik" }
```

Respons `201 Created`:

```json
{
  "sukses": true,
  "data": {
    "_id": "665f0c2e9b1d4a0012ab34cd",
    "nama": "Keyboard",
    "harga": 300000,
    "kategori": "elektronik",
    "createdAt": "2026-12-07T10:00:00.000Z",
    "updatedAt": "2026-12-07T10:00:00.000Z",
    "__v": 0
  }
}
```

(Nilai `_id` dan waktu di atas hanya contoh bentuk respons.)

GET `/api/items`:

```json
{ "sukses": true, "jumlah": 1, "data": [ { "_id": "...", "nama": "Keyboard", "harga": 300000 } ] }
```

## Penanganan Error

| Kode | Kapan muncul | Contoh pesan |
| --- | --- | --- |
| 400 | Validasi gagal pada POST atau PUT | `Item validation failed: nama: Nama wajib diisi` |
| 400 | Format `:id` bukan ObjectId yang valid | `ID tidak valid` |
| 404 | Id valid tetapi data tidak ada | `Tidak ditemukan` |
| 500 | Kesalahan saat membaca daftar item | pesan error dari database |

## Pengujian

Kelima request diuji dengan Postman. Pastikan juga:

- Data tersimpan permanen: hentikan server, jalankan lagi, data tetap ada.
- `_id` dibuat otomatis oleh MongoDB.
- `createdAt` dan `updatedAt` ditambahkan otomatis.

Tangkapan layar Postman dan MongoDB Atlas (collection `items` berisi data) ada di folder `screenshot/`.

## Keamanan

File `.env` berisi kata sandi database dan **tidak boleh di-commit**. Pastikan `.env`
tercantum di `.gitignore`. Bila kredensial pernah ter-commit, ganti password database user di Atlas.
