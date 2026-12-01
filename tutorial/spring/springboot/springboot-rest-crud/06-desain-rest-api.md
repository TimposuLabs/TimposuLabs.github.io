---
sidebar_position: 6
title: 'Desain REST API'
---

Sebelum menulis kode, rancang dulu API-nya. Pikirkan **siapa** pemakainya dan **bagaimana** mereka akan memakainya.

## 🧭 Tiga Langkah

### 1️⃣ Baca Kebutuhan

> Buat API untuk **katalog produk** toko. Pemakai bisa melihat daftar produk, melihat satu produk, menambah, mengubah, dan menghapus produk.

### 2️⃣ Temukan Resource Utama

Cari kata benda yang paling menonjol: **produk**. Kebiasaan yang umum adalah memakai bentuk **jamak** untuk koleksi, misalnya `/api/employees`. Dalam bahasa Indonesia tidak ada akhiran jamak, sehingga kita memakai `/api/produk`. Yang penting adalah **konsisten**.

### 3️⃣ Gunakan Method HTTP untuk Aksi

| Method | Path | Aksi | Status berhasil |
| --- | --- | --- | --- |
| `GET` | `/api/produk` | Daftar produk | `200` |
| `GET` | `/api/produk/{id}` | Satu produk | `200` |
| `POST` | `/api/produk` | Tambah produk | `201` |
| `PUT` | `/api/produk/{id}` | Ganti data produk secara utuh | `200` |
| `PATCH` | `/api/produk/{id}` | Ubah sebagian data | `200` |
| `DELETE` | `/api/produk/{id}` | Hapus produk | `204` |

## 🚫 Anti-pattern

Jangan menaruh **kata kerja** di path:

| Hindari | Gunakan |
| --- | --- |
| `GET /api/daftarProduk` | `GET /api/produk` |
| `POST /api/tambahProduk` | `POST /api/produk` |
| `GET /api/hapusProduk/1` | `DELETE /api/produk/1` |

Aksi sudah diwakili oleh method HTTP. Selain itu, `GET` seharusnya tidak mengubah data.

## 🔎 Contoh dari API Publik

Pola yang sama bisa dilihat pada dokumentasi API besar, misalnya [GitHub REST API](https://docs.github.com/en/rest). Path menunjuk resource, dan method menunjukkan aksinya. Tidak semua API mengikuti kebiasaan yang sama persis, jadi anggap ini sebagai **konvensi**, bukan aturan mutlak.
