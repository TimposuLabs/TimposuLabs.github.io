---
sidebar_position: 7
title: 'Persiapan Project CRUD'
---

Arsitektur yang akan kita bangun:

```
REST Controller  →  Service  →  DAO  →  MySQL
```

## 1️⃣ Database

Jalankan sebagai `root`:

```sql
CREATE DATABASE toko;
CREATE USER 'toko_app'@'localhost' IDENTIFIED BY 'ganti-password-ini';
GRANT ALL PRIVILEGES ON toko.* TO 'toko_app'@'localhost';

USE toko;

CREATE TABLE produk (
    id       INT NOT NULL AUTO_INCREMENT,
    nama     VARCHAR(100) NOT NULL,
    kategori VARCHAR(50)  NOT NULL,
    harga    DECIMAL(12,2) NOT NULL,
    stok     INT NOT NULL,
    PRIMARY KEY (id)
);

INSERT INTO produk (nama, kategori, harga, stok) VALUES
('Buku Tulis',   'alat-tulis', 5000,   100),
('Pulpen',       'alat-tulis', 3000,   250),
('Tas Sekolah',  'tas',        150000, 15),
('Botol Minum',  'peralatan',  45000,  40),
('Kotak Pensil', 'alat-tulis', 20000,  60);
```

Persiapan MySQL dijelaskan pada materi [Membuat Project JPA](/spring/springboot/springboot-jpa-hibernate/membuat-project).

## 2️⃣ Dependency

Tambahkan ke `pom.xml`:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-j</artifactId>
    <scope>runtime</scope>
</dependency>
```

Untuk restart otomatis saat development, tambahkan juga [DevTools](/spring/springboot/springboot-quickstart/devtools).

## 3️⃣ Konfigurasi

`application.properties`:

```properties
spring.application.name=restcrud
spring.datasource.url=jdbc:mysql://localhost:3306/toko
spring.datasource.username=toko_app
spring.datasource.password=${DB_PASSWORD}
```

Isi *environment variable* `DB_PASSWORD` sebelum menjalankan aplikasi.

## 4️⃣ Entity

`entity/Produk.java`:

```java
package com.timposulabs.restcrud.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.math.BigDecimal;

@Entity
@Table(name = "produk")
public class Produk {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @Column(name = "nama")
    private String nama;

    @Column(name = "kategori")
    private String kategori;

    @Column(name = "harga")
    private BigDecimal harga;

    @Column(name = "stok")
    private int stok;

    public Produk() {
    }

    public Produk(Integer id, String nama, String kategori, BigDecimal harga, int stok) {
        this.id = id;
        this.nama = nama;
        this.kategori = kategori;
        this.harga = harga;
        this.stok = stok;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getNama() {
        return nama;
    }

    public void setNama(String nama) {
        this.nama = nama;
    }

    public String getKategori() {
        return kategori;
    }

    public void setKategori(String kategori) {
        this.kategori = kategori;
    }

    public BigDecimal getHarga() {
        return harga;
    }

    public void setHarga(BigDecimal harga) {
        this.harga = harga;
    }

    public int getStok() {
        return stok;
    }

    public void setStok(int stok) {
        this.stok = stok;
    }

    @Override
    public String toString() {
        return "Produk [id=" + id + ", nama=" + nama + ", kategori=" + kategori
                + ", harga=" + harga + ", stok=" + stok + "]";
    }
}
```

:::tip
Gunakan `BigDecimal` untuk uang. Tipe `double` dan `float` tidak bisa menyimpan banyak nilai desimal secara tepat.
:::
