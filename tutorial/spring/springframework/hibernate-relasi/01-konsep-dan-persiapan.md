---
sidebar_position: 1
title: 'Konsep Relasi dan Persiapan'
---

## 🔑 Primary Key dan Foreign Key

* **Primary key** mengenali satu baris.
* **Foreign key** adalah kolom yang menunjuk primary key baris lain. Database menjaganya agar selalu menunjuk data yang ada (*referential integrity*).

## 🔗 Jenis Relasi

| Relasi | Contoh | Penyimpanan |
| --- | --- | --- |
| One-to-One | Instruktur dan detailnya | Foreign key di salah satu tabel |
| One-to-Many / Many-to-One | Instruktur dan kursusnya | Foreign key di tabel sisi "banyak" |
| Many-to-Many | Kursus dan peserta | **Tabel penghubung** |

## 🧭 Arah, Pemilik, dan Istilah Lain

| Istilah | Artinya |
| --- | --- |
| **Satu arah** (*unidirectional*) | Hanya satu entity yang punya referensi ke yang lain |
| **Dua arah** (*bidirectional*) | Keduanya saling punya referensi |
| **Sisi pemilik** (*owning side*) | Sisi yang **menentukan** isi foreign key atau tabel penghubung |
| `mappedBy` | Menandai sisi **bukan pemilik** (*inverse*), dan menyebut property di sisi pemilik |
| **Cascade** | Operasi pada satu entity diteruskan ke entity terkait |
| **Fetch** | Kapan data relasi dibaca |

Arah hubungan adalah urusan **class Java**. Skema tabelnya bisa sama untuk satu arah maupun dua arah.

## 🗄️ Skema Database

Gunakan user `latihan` dari [Hibernate CRUD](/spring/springframework/hibernate-crud/persiapan). Jalankan sebagai administrator:

```sql title="relasi.sql"
CREATE DATABASE pelatihan_relasi;
GRANT ALL PRIVILEGES ON pelatihan_relasi.* TO 'latihan'@'localhost';

USE pelatihan_relasi;

CREATE TABLE detail_instruktur (
    id INT AUTO_INCREMENT PRIMARY KEY,
    kanal_video VARCHAR(100),
    hobi VARCHAR(100)
);

CREATE TABLE instruktur (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100),
    email VARCHAR(100),
    detail_id INT UNIQUE,
    CONSTRAINT fk_instruktur_detail FOREIGN KEY (detail_id) REFERENCES detail_instruktur (id)
);

CREATE TABLE kursus (
    id INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(100) NOT NULL UNIQUE,
    instruktur_id INT,
    CONSTRAINT fk_kursus_instruktur FOREIGN KEY (instruktur_id) REFERENCES instruktur (id)
);

CREATE TABLE ulasan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    komentar VARCHAR(500),
    kursus_id INT,
    CONSTRAINT fk_ulasan_kursus FOREIGN KEY (kursus_id) REFERENCES kursus (id)
);

CREATE TABLE peserta (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100),
    email VARCHAR(100)
);

CREATE TABLE kursus_peserta (
    kursus_id INT NOT NULL,
    peserta_id INT NOT NULL,
    PRIMARY KEY (kursus_id, peserta_id),
    CONSTRAINT fk_kp_kursus FOREIGN KEY (kursus_id) REFERENCES kursus (id),
    CONSTRAINT fk_kp_peserta FOREIGN KEY (peserta_id) REFERENCES peserta (id)
);
```

`detail_id` diberi `UNIQUE`, agar satu detail hanya dimiliki satu instruktur. Foreign key di skema ini **tidak** memakai `ON DELETE CASCADE`. Penghapusan berantai diatur dari Hibernate.

## 📁 Project

Salin project `hibernate-dasar` menjadi project baru. Ubah `artifactId` menjadi `hibernate-relasi`, dan `mainClass` pada `pom.xml` menjadi `com.timposulabs.relasi.Aplikasi`.

```
src/main
├── java/com/timposulabs/relasi
│   ├── Aplikasi.java
│   ├── DataLatihan.java
│   ├── HibernateUtil.java
│   └── entity/
└── resources/hibernate.cfg.xml
```

```xml title="hibernate.cfg.xml"
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE hibernate-configuration PUBLIC
    "-//Hibernate/Hibernate Configuration DTD 3.0//EN"
    "http://www.hibernate.org/dtd/hibernate-configuration-3.0.dtd">
<hibernate-configuration>
    <session-factory>
        <property name="jakarta.persistence.jdbc.url">jdbc:mysql://localhost:3306/pelatihan_relasi</property>
        <property name="jakarta.persistence.jdbc.user">latihan</property>

        <property name="hibernate.show_sql">true</property>
    </session-factory>
</hibernate-configuration>
```

Password tetap dibaca dari environment variable `DB_PASSWORD`.

## 🧹 Class Pembantu Data

Agar setiap contoh bisa dijalankan berulang dengan hasil yang sama, setiap program **mengosongkan semua tabel** lebih dulu.

```java title="DataLatihan.java"
package com.timposulabs.relasi;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.SessionFactory;

public class DataLatihan {

    private static final List<String> TABEL = List.of(
            "kursus_peserta", "ulasan", "kursus", "peserta",
            "instruktur", "detail_instruktur");

    /** Menghapus SELURUH isi tabel. Hanya untuk database latihan. */
    public static void kosongkan(SessionFactory factory) {
        factory.inTransaction(session -> TABEL.forEach(tabel ->
                session.createNativeMutationQuery("delete from " + tabel).executeUpdate()));
    }

    public static String ringkas(SessionFactory factory, String... namaTabel) {
        List<String> hasil = new ArrayList<>();
        for (String tabel : namaTabel) {
            long jumlah = factory.fromTransaction(session -> session
                    .createNativeQuery("select count(*) from " + tabel, Long.class)
                    .getSingleResult());
            hasil.add(tabel + "=" + jumlah);
        }
        return String.join(", ", hasil);
    }
}
```

:::danger
`kosongkan()` **menghapus semua data** pada database yang terhubung. Jangan pernah mengarahkannya ke database selain database latihan `pelatihan_relasi`.
:::

Nama tabel boleh disambung ke teks SQL di sini **karena berasal dari kode**, bukan dari input pengguna.

:::note
Pada setiap bab, output ditampilkan **tanpa** baris SQL `Hibernate:` dan tanpa log. Baca juga SQL yang muncul di terminal Anda.
:::
