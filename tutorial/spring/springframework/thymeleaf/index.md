---
sidebar_position: 13
---

# Thymeleaf dengan Spring Boot

## 🤔 Apa yang Dipelajari?

**Thymeleaf** adalah *template engine* Java untuk membuat halaman HTML dinamis. Pada seri ini kita memakainya bersama **Spring Boot** untuk membangun aplikasi web **CRUD** lengkap: daftar, tambah, ubah, dan hapus karyawan, dengan tampilan Bootstrap dan data dari database MySQL.

Ini bagian kursus (Section 73 dan 74) yang memakai Spring Boot, setelah Spring REST.

## ✍️ Materi

1. Apa itu Thymeleaf, dan template pertama.
2. CSS dan *static resources*.
3. Tabel dengan Thymeleaf.
4. Bootstrap.
5. CRUD: persiapan dan integrasi database.
6. Menambah karyawan.
7. Mengubah karyawan.
8. Menghapus karyawan.
9. Ringkasan dan troubleshooting.

## 📚 Studi Kasus

**Employee Directory**: aplikasi web untuk mengelola daftar karyawan. Kebutuhannya, seperti pada kursus:

* melihat daftar karyawan,
* menambah karyawan,
* mengubah karyawan,
* menghapus karyawan,
* memakai Thymeleaf dan Spring Boot.

## 🔗 Seri Lain yang Berkaitan

Blog ini juga punya pembahasan Spring Boot yang lebih luas. Seri ini mengikuti urutan kursus, sehingga ada sebagian yang tumpang tindih dengan:

* [Spring Boot MVC](/spring/springboot/springboot-mvc): Thymeleaf, form, data binding, dan validasi secara mendalam.
* [Spring Boot MVC CRUD](/spring/springboot/springboot-mvc-crud): CRUD dengan Thymeleaf.
* [Registrasi pengguna dengan Thymeleaf](/spring/springboot/springboot-registrasi-user): materi tambahan.

## 💻 Prasyarat

* [Spring MVC](/spring/springframework/spring-mvc)
* [Spring REST](/spring/springframework/spring-rest), terutama bab tentang HTTP dan JSON.
* Dasar Spring Boot: [quickstart](/spring/springboot/springboot-quickstart).
* Dasar **Spring Data JPA**, karena bagian CRUD memakai `JpaRepository`.
* JDK 21, Maven 3, MySQL 8.

## ⚠️ Beda dari Kursus

| Kursus | Seri ini |
| --- | --- |
| Spring Boot 2, Eclipse | **Spring Boot 4.0.1**, Maven dari terminal (`mvn spring-boot:run`) |
| `spring-boot-starter-web` | `spring-boot-starter-webmvc` |
| Bootstrap 4 | **Bootstrap 5** (beberapa nama kelas CSS berbeda) |
| Project disalin per tahap (`31`, `32`, ..., `37`) | Satu project berkembang bertahap |
| Kode service dan repository disalin dari project sebelumnya | Ditulis ulang pada bab 5 |

Kode dicoba dengan Spring Boot **4.0.1** (Spring Framework 7, Thymeleaf 3.1, Hibernate 7) dan MySQL **8.0**.
