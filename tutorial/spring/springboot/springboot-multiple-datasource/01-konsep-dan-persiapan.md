---
sidebar_position: 1
title: 'Konsep dan Persiapan'
---

## 🧭 Kapan Butuh Lebih dari Satu DataSource?

| Situasi | Contoh |
| --- | --- |
| Data dipisah per domain | Database `peserta` dan database `kursus` |
| Aplikasi baru membaca database lama | Database lama hanya dibaca, database baru untuk tulis |
| Basis data berbeda jenis | Satu MySQL dan satu PostgreSQL |
| Laporan | Database utama dan database replika khusus baca |

Jika semua tabel ada di satu database, **jangan** memakai cara ini. Satu DataSource jauh lebih sederhana.

## ⚙️ Apa yang Berubah?

Spring Boot **mundur** (*back off*) dari auto-configuration `DataSource` dan JPA jika Anda mendefinisikannya sendiri. Dengan dua database, untuk **masing-masing** kita siapkan empat hal:

| Komponen | Fungsi |
| --- | --- |
| `DataSource` | Koneksi dan connection pool ke database itu |
| `EntityManagerFactory` | Pabrik `EntityManager`, tahu entity mana yang masuk database itu |
| `TransactionManager` | Mengelola transaksi untuk database itu |
| `@EnableJpaRepositories` | Menghubungkan repository di satu package ke tiga komponen di atas |

Kunci pemisahnya: **entity dan repository dikelompokkan per package**. Setiap package dihubungkan ke satu database.

```text
com.timposulabs.multids
├── config/
│   ├── PesertaDbConfig.java     (database peserta, PRIMARY)
│   └── KursusDbConfig.java      (database kursus)
├── peserta/                     (Peserta, PesertaRepository)
├── kursus/                      (Kursus, KursusRepository)
└── web/                         (DemoController)
```

## 1️⃣ Database

Buat dua database dengan satu tabel masing-masing:

```sql title="sql/skema-multids.sql"
CREATE DATABASE IF NOT EXISTS peserta_db CHARACTER SET utf8mb4;
CREATE DATABASE IF NOT EXISTS kursus_db CHARACTER SET utf8mb4;
GRANT ALL PRIVILEGES ON peserta_db.* TO 'latihan'@'localhost';
GRANT ALL PRIVILEGES ON kursus_db.* TO 'latihan'@'localhost';

USE peserta_db;
DROP TABLE IF EXISTS peserta;
CREATE TABLE peserta (
    id INT NOT NULL AUTO_INCREMENT,
    nama VARCHAR(50) NOT NULL,
    PRIMARY KEY (id)
);
INSERT INTO peserta (nama) VALUES ('Ani'), ('Budi');

USE kursus_db;
DROP TABLE IF EXISTS kursus;
CREATE TABLE kursus (
    id INT NOT NULL AUTO_INCREMENT,
    judul VARCHAR(80) NOT NULL,
    PRIMARY KEY (id)
);
INSERT INTO kursus (judul) VALUES ('Spring Boot'), ('Hibernate');
```

## 2️⃣ pom.xml

```xml title="pom.xml (dependencies)"
<dependencies>
	<dependency>
		<groupId>org.springframework.boot</groupId>
		<artifactId>spring-boot-starter-webmvc</artifactId>
	</dependency>
	<dependency>
		<groupId>org.springframework.boot</groupId>
		<artifactId>spring-boot-starter-data-jpa</artifactId>
	</dependency>
	<dependency>
		<groupId>com.mysql</groupId>
		<artifactId>mysql-connector-j</artifactId>
		<scope>runtime</scope>
	</dependency>
</dependencies>
```

Parent-nya `spring-boot-starter-parent` 4.0.1, dengan `java.version` 21, seperti pada seri lain. `spring-boot-starter-webmvc` hanya untuk controller pengujian.

## 3️⃣ application.properties

Perhatikan: **tidak ada** `spring.datasource.*`. Kita memakai awalan sendiri, `app.datasource.<nama>`:

```properties title="src/main/resources/application.properties"
spring.application.name=multids

# datasource pertama: peserta (primary)
app.datasource.peserta.url=jdbc:mysql://localhost:3306/peserta_db
app.datasource.peserta.username=latihan
app.datasource.peserta.password=${DB_PASSWORD}

# datasource kedua: kursus
app.datasource.kursus.url=jdbc:mysql://localhost:3306/kursus_db
app.datasource.kursus.username=latihan
app.datasource.kursus.password=${DB_PASSWORD}
```

Awalan `app.datasource` hanya konvensi kita. Bagian terakhir (`peserta`, `kursus`) menjadi pembeda, dan dipakai pada `@ConfigurationProperties` di bab berikutnya.

Password dibaca dari environment variable `DB_PASSWORD`.

:::tip Jangan pakai spring.datasource.*
Jika Anda memakai `spring.datasource.url` lalu mendefinisikan dua DataSource sendiri, propertinya akan bingung milik siapa. Awalan sendiri menghilangkan kebingungan itu.
:::

Bab berikutnya menulis konfigurasinya.
