---
sidebar_position: 5
title: 'Menghubungkan Aplikasi ke MySQL'
---

Dengan MySQL, data **tetap tersimpan** walaupun aplikasi dihentikan. Test tetap memakai H2.

:::warning
Selesaikan materi [Mengamankan Konfigurasi Test](/spring/springboot-unit-test/halaman-detail-anggota/properties-test-yang-aman) **sebelum** mengikuti langkah di bawah.
:::

:::note
Langkah pada halaman ini **belum diuji dengan server MySQL**. Yang sudah diuji adalah test tetap berjalan dengan H2 ketika konfigurasi utama mengarah ke MySQL. Sesuaikan dengan instalasi MySQL Anda.
:::

## 💻 Prasyarat

MySQL Server sudah terpasang. Untuk menjalankan SQL, gunakan terminal `mysql` atau MySQL Workbench.

## 1️⃣ Dependency

```xml
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-j</artifactId>
    <scope>runtime</scope>
</dependency>
```

Dependency H2 tetap dipertahankan untuk testing.

## 2️⃣ Buat Database dan Tabel

```sql
CREATE DATABASE toko;
USE toko;

CREATE TABLE anggota (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE transaksi (
    id INT AUTO_INCREMENT PRIMARY KEY,
    anggota_id INT NOT NULL,
    kategori VARCHAR(20) NOT NULL,
    jumlah INT NOT NULL
);

CREATE USER 'toko_user'@'localhost' IDENTIFIED BY 'ganti-password-ini';
GRANT SELECT, INSERT, UPDATE, DELETE ON toko.* TO 'toko_user'@'localhost';
```

Aplikasi memakai user **khusus** dengan hak akses terbatas, bukan `root`.

## 3️⃣ Konfigurasi Aplikasi

Tambahkan ke `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/toko
spring.datasource.username=toko_user
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=none
```

* `${DB_PASSWORD}` dibaca dari *environment variable*, sehingga password **tidak ikut tersimpan di Git**.
* `ddl-auto=none`: Hibernate tidak mengubah struktur tabel. Struktur dikelola lewat script SQL. Untuk project yang berkembang, gunakan alat migrasi seperti Flyway atau Liquibase.

:::info
Pada tutorial lama, Anda mungkin menemukan `ddl-auto=update` dan property `initialization-mode`. Perubahan struktur otomatis dengan `update` sulit dikontrol pada database yang datanya penting.
:::

## 4️⃣ Jalankan Aplikasi

Linux, macOS, atau Git Bash:

```bash
DB_PASSWORD='ganti-password-ini' mvn spring-boot:run
```

Windows PowerShell:

```powershell
$env:DB_PASSWORD = "ganti-password-ini"
mvn spring-boot:run
```

Buka http://localhost:8080/anggota, tambahkan data, lalu hentikan dan jalankan lagi aplikasinya. Data seharusnya masih ada.

## 5️⃣ Pastikan Test Tetap Memakai H2

```bash
mvn clean test
```

Dengan file `config/application.properties` dari materi sebelumnya, test tidak memerlukan server MySQL.

## ⚠️ H2 Bukan MySQL

Test dengan H2 tidak membuktikan bahwa script tabel dan query berjalan di MySQL. Untuk memastikannya, jalankan integration test terhadap MySQL yang **khusus untuk testing**. Salah satu caranya memakai [Testcontainers](https://testcontainers.com/), yang menjalankan database dalam container selama test berlangsung.

## 🎉 Rangkuman

| Kebutuhan | Cara |
| --- | --- |
| Data permanen | MySQL |
| Test cepat tanpa instalasi | H2 in-memory |
| Mencegah test menyentuh database asli | `src/test/resources/config/application.properties` |
| Menjaga password | *Environment variable* |
