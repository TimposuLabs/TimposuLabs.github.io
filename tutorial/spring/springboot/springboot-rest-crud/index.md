---
sidebar_position: 4
---

# Spring Boot REST CRUD API

## 🤔 Apa yang Dipelajari?

Di seri ini kita membangun **REST API** untuk mengelola data. Dimulai dari data di memori, lalu tersambung ke database, dan terakhir didokumentasikan.

## ✍️ Materi

1. Konsep REST, JSON, dan HTTP.
2. REST controller dan konversi JSON.
3. Path variable.
4. Penanganan exception, lalu penanganan global.
5. Desain REST API.
6. Project CRUD: DAO, service, dan controller.
7. `PUT`, `DELETE`, dan `PATCH`.
8. Pesan error validasi per field.
9. Spring Data JPA, lalu pagination, sorting, dan filter.
10. Spring Data REST.
11. Dokumentasi dengan OpenAPI dan Swagger UI.

## 🏪 Studi Kasus

Bagian awal memakai data **pelanggan** yang disimpan di memori. Setelah itu kita membuat API **katalog produk** toko yang tersambung ke MySQL.

## 💻 Prasyarat

* Sudah mempelajari [Spring Core](/spring/springboot/spring-core) dan [JPA/Hibernate](/spring/springboot/springboot-jpa-hibernate) bab dasar.
* JDK 21 atau yang lebih baru.
* MySQL 8, mulai materi Persiapan Project CRUD.
* `curl` atau [Postman](https://www.postman.com/).

Buat project lewat [Spring Initializr](https://start.spring.io/):

| Pilihan | Nilai |
| --- | --- |
| Project | Maven |
| Spring Boot | Versi 4 yang stabil |
| Group | `com.timposulabs` |
| Artifact | `restcrud` |
| Package name | `com.timposulabs.restcrud` |
| Java | 21 |
| Dependencies | `Spring Web` |

Contoh di seri ini sudah dicoba dengan Spring Boot **4.0.1**. Class utamanya bernama `RestcrudApplication`.

:::info
Pengujian otomatis untuk REST API dibahas di seri [REST API Testing](/spring/springboot-unit-test/rest-api-testing/pengenalan-rest-testing).
:::
