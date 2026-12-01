---
sidebar_position: 11
title: 'Ringkasan dan Troubleshooting'
---

## 🔄 API Lama ke API Sekarang

Keterangan berlaku untuk **Hibernate 7.4**.

| Tutorial lama | Sekarang | Status API lama |
| --- | --- | --- |
| `session.save(obj)` | `session.persist(obj)` | Sudah tidak ada |
| `session.update(obj)` | `session.merge(obj)` untuk object detached | Sudah tidak ada |
| `session.delete(obj)` | `session.remove(obj)` | Sudah tidak ada |
| `session.get(...)` | `session.find(...)` | Deprecated |
| `createQuery("...")` | `createSelectionQuery("...", Tipe.class)` atau `createMutationQuery("...")` | Deprecated |
| `javax.persistence` | `jakarta.persistence` | Package lama |

`merge()` dan `persist()` **bukan** pengganti yang persis sama dengan method lama. Perhatikan perbedaan perilakunya di bab [menyimpan](/spring/springframework/hibernate-crud/menyimpan) dan [mengubah](/spring/springframework/hibernate-crud/mengubah-data).

Tutorial lama juga sering memakai `getCurrentSession()`. Pada konfigurasi seri ini, memanggilnya menghasilkan `No CurrentSessionContext configured`. Gunakan `inTransaction` atau `fromTransaction`.

## 🧭 Status Entity

| Status | Artinya |
| --- | --- |
| **Transient** | Object baru, belum disimpan |
| **Managed** | Dikelola session. Perubahannya terdeteksi |
| **Detached** | Pernah dikelola, tetapi session-nya sudah ditutup |
| **Removed** | Ditandai untuk dihapus |

**Cascade**, yaitu meneruskan operasi ke entity yang berelasi, dibahas di seri [Hibernate Relasi Antartabel](/spring/springframework/hibernate-relasi).

## 💥 Troubleshooting

| Pesan atau gejala | Periksa |
| --- | --- |
| `Access denied for user` | User, password, dan variabel `DB_PASSWORD` |
| `Table '...' doesn't exist` | Database pada URL, dan apakah tabel sudah dibuat |
| `Unknown entity type` | `addAnnotatedClass` |
| `Could not resolve attribute` | HQL memakai nama **property**, bukan nama kolom |
| `Could not resolve root entity` | HQL memakai nama **entity** |
| `Detached entity passed to persist` | `persist()` hanya untuk object baru |
| Data tidak tersimpan, tanpa error | Apakah operasinya di dalam **transaksi** |
| `No CurrentSessionContext configured` | `getCurrentSession()` membutuhkan pengaturan tambahan |

## 🏋️ Latihan

1. Tambahkan kolom `kota` pada tabel dan entity.
2. Buat query yang mencari peserta dari satu kota, memakai parameter.
3. Tulis method yang mengubah email satu peserta, dan memberi tahu jika ID-nya tidak ada.
4. Lakukan dua penyimpanan dalam satu transaksi, lempar exception di tengahnya, lalu periksa isi tabel.

## 🔗 Referensi

* [Dokumentasi Hibernate ORM](https://hibernate.org/orm/documentation/)
