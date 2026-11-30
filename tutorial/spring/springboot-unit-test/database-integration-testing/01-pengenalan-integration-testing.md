---
sidebar_position: 1
title: 'Pengenalan Integration Testing Database'
---

## 🤔 Mengapa Perlu Menguji dengan Database?

Pada materi [Mocking](/spring/springboot-unit-test/mocking-mockito/pengenalan-mocking), DAO diganti dengan mock. Cara itu bagus untuk menguji logika service, tetapi **tidak membuktikan** bahwa data benar-benar tersimpan, terbaca, dan terhapus di database.

Untuk itu diperlukan **integration test**: service, repository, dan database bekerja bersama.

```
Test  ->  Service  ->  Repository (Spring Data JPA)  ->  Database
```

## 🗄️ H2 In-Memory Database

Untuk testing kita memakai **H2**, database yang ditulis dengan Java dan bisa berjalan **di dalam memori** bersama aplikasi.

| Keuntungan | Penjelasan |
| --- | --- |
| **Tanpa instalasi** | Cukup ditambahkan sebagai dependency |
| **Cepat** | Tidak ada komunikasi lewat jaringan |
| **Bersih** | Data di memori hilang saat proses test selesai |

:::warning
H2 **tidak sama persis** dengan MySQL atau PostgreSQL. Sintaks SQL, tipe data, dan perilakunya bisa berbeda. Query yang lulus di H2 belum tentu berjalan di database produksi, apalagi jika memakai *native query*.
:::

## 📌 Prinsip Utama: Mulai dari Kondisi yang Diketahui

Berbeda dengan mock, database **menyimpan data**. Agar hasil test dapat diprediksi, setiap test harus mulai dari kondisi yang sama:

| Waktu | Yang dilakukan |
| --- | --- |
| Sebelum setiap test | Memasukkan data contoh |
| Saat test | Menjalankan method dan memeriksa hasilnya |
| Sesudah setiap test | Membersihkan data |

## 🎯 Studi Kasus

Kita menambahkan fitur **anggota toko** ke project `toko-testing`:

| Class | Peran |
| --- | --- |
| `Anggota` | Entity yang disimpan ke tabel `anggota` |
| `AnggotaRepository` | Akses data dengan Spring Data JPA |
| `LayananAnggota` | Service untuk mendaftarkan, memeriksa, menghapus, dan menampilkan anggota |

Service dan repository akan dibuat dengan pendekatan [TDD](/spring/springboot-unit-test/test-driven-development/pengenalan-tdd).
