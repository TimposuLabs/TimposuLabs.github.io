---
sidebar_position: 3
---

# Spring Boot JPA/Hibernate CRUD

Seri ini membahas **dasar JPA/Hibernate** untuk satu entity: membuat project, memetakan entity, lalu operasi *Create*, *Read*, *Update*, dan *Delete* dengan `EntityManager`. Relasi antartabel dibahas di seri [JPA/Hibernate Advanced Mapping](/spring/springboot/springboot-jpa-advanced-mapping), sedangkan contoh Spring Data JPA ada di materi [Spring Data JPA](/spring/springboot/springboot-rest-crud/spring-data-jpa).

## 🫤 Apa itu Spring Boot JPA & Hibernate?

Dalam pengembangan aplikasi Java modern, **Spring Boot JPA** adalah standar industri untuk mengelola data antara aplikasi dan database relasional. Teknologi ini terdiri dari tiga komponen utama yang bekerja bersama:

* **JPA (Jakarta Persistence API)**: Sebuah spesifikasi atau "aturan main" standar di Java untuk mengelola data relasional. JPA menentukan bagaimana kita memetakan objek Java menjadi tabel database (ORM).
* **Implementasi JPA** adalah framework atau library konkret yang menjalankan aturan-aturan yang ditetapkan oleh spesifikasi Jakarta Persistence API (JPA). Beberapa contoh implementasi dari JPA adalah [Hibernate](https://hibernate.org/), [EclipseLink](https://eclipse.dev/eclipselink/) dan [Apache OpenJPA](https://openjpa.apache.org/).
* **Hibernate**: Implementasi paling populer dari spesifikasi JPA. Hibernate adalah mesin yang bekerja di balik layar untuk menghasilkan kueri SQL secara otomatis sehingga Anda tidak perlu menulis SQL manual untuk operasi dasar.
* **Spring Data JPA**: Bagian dari ekosistem Spring Boot yang memberikan abstraksi tambahan di atas Hibernate. Ini memungkinkan Anda melakukan operasi database hanya dengan mendefinisikan interface (Repository), tanpa harus menulis implementasi kuerinya.

## ✍️ Mengapa Harus Menggunakannya?

* **Produktivitas Tinggi**: Anda dapat membuat operasi **CRUD** (Create, Read, Update, Delete) lengkap hanya dalam hitungan menit tanpa menulis satu baris SQL pun.
* **Pengurangan Kode Boilerplate**: Tidak perlu lagi membuka/menutup koneksi database secara manual seperti pada JDBC lama.
* **Database Agnostic**: Anda bisa berpindah dari MySQL ke PostgreSQL atau Oracle hanya dengan mengganti satu baris konfigurasi; Hibernate akan menyesuaikan dialek SQL-nya secara otomatis.
* **Fitur Modern**: Mendukung fitur canggih seperti *automatic auditing* (mencatat kapan data dibuat/diubah), pagination otomatis, dan integrasi mudah dengan database NoSQL atau cloud-native.
