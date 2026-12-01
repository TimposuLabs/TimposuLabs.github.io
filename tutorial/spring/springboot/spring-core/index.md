---
sidebar_position: 2
---

# Spring Core

## 🤔 Apa itu Spring Core?

**Spring Core** adalah fondasi Spring Framework. Intinya adalah **Spring container**, yang membuat objek, mengelolanya, dan menghubungkan satu objek dengan objek lain. Fitur seperti web, akses database, dan keamanan dibangun di atas fondasi ini.

## ✍️ Materi

1. Inversion of Control dan Dependency Injection.
2. Constructor injection.
3. Component scanning.
4. Setter injection.
5. Field injection.
6. Memilih bean dengan `@Qualifier`.
7. Bean utama dengan `@Primary`.
8. Lazy initialization.
9. Bean scope.
10. Lifecycle bean.
11. Java config dengan `@Bean`.

## 🏪 Studi Kasus

Kita membangun fitur **notifikasi toko**. Saat pesanan diterima, aplikasi mengirim pemberitahuan lewat email, SMS, atau saluran lain. Cara pengirimannya harus bisa diganti **tanpa mengubah class yang memakainya**.

## 💻 Persiapan

Selesaikan dulu [Spring Boot Quickstart](/spring/springboot/springboot-quickstart), lalu buat project baru lewat [Spring Initializr](https://start.spring.io/):

| Pilihan | Nilai |
| --- | --- |
| Project | Maven |
| Spring Boot | Versi 4 yang stabil |
| Group | `com.timposulabs` |
| Artifact | `core` |
| Package name | `com.timposulabs.core` |
| Java | 21 |
| Dependencies | `Spring Web` |

Contoh di seri ini sudah dicoba dengan Spring Boot **4.0.1**. Class utamanya bernama `CoreApplication`.
