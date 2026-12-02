---
sidebar_position: 11
---

# Spring Security

## 🤔 Apa yang Dipelajari?

Cara mengamankan aplikasi web Spring MVC: halaman login, pengguna dan role, pembatasan akses, hingga menyimpan pengguna di database dengan password terenkripsi. Di bagian akhir, ada dua bab tambahan di luar kursus: **JWT** untuk API, dan **OAuth2** untuk login dengan akun penyedia lain.

## ✍️ Materi

1. Gambaran Spring Security.
2. Project Spring MVC dengan konfigurasi Java.
3. Keamanan dasar.
4. Halaman login kustom.
5. Halaman login dengan Bootstrap.
6. Logout.
7. CSRF.
8. Menampilkan pengguna dan role.
9. Membatasi akses berdasarkan role.
10. Halaman akses ditolak.
11. Menampilkan konten berdasarkan role.
12. Autentikasi dengan database (JDBC).
13. Enkripsi password dengan bcrypt.
14. Menerapkan ke aplikasi lain dan halaman publik.
15. **Tambahan**: JWT untuk API.
16. **Tambahan**: OAuth2 login.
17. Ringkasan dan troubleshooting.

## 📚 Studi Kasus

Aplikasi perusahaan dengan tiga pengguna:

| Pengguna | Role | Halaman |
| --- | --- | --- |
| `john` | `KARYAWAN` | Beranda |
| `mary` | `KARYAWAN`, `MANAJER` | Beranda, retret kepemimpinan |
| `susan` | `KARYAWAN`, `ADMIN` | Beranda, pelayaran liburan admin |

Password semua pengguna di contoh: `test123`. Itu hanya untuk belajar.

## 💻 Prasyarat

* [Spring MVC](/spring/springframework/spring-mvc)
* [Proyek Spring MVC dan Hibernate](/spring/springframework/proyek-spring-hibernate), untuk bab JDBC.
* [Maven](/spring/springframework/maven)

## ⚠️ Beda dari Kursus

Kursus ini direkam untuk **Spring Security 5**. Sebagian kodenya tidak lagi berlaku:

* `WebSecurityConfigurerAdapter` sudah **dihapus**. Gantinya: bean `SecurityFilterChain`.
* `authorizeRequests` dan `antMatchers` diganti `authorizeHttpRequests` dan `requestMatchers`.
* Otorisasi kini juga berlaku untuk dispatch **FORWARD**, yang membuat halaman JSP tidak tampil jika tidak ditangani. Dibahas pada [bab login kustom](/spring/springframework/spring-security/login-form-kustom).

Kode dicoba dengan Spring Framework **7.1.0**, Spring Security **7.2.0**, MySQL **8.0**, dan Jetty **12.1.15**.
