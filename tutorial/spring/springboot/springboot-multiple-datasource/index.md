---
sidebar_position: 13
---

# Multiple DataSource

:::info Materi tambahan
Seri ini **tidak ada** di CC kursus Udemy. Pada kursus, topik ini hanya berupa lecture FAQ tanpa caption. Isinya disusun sendiri dan **dicoba sungguhan** dengan Spring Boot 4.0.1, Spring Data JPA, Hibernate 7, dan MySQL 8.
:::

## 🤔 Apa yang Dipelajari?

Spring Boot mengonfigurasi **satu** database secara otomatis dari `spring.datasource.*`. Bagaimana jika aplikasi harus terhubung ke **dua database** sekaligus? Misalnya data peserta ada di satu database, dan data kursus di database lain.

Pada kondisi itu, auto-configuration tidak bisa menebak mana yang dimaksud, sehingga kita menyusun sendiri **DataSource**, **EntityManagerFactory**, dan **TransactionManager** untuk setiap database.

## ✍️ Materi

1. Konsep dan persiapan.
2. Konfigurasi DataSource dan JPA untuk dua database.
3. Entity, repository, dan pengujian.
4. Transaksi, jebakan, dan troubleshooting.

## 📚 Studi Kasus

| Database | Tabel | Package kode |
| --- | --- | --- |
| `peserta_db` (**primary**) | `peserta` | `com.timposulabs.multids.peserta` |
| `kursus_db` | `kursus` | `com.timposulabs.multids.kursus` |

## 💻 Prasyarat

* [Spring Boot JPA dan Hibernate](/spring/springboot/springboot-jpa-hibernate)
* Pemahaman dasar `@Transactional`.
* JDK 21, Maven 3, MySQL 8.
