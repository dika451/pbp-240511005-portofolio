# LKP 4A: RESTful API Sederhana dengan Express

API sederhana untuk mengelola data barang (item) dengan operasi CRUD.
Data disimpan di array in-memory, sehingga **hilang saat server dihentikan atau di-restart**.
Penyimpanan permanen dengan MongoDB dikerjakan pada LKP 4B.

- Mata kuliah: Pemrograman Berbasis Platform
- Pertemuan: 6 (LKP 4A)
- Teknologi: Node.js, Express

## Cara Menjalankan

```bash
cd lpk-4a
npm install
npm run dev     # mode pengembangan (nodemon, restart otomatis)
# atau
npm start       # mode biasa
```

Server berjalan di `http://localhost:3000`.

## Struktur Data

| Field | Tipe | Keterangan |
| --- | --- | --- |
| id | number | Dibuat otomatis oleh server |
| nama | string | Nama barang, wajib |
| harga | number | Harga barang, wajib |

## Ringkasan Endpoint

| Method | Endpoint | Fungsi | Status sukses |
| --- | --- | --- | --- |
| GET | `/api/items` | Ambil semua item | 200 |
| GET | `/api/items/:id` | Ambil satu item | 200 |
| POST | `/api/items` | Tambah item | 201 |
| PUT | `/api/items/:id` | Ubah item (boleh sebagian field) | 200 |
| DELETE | `/api/items/:id` | Hapus item | 200 |

## Detail Endpoint

### 1. GET /api/items

Respons `200 OK`:

```json
{
  "sukses": true,
  "data": [
    { "id": 1, "nama": "Laptop", "harga": 8000000 },
    { "id": 2, "nama": "Mouse", "harga": 150000 }
  ]
}
```

### 2. GET /api/items/:id

Respons `200 OK`:

```json
{ "sukses": true, "data": { "id": 1, "nama": "Laptop", "harga": 8000000 } }
```

Respons `404 Not Found` bila id tidak ada:

```json
{ "sukses": false, "pesan": "Item tidak ditemukan" }
```

### 3. POST /api/items

Request:

```http
POST /api/items
Content-Type: application/json

{ "nama": "Keyboard", "harga": 300000 }
```

Respons `201 Created`:

```json
{ "sukses": true, "data": { "id": 3, "nama": "Keyboard", "harga": 300000 } }
```

Respons `400 Bad Request` bila `nama` atau `harga` tidak diisi:

```json
{ "sukses": false, "pesan": "nama dan harga wajib diisi" }
```

### 4. PUT /api/items/:id

Request (field yang dikirim saja yang diubah):

```http
PUT /api/items/1
Content-Type: application/json

{ "harga": 7500000 }
```

Respons `200 OK`:

```json
{ "sukses": true, "data": { "id": 1, "nama": "Laptop", "harga": 7500000 } }
```

Respons `404 Not Found` bila id tidak ada.

### 5. DELETE /api/items/:id

Respons `200 OK`:

```json
{ "sukses": true, "pesan": "Item berhasil dihapus" }
```

Respons `404 Not Found` bila id tidak ada.

## Kode Status HTTP

| Kode | Makna | Kapan muncul |
| --- | --- | --- |
| 200 | OK | GET, PUT, DELETE berhasil |
| 201 | Created | POST berhasil menambah data |
| 400 | Bad Request | `nama` atau `harga` tidak diisi pada POST |
| 404 | Not Found | Id item tidak ditemukan |

## Pengujian

Kelima request diuji dengan Postman dan tangkapan layarnya ada di folder `screenshot/`.
