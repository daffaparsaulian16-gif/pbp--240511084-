# LKP 4A – RESTful API Sederhana dengan Express

Project ini mengikuti Lembar Kerja Praktikum 4A pada modul Pertemuan 6. API mengelola data barang menggunakan array in-memory.

## Instalasi
```bash
npm install
npm run dev
```
Server berjalan di `http://localhost:3000`.

## Data awal
| ID | Nama | Harga |
|---:|---|---:|
| 1 | Laptop | 8000000 |
| 2 | Mouse | 150000 |

## Endpoint

### GET semua item
`GET http://localhost:3000/api/items`

### GET item berdasarkan ID
`GET http://localhost:3000/api/items/1`

### POST menambahkan item
`POST http://localhost:3000/api/items`
Header: `Content-Type: application/json`
```json
{ "nama": "Keyboard", "harga": 300000 }
```
Berhasil mengembalikan `201 Created`; input tidak valid `400 Bad Request`.

### PUT memperbarui item
`PUT http://localhost:3000/api/items/1`
Header: `Content-Type: application/json`
```json
{ "harga": 7500000 }
```
Berhasil `200 OK`; ID tidak ditemukan `404`.

### DELETE menghapus item
`DELETE http://localhost:3000/api/items/2`
Berhasil `200 OK`; ID tidak ditemukan `404`.

## Status code
- `200`: request berhasil.
- `201`: data berhasil dibuat.
- `400`: input atau JSON tidak valid.
- `404`: item tidak ditemukan.

## Pengujian
Lakukan lima request di atas menggunakan Postman. Simpan satu screenshot untuk setiap request yang menampilkan method, URL, status, dan response. Letakkan bukti di folder `screenshot/` pada folder `pertemuan-6`.

## Catatan
API menggunakan array in-memory sesuai instruksi LKP 4A, bukan database. Data kembali ke kondisi awal saat server dimulai ulang.
