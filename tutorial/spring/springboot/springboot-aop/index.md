---
sidebar_position: 10
---

# Spring AOP

## 🤔 Apa itu AOP?

**AOP** (*Aspect-Oriented Programming*) adalah cara menaruh kode yang dibutuhkan **banyak class**, misalnya logging atau pengukuran waktu, di **satu tempat**. Kode tersebut lalu diterapkan ke method lain **tanpa mengubah isi method itu**.

## ✍️ Materi

1. Masalah yang diselesaikan AOP.
2. Konsep, istilah, dan cara kerja proxy.
3. Menyiapkan project.
4. Advice `@Before`.
5. Pointcut: nama method dan tipe kembalian.
6. Pointcut: parameter dan package.
7. Pointcut declaration.
8. Menggabungkan pointcut.
9. Urutan aspect dengan `@Order`.
10. Membaca informasi method dengan `JoinPoint`.
11. `@AfterReturning`.
12. `@AfterThrowing` dan `@After`.
13. `@Around`.
14. `@Around` dan exception.
15. Keterbatasan proxy.
16. Logging pada REST API.
17. Troubleshooting dan ringkasan.

## 📚 Studi Kasus

Bab 1 sampai 15 memakai aplikasi console **perpustakaan** yang kecil, sehingga hasil setiap advice terlihat jelas. Bab 16 menerapkan AOP pada REST API dari seri [REST CRUD API](/spring/springboot/springboot-rest-crud).

## 💻 Persiapan

Pahami dulu [Spring Core](/spring/springboot/spring-core), terutama bean dan dependency injection. Untuk bab 16, siapkan project REST CRUD API.

Kode dan hasil di seri ini dicoba dengan Spring Boot **4.0.1** (Spring Framework 7.0.2, AspectJ Weaver 1.9.25.1).
