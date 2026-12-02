---
sidebar_position: 12
---

# Spring REST

## 🤔 Apa yang Dipelajari?

Cara membangun **REST API** dengan Spring: aplikasi yang tidak menampilkan halaman web, melainkan mengirim dan menerima **data JSON** lewat HTTP. Mulai dari konsep, JSON dan Jackson, `@RestController`, penanganan error, hingga proyek CRUD lengkap yang tersambung ke database.

## ✍️ Materi

1. Apa itu REST web service.
2. JSON dan Jackson.
3. Demo Jackson: membaca dan menulis JSON.
4. HTTP dan klien REST.
5. REST controller pertama.
6. Mengembalikan POJO sebagai JSON.
7. `@PathVariable`.
8. Penanganan exception.
9. Penanganan exception global dengan `@ControllerAdvice`.
10. Desain API.
11. Proyek CRM: persiapan dan tinjauan kode.
12. Mengambil data customer (GET).
13. Penanganan exception pada proyek CRM.
14. Menambah customer (POST).
15. Mengubah customer (PUT).
16. Menghapus customer (DELETE).
17. Ringkasan dan troubleshooting.

## 📚 Studi Kasus

Dua contoh, mengikuti kursus:

| Contoh | Dipakai di bab | Isi |
| --- | --- | --- |
| **Student** | 3 sampai 9 | Daftar `Student` yang ditulis langsung di kode. Dipakai untuk belajar `@RestController`, `@PathVariable`, dan penanganan error |
| **CRM (Customer)** | 11 sampai 16 | CRUD lengkap `Customer` pada database MySQL, lewat service dan DAO Hibernate |

## 💻 Prasyarat

* [Spring MVC](/spring/springframework/spring-mvc)
* [Proyek Spring MVC dan Hibernate](/spring/springframework/proyek-spring-hibernate), karena proyek CRM memakai lapisan service dan DAO yang sama.
* [Maven](/spring/springframework/maven)

## ⚠️ Beda dari Kursus

Kursus ini direkam dengan Spring 5, Jackson 2, dan Eclipse. Beberapa hal berbeda pada versi terbaru:

| Kursus | Seri ini |
| --- | --- |
| Jackson 2 (`com.fasterxml.jackson.core`) | **Jackson 3** (`tools.jackson.core`). `ObjectMapper` tidak bisa diubah setelah dibuat, dan properti JSON yang tidak dikenal **tidak lagi menyebabkan galat** |
| `session.saveOrUpdate()` | Dihapus pada Hibernate 7. Diganti `persist()` dan `merge()` |
| c3p0 | HikariCP |
| Tomcat dan Eclipse | Jetty lewat `mvn jetty:run` |
| Postman | `curl`. Langkah Postman dari kursus tetap dijelaskan |

Kode dicoba dengan Spring Framework **7.1.0**, Jackson **3.3.0**, Hibernate **7.4.17**, MySQL **8.0**, dan Jetty **12.1.15**.
