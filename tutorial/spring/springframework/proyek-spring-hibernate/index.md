---
sidebar_position: 8
---

# Proyek Spring MVC dan Hibernate

## 🤔 Apa yang Dipelajari?

Anda sudah mengenal Spring MVC dan Hibernate secara terpisah. Di seri ini keduanya **digabung** menjadi aplikasi web sungguhan yang membaca dan menulis ke database MySQL: daftar, tambah, ubah, hapus, cari, dan urutkan data **peserta**.

## ✍️ Materi

1. Gambaran proyek dan data contoh.
2. Menyiapkan project.
3. Konfigurasi Spring, Hibernate, dan connection pool.
4. Entity dan DAO.
5. Service dan transaksi.
6. Controller dan halaman daftar.
7. Menambah peserta.
8. Mengubah peserta.
9. Menghapus peserta.
10. Pencarian dan pengurutan.
11. Ringkasan dan troubleshooting.

## 📚 Studi Kasus

Aplikasi **manajemen peserta pelatihan**, melanjutkan tabel `peserta` dari seri Hibernate CRUD.

## 💻 Prasyarat

* [Spring MVC](/spring/springframework/spring-mvc)
* [Hibernate CRUD](/spring/springframework/hibernate-crud)
* [Hibernate Relasi Antartabel](/spring/springframework/hibernate-relasi) membantu, tetapi proyek ini tidak memakai relasi.

Kode dicoba sebagai satu project utuh dengan Spring Framework **7.1.0**, Hibernate ORM **7.4.17**, HikariCP **7.1.0**, MySQL **8.0**, dan Jetty **12.1.15** lewat plugin Maven.
