---
sidebar_position: 8
title: 'Ringkasan dan Troubleshooting'
---

## 🗺️ Peta Anotasi

| Relasi | Sisi pemilik | Sisi inverse |
| --- | --- | --- |
| One-to-One | `@OneToOne` dan `@JoinColumn` | `@OneToOne(mappedBy)` |
| One-to-Many dua arah | `@ManyToOne` dan `@JoinColumn` | `@OneToMany(mappedBy)` |
| One-to-Many satu arah | `@OneToMany` dan `@JoinColumn` | Tidak ada |
| Many-to-Many | `@ManyToMany` dan `@JoinTable` | `@ManyToMany(mappedBy)` |

## 🧭 Menentukan Cascade

Tanyakan: **apakah data terkait punya arti tanpa induknya?**

| Contoh | Jawaban | Cascade hapus |
| --- | --- | --- |
| Detail instruktur | Tidak | Dari instruktur ke detail: ya |
| Ulasan kursus | Tidak | Ya, dengan `orphanRemoval` |
| Kursus milik instruktur | Ya | Tidak |
| Peserta kursus | Ya | **Tidak** |

## 💥 Troubleshooting

| Gejala atau pesan | Periksa |
| --- | --- |
| `LazyInitializationException` | Relasi diakses setelah session ditutup. [Muat selagi session terbuka](/spring/springframework/hibernate-relasi/eager-dan-lazy) |
| `TransientPropertyValueException` | Entity menunjuk object baru yang belum disimpan. Periksa cascade, atau simpan dulu |
| `Cannot delete or update a parent row` | Masih ada baris yang menunjuk data itu. Lepaskan hubungannya |
| Foreign key kosong atau perubahan relasi tidak tersimpan | Apakah **sisi pemilik** sudah diatur |
| `remove` tidak menghapus, tanpa error | Entity lain yang dimuat masih menunjuknya dengan cascade `PERSIST`. [Lepaskan dulu](/spring/springframework/hibernate-relasi/one-to-one-dua-arah) |
| Baris yatim tertinggal | Pertimbangkan `orphanRemoval` |
| Sangat banyak `select` | [Masalah N+1](/spring/springframework/hibernate-relasi/eager-dan-lazy) |
| `Duplicate entry` | Nilai melanggar kolom `UNIQUE` |
| `Unknown entity type` | Entity belum didaftarkan di `HibernateUtil` |

## ✅ Praktik yang Baik

* Buat method pembantu yang mengatur **kedua sisi** relasi.
* Utamakan fetch **lazy**, dan minta relasi secara eksplisit saat perlu.
* Baca SQL yang dihasilkan, terutama di dalam perulangan.
* Tulis test untuk operasi hapus, karena akibatnya bisa tidak terlihat.
* Jangan mengirim entity berelasi langsung sebagai response API. Gunakan DTO.
* Kelola perubahan skema database dengan alat migrasi untuk aplikasi sungguhan.

## 🏋️ Latihan

1. Tambahkan method `keluarkanKursus` pada `Instruktur` yang mengatur kedua sisi.
2. Buat query `join fetch` untuk mengambil kursus beserta ulasannya.
3. Ubah `Set` menjadi `List` pada `Kursus.peserta`, lalu bandingkan SQL saat satu peserta keluar.

## 🔗 Referensi

* [Dokumentasi Hibernate ORM](https://hibernate.org/orm/documentation/)
