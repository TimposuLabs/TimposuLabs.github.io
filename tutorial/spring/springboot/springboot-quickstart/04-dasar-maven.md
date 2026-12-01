---
sidebar_position: 4
title: 'Dasar Maven'
---

## 🤔 Apa itu Maven?

[**Maven**](https://maven.apache.org/) adalah alat untuk membangun project Java. Tugas utamanya:

* Mengunduh library beserta dependency turunannya.
* Meng-*compile*, menjalankan test, dan mengemas aplikasi.
* Menyeragamkan struktur project.

Alurnya: Maven membaca `pom.xml`, mencari library di **repository lokal** (`~/.m2/repository`), dan jika belum ada, mengunduhnya dari **repository jarak jauh**, bawaannya Maven Central.

## 📁 Struktur Standar

```
quickstart
├── pom.xml
└── src
    ├── main
    │   ├── java          # kode aplikasi
    │   └── resources     # konfigurasi dan file pendukung
    └── test
        └── java          # kode test
```

Hasil build berada di folder `target`. Folder ini bisa dibuat ulang, sehingga tidak perlu disimpan di Git.

## 🏷️ Koordinat Project

```xml
<groupId>com.timposulabs</groupId>
<artifactId>quickstart</artifactId>
<version>0.0.1-SNAPSHOT</version>
```

| Elemen | Arti |
| --- | --- |
| `groupId` | Pemilik project, biasanya nama domain terbalik |
| `artifactId` | Nama project |
| `version` | Versi. `SNAPSHOT` berarti masih dikembangkan |

Library lain juga dipanggil dengan koordinat:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
```

Versinya tidak ditulis. Alasannya dibahas pada materi [Starter dan Parent](/spring/springboot/springboot-quickstart/starter-dan-parent).

## 🔁 Lifecycle

| Perintah | Hasil |
| --- | --- |
| `./mvnw compile` | Meng-*compile* kode aplikasi |
| `./mvnw test` | Menjalankan test |
| `./mvnw package` | Membuat file JAR di `target` |
| `./mvnw clean` | Menghapus folder `target` |

Fase `compile`, `test`, dan `package` berurutan, sehingga `package` juga menjalankan `compile` dan `test`. `clean` berada di lifecycle terpisah. Perintah bisa digabung, misalnya `./mvnw clean package`.

:::info
`mvnw` adalah Maven Wrapper, yang dibahas pada materi berikutnya. Di Windows, ganti `./mvnw` dengan `.\mvnw.cmd`.
:::
