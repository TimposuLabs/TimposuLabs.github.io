---
sidebar_position: 5
---

# Spring Boot REST API Security

## 🤔 Mengapa REST API Perlu Diamankan?

API katalog produk yang dibangun di seri [REST CRUD API](/spring/springboot/springboot-rest-crud) bisa dipakai **siapa saja**, termasuk untuk menghapus data. Di seri ini kita mengamankannya dengan **Spring Security**.

## ✍️ Materi

1. Konsep Spring Security.
2. Mengaktifkan Spring Security.
3. User di memori.
4. Membatasi akses berdasarkan role.
5. CSRF, aturan bawaan, dan pengujian.
6. JDBC authentication.
7. Password dengan BCrypt.
8. Tabel keamanan kustom.
9. Response `401` dan `403` dalam JSON.
10. Login dengan JPA lewat `UserDetailsService`.
11. Swagger UI dan CORS.
12. Konsep JWT.
13. Membuat token saat login.
14. Memvalidasi token.
15. Pengujian dan keterbatasan JWT.
16. Konsep OAuth 2.0 dan OpenID Connect.
17. Membuat Authorization Server.
18. API sebagai Resource Server.
19. Authorization Code dengan PKCE.
20. Client Credentials dan pengujian.

## 💻 Prasyarat

* Project dari seri REST CRUD API sampai materi [Spring Data JPA](/spring/springboot/springboot-rest-crud/spring-data-jpa), **dengan** REST controller.
* MySQL dengan database `toko` dari materi [Persiapan Project CRUD](/spring/springboot/springboot-rest-crud/persiapan-project-crud).
* `curl` atau Postman.

Contoh di seri ini sudah dicoba dengan Spring Boot **4.0.1**.

:::info
Untuk aplikasi web dengan halaman login, lihat seri [Spring Boot MVC Security](/spring/springboot/springboot-mvc-security).
:::
