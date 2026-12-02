---
sidebar_position: 3
title: 'Mencari Dependency'
---

**Tugas**: mencari koordinat Maven untuk **Hibernate Core**. Ada dua cara.

## 1️⃣ Cara Pertama: Halaman Proyek

1. Buka situs proyeknya, di sini `hibernate.org`.
2. Pilih **Hibernate ORM**, lalu halaman **Downloads**.
3. Abaikan tombol unduh. Tombol itu mengunduh JAR secara langsung, padahal kita memakai Maven.
4. Cari bagian **Maven**. Di sana ada potongan dependency lengkap dengan `groupId`, `artifactId`, dan `version` yang tinggal disalin ke `pom.xml`.

Cara ini cukup untuk satu atau dua proyek. Untuk banyak proyek, Anda harus mengunjungi situsnya satu per satu.

## 2️⃣ Cara Kedua: Mencari di Maven Central

Telusuri Maven Central, di satu tempat untuk semua proyek: [central.sonatype.com](https://central.sonatype.com/).

1. Ketik `hibernate-core` pada kotak pencarian.
2. Pilih hasil yang sesuai, misalnya `org.hibernate.orm:hibernate-core`.
3. Buka daftar **semua versi**. Halaman ini berguna jika Anda butuh versi lama, dan menunjukkan kapan sebuah versi dirilis.
4. Pilih versi, lalu salin potongan **Apache Maven**-nya:

```xml
<dependency>
    <groupId>org.hibernate.orm</groupId>
    <artifactId>hibernate-core</artifactId>
    <version>7.4.17.Final</version>
</dependency>
```

Isinya sama dengan yang ada di situs Hibernate, hanya dicari lewat satu pintu.

:::note groupId Hibernate berubah
Kursus ini memakai Hibernate 5.2 dengan `groupId` `org.hibernate`. Mulai Hibernate 6, `groupId`-nya `org.hibernate.orm`. Jika dependency Anda tidak ditemukan, periksa kembali koordinatnya di halaman resmi.
:::

## ✅ Memilih Versi

* Pilih versi **rilis stabil**. Hindari versi `alpha`, `beta`, `M` (*milestone*), dan `RC`, kecuali Anda memang ingin mencobanya.
* Samakan dengan versi yang dipakai proyek Anda yang lain, misalnya keluarga Spring yang sama.
* Catat versinya di `pom.xml`, dan jangan mengubahnya tanpa menguji.

## 🔎 Situs Lain

Beberapa situs mengindeks repository selain Central dan menampilkan koordinatnya, misalnya **mvnrepository.com**. Pada halaman artefak, situs seperti ini juga menyebut **di repository mana** artefak itu berada. Informasi itu penting pada [bab repository tambahan](/spring/springframework/maven/repository-tambahan-dan-privat).

## 🧪 Memeriksa Hasilnya

Setelah menambahkan dependency, lihat pohonnya:

```bash
mvn dependency:tree
```

Perintah itu menampilkan dependency yang Anda tulis, dan dependency transitif yang ikut terunduh karenanya.
