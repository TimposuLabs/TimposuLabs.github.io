---
sidebar_position: 4
title: 'Entity'
---

**Entity** adalah class Java yang dipetakan ke tabel database. Pemetaannya ditulis dengan anotasi dari `jakarta.persistence`.

```java title="entity/Peserta.java"
package com.timposulabs.hibernate.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "peserta")
public class Peserta {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "nama_depan")
    private String namaDepan;

    @Column(name = "nama_belakang")
    private String namaBelakang;

    @Column(name = "email")
    private String email;

    protected Peserta() {
    }

    public Peserta(String namaDepan, String namaBelakang, String email) {
        this.namaDepan = namaDepan;
        this.namaBelakang = namaBelakang;
        this.email = email;
    }

    public Integer getId() {
        return id;
    }

    public String getNamaDepan() {
        return namaDepan;
    }

    public void setNamaDepan(String namaDepan) {
        this.namaDepan = namaDepan;
    }

    public String getNamaBelakang() {
        return namaBelakang;
    }

    public void setNamaBelakang(String namaBelakang) {
        this.namaBelakang = namaBelakang;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    @Override
    public String toString() {
        return "Peserta{id=" + id + ", nama=" + namaDepan + " " + namaBelakang
                + ", email=" + email + "}";
    }
}
```

| Anotasi | Fungsi |
| --- | --- |
| `@Entity` | Menandai class sebagai entity |
| `@Table(name = "peserta")` | Nama tabel |
| `@Id` | Primary key |
| `@GeneratedValue` | Cara nilai primary key dibuat |
| `@Column(name = "...")` | Nama kolom |

## 📌 Hal yang Perlu Diperhatikan

* Entity membutuhkan **constructor tanpa parameter**, boleh `protected`. Hibernate memakainya saat membuat object dari data database.
* Anotasi ditaruh pada **field**, sehingga Hibernate membaca dan mengisi field langsung.
* `id` bertipe `Integer`, bukan `int`, agar "belum punya id" bisa dinyatakan dengan `null`.
* Tidak ada setter untuk `id`, karena nilainya dibuat database.

## 🔗 Daftarkan Entity

Perbarui `HibernateUtil`:

```java title="HibernateUtil.java"
package com.timposulabs.hibernate;

import com.timposulabs.hibernate.entity.Peserta;
import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;

public class HibernateUtil {

    public static SessionFactory buatSessionFactory() {
        return new Configuration()
                .configure()
                .setProperty("jakarta.persistence.jdbc.password", System.getenv("DB_PASSWORD"))
                .addAnnotatedClass(Peserta.class)
                .buildSessionFactory();
    }
}
```

Entity yang tidak didaftarkan tidak dikenal. Pada percobaan, menyimpannya menghasilkan error `Unknown entity type`.
