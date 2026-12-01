---
sidebar_position: 1
title: 'Mengenal Hibernate'
---

## 🧩 Apa itu Hibernate?

**Hibernate** adalah framework untuk **menyimpan object Java ke database** relasional. Tekniknya disebut **ORM** (*Object-Relational Mapping*): class dipetakan ke tabel, dan field ke kolom.

```
Class Peserta          Tabel peserta
─────────────          ─────────────
id             ◀────▶  id
namaDepan      ◀────▶  nama_depan
namaBelakang   ◀────▶  nama_belakang
email          ◀────▶  email
```

## ✅ Manfaatnya

* SQL untuk operasi dasar **dibuatkan** Hibernate.
* Kode JDBC berulang jauh berkurang.
* Baris hasil query diubah otomatis menjadi object.
* Tersedia bahasa query **HQL** yang memakai nama class dan property.

Pengetahuan SQL **tetap dibutuhkan**, terutama untuk memahami query yang dihasilkan dan mengatasi masalah performa.

## 🔌 Hubungan dengan JDBC

```
Aplikasi ──▶ Hibernate ──▶ JDBC ──▶ Driver MySQL ──▶ Database
```

Hibernate **tidak menggantikan JDBC**. Ia lapisan di atasnya, dan tetap membutuhkan **JDBC driver** database.

## 📜 Hibernate dan JPA

**Jakarta Persistence (JPA)** adalah spesifikasi standar. **Hibernate** adalah salah satu implementasinya, dengan beberapa fitur tambahan. Anotasi pemetaan di seri ini memakai standar **`jakarta.persistence`**.

:::warning Tutorial lama
Banyak contoh memakai `javax.persistence` serta method `save()`, `update()`, dan `delete()`. Pada Hibernate 7.4 yang dipakai di sini, ketiga method itu **sudah tidak ada** pada `Session`. Padanannya ada di [ringkasan](/spring/springframework/hibernate-crud/ringkasan).
:::
