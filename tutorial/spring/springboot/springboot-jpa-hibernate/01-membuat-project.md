---
sidebar_position: 1
title: 'Membuat Project'
---

:::info
Contoh pada bab dasar (Membuat Project sampai Delete Data) sudah dicoba dengan **Spring Boot 4.0.1** dan **MySQL 8.0**. Jika di kemudian hari ada perubahan, silakan menyesuaikan.
:::

## 🧩 Hibernate, JPA, dan JDBC

Sebelum menulis kode, kenali dulu lapisan yang akan dipakai:

```
Kode aplikasi
     │  memakai API JPA (EntityManager)
     ▼
Hibernate        → implementasi JPA, menerjemahkan objek menjadi SQL
     │  memakai
     ▼
JDBC + Driver    → API standar Java untuk berbicara dengan database
     ▼
MySQL
```

| Istilah | Perannya |
| --- | --- |
| **ORM** | Teknik memetakan objek Java ke tabel database |
| **JPA** (Jakarta Persistence API) | Spesifikasi atau kumpulan aturan untuk ORM. Dulu bernama Java Persistence API |
| **Hibernate** | Implementasi JPA yang dipakai secara bawaan oleh Spring Boot |
| **JDBC** | Dasar komunikasi Java dengan database |

Hibernate **tidak menggantikan JDBC**. Hibernate berada di atasnya, dan seluruh komunikasi ke database tetap lewat JDBC. Karena itu kita tetap membutuhkan **driver JDBC** MySQL.

Dengan menulis kode terhadap API JPA, ketergantungan pada satu implementasi menjadi lebih kecil. Implementasi lain, misalnya EclipseLink, bisa dipakai dengan perubahan konfigurasi. Fitur khusus Hibernate tentu tidak ikut berpindah.

## 1️⃣ Persiapan MySQL

Yang dibutuhkan:

* **MySQL Server**: tempat data disimpan.
* **Klien database**: misalnya [MySQL Workbench](https://dev.mysql.com/downloads/workbench/) atau perintah `mysql` di terminal.

Masuk sebagai `root`, lalu jalankan script berikut. Script ini membuat database, user khusus untuk aplikasi, dan tabel `student`.

```sql
CREATE DATABASE school;
CREATE USER 'belajar'@'localhost' IDENTIFIED BY 'ganti-password-ini';
GRANT ALL PRIVILEGES ON school.* TO 'belajar'@'localhost';

USE school;

CREATE TABLE student (
    id         BIGINT NOT NULL AUTO_INCREMENT,
    first_name VARCHAR(255),
    last_name  VARCHAR(255),
    email      VARCHAR(255),
    PRIMARY KEY (id)
);
```

Periksa hasilnya:

```
mysql> describe student;
+------------+--------------+------+-----+---------+----------------+
| Field      | Type         | Null | Key | Default | Extra          |
+------------+--------------+------+-----+---------+----------------+
| id         | bigint       | NO   | PRI | NULL    | auto_increment |
| first_name | varchar(255) | YES  |     | NULL    |                |
| last_name  | varchar(255) | YES  |     | NULL    |                |
| email      | varchar(255) | YES  |     | NULL    |                |
+------------+--------------+------+-----+---------+----------------+
```

:::warning
Jangan memakai user `root` untuk aplikasi. User `belajar` hanya diberi hak pada database `school`. Pada aplikasi sungguhan, hak aksesnya sebaiknya dibatasi lagi sesuai kebutuhan.
:::

## 2️⃣ Inisialisasi Proyek

Gunakan [Spring Initializr](https://start.spring.io/):

* **Project**: Maven (atau Gradle).
* **Language**: Java (Versi 21).
* **Spring Boot Version**: 4.x.x yang stabil.
* **Group**: `com.timposulabs`
* **Artifact**: `belajar`
* **Dependencies**:
    * **Spring Data JPA**: membawa JPA dan Hibernate.
    * **MySQL Driver**: driver JDBC untuk MySQL.

:::note
Walaupun dependency-nya bernama Spring Data JPA, pada bab dasar ini kita memakai `EntityManager` secara langsung. Ini membantu memahami cara kerja JPA sebelum memakai abstraksi seperti `JpaRepository`. Keduanya bisa dipakai dalam satu project: `EntityManager` untuk kendali yang lebih rinci, `JpaRepository` untuk mengurangi kode CRUD.
:::

## 3️⃣ Konfigurasi Database

Isi `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/school
spring.datasource.username=belajar
spring.datasource.password=${DB_PASSWORD}

spring.jpa.show-sql=true

# matikan banner dan kurangi log (opsional, cocok untuk aplikasi command line)
spring.main.banner-mode=off
logging.level.root=warn
```

Dari tiga properti `spring.datasource.*` ini, Spring Boot otomatis membuat `DataSource`, lalu menyiapkan `EntityManager`.

* Nama class driver **tidak perlu ditulis**, karena dikenali dari URL.
* Dialek Hibernate juga tidak perlu ditulis, karena dikenali dari koneksi database.
* Password dibaca dari *environment variable* `DB_PASSWORD`, agar tidak tersimpan di Git.

```bash
# macOS / Linux
export DB_PASSWORD='ganti-password-ini'
```

```powershell
# Windows PowerShell
$env:DB_PASSWORD = "ganti-password-ini"
```

Di IDE, isi variabel tersebut pada *Run Configuration*.

:::tip
`logging.level.root=warn` menyembunyikan log informasi. Peringatan dan error tetap tampil.
:::

## 4️⃣ Membuat Main App

Project ini berupa aplikasi **command line**, supaya fokus pada JPA. Ubah class utama:

```java
package com.timposulabs.belajar;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class Application {

	public static void main(String[] args) {
		SpringApplication.run(Application.class, args);
	}

	// dijalankan setelah semua bean selesai dibuat
	@Bean
	public CommandLineRunner commandLineRunner() {
		return runner -> {
			System.out.println("Hello World");
		};
	}
}
```

:::info
Spring Initializr menamai class utama `BelajarApplication`. Di seri ini namanya diubah menjadi `Application`.
:::

## 5️⃣ Verifikasi Koneksi

Jalankan class utama. Jika konfigurasi benar, tampil:

```
Hello World
```

Lalu aplikasi berhenti, karena tidak ada web server.

Coba isi `DB_PASSWORD` dengan nilai yang salah. Aplikasi gagal start, dan di dalam log ada pesan `Access denied for user 'belajar'@'localhost'`. Percobaan ini membuktikan aplikasi memang tersambung ke database. Kembalikan password yang benar sebelum lanjut.
