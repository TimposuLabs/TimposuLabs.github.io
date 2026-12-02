---
sidebar_position: 12
---

# Registrasi Pengguna dengan Thymeleaf

:::info Materi tambahan
Seri ini **tidak ada** di CC kursus Udemy. Pada kursus, topik ini hanya berupa lecture FAQ tanpa caption. Isinya disusun sendiri dan **dicoba sungguhan** dengan Spring Boot 4.0.1, Thymeleaf, Spring Security, dan MySQL 8.
:::

## 🤔 Apa yang Dipelajari?

Pada [seri Spring Boot MVC Security](/spring/springboot/springboot-mvc-security), pengguna ditambahkan langsung lewat SQL. Aplikasi sungguhan membiarkan orang **mendaftar sendiri**. Seri ini membuat halaman registrasi:

* formulir dengan **validasi**,
* pengecekan **username ganda** dan **konfirmasi password**,
* password disimpan sebagai **hash bcrypt**,
* pengguna baru langsung bisa **login**.

## ✍️ Materi

1. Persiapan project dan database.
2. Konfigurasi Spring Security.
3. Formulir registrasi dan validasi.
4. Menyimpan pengguna dan mencoba login.
5. Ringkasan dan troubleshooting.

## 💻 Prasyarat

* [Spring Boot MVC](/spring/springboot/springboot-mvc), terutama form dan validasi.
* [Spring Boot MVC Security](/spring/springboot/springboot-mvc-security), terutama login kustom dan autentikasi JDBC.
* JDK 21, Maven 3, MySQL 8.
