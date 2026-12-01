---
sidebar_position: 4
title: 'Versi Spring dan Jakarta EE'
---

Banyak tutorial di internet ditulis untuk versi Spring yang berbeda. Mengetahui perbedaannya mencegah error yang membingungkan.

## 📅 Generasi Spring Framework

| Versi | JDK | Spesifikasi enterprise | Package | Dukungan open source |
| --- | --- | --- | --- | --- |
| **7.x** | 17 sampai 25+ | Jakarta EE 11–12 | `jakarta.*` | Generasi saat ini |
| 6.2 | 17 sampai 25 | Jakarta EE 9–10 | `jakarta.*` | Berakhir Juni 2026 |
| 5.3 | 8 sampai 21 | Java EE 7–8 | `javax.*` | Berakhir Agustus 2024 |

Dukungan komersial punya jadwal tersendiri. Periksa [halaman versi resmi](https://github.com/spring-projects/spring-framework/wiki/Spring-Framework-Versions) untuk informasi terbaru.

Untuk project baru, gunakan **generasi 7** dengan versi rilis terbaru yang cocok dengan project Anda.

## 🔀 Dari javax ke jakarta

Mulai **Spring Framework 6**, nama package spesifikasi enterprise berubah dari `javax` menjadi `jakarta`. Contohnya:

| Tutorial lama (Spring 5) | Spring 6 dan 7 |
| --- | --- |
| `javax.persistence.*` | `jakarta.persistence.*` |
| `javax.servlet.*` | `jakarta.servlet.*` |
| `javax.validation.*` | `jakarta.validation.*` |
| `javax.annotation.PostConstruct` | `jakarta.annotation.PostConstruct` |
| `javax.annotation.PreDestroy` | `jakarta.annotation.PreDestroy` |

:::warning
**Tidak semua `javax` berubah.** Package bawaan JDK, seperti `javax.sql` dan `javax.crypto`, tetap `javax`. Jangan mengganti semuanya secara otomatis.
:::

## 🐱 Server

Library pendukung juga harus sesuai generasinya. Untuk aplikasi web:

* Tutorial Spring 5 memakai server yang mendukung `javax`, misalnya **Tomcat 9**.
* Spring 7 berbasis Jakarta EE 11 (Servlet 6.1), sehingga membutuhkan server yang mendukungnya, misalnya **Tomcat 11**.

## 🕵️ Mengenali Tutorial Lama

| Tanda | Kemungkinan |
| --- | --- |
| Import `javax.persistence` atau `javax.servlet` | Spring 5 atau lebih lama |
| JAR diunduh dan disalin manual ke folder `lib` | Tidak memakai Maven atau Gradle |
| Hanya konfigurasi XML | Gaya lama, walau XML masih didukung |

Konsep dasar seperti Inversion of Control dan Dependency Injection tetap berlaku, tetapi **versi library, import, dan cara menyiapkan project** perlu disesuaikan.
