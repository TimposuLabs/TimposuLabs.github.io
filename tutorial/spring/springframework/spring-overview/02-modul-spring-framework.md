---
sidebar_position: 2
title: 'Modul Spring Framework'
---

Spring Framework terdiri dari banyak **modul**. Anda cukup memakai yang dibutuhkan. Nama artifact-nya berawalan `spring-`.

## 🧱 Core Container

Fondasi seluruh framework: membuat, menyimpan, dan menghubungkan object yang disebut **bean**.

| Modul | Peran |
| --- | --- |
| `spring-core` | Utilitas dasar yang dipakai modul lain |
| `spring-beans` | Definisi dan pembuatan bean |
| `spring-context` | **Spring container** (`ApplicationContext`) dan fitur aplikasi |
| `spring-expression` | **SpEL**, bahasa ekspresi Spring |
| `spring-context-support` | Integrasi tambahan, misalnya caching, email, dan penjadwalan |

## ✂️ AOP

| Modul | Peran |
| --- | --- |
| `spring-aop` | AOP berbasis proxy |
| `spring-aspects` | Integrasi dengan AspectJ |
| `spring-instrument` | Dukungan *instrumentation* pada saat class dimuat |

Konsep AOP dibahas di [Spring AOP](/spring/springboot/springboot-aop) pada seri Spring Boot.

## 🗄️ Akses Data dan Integrasi

| Modul | Peran |
| --- | --- |
| `spring-jdbc` | Mempermudah akses database dengan JDBC |
| `spring-tx` | Pengelolaan transaksi |
| `spring-orm` | Integrasi ORM, misalnya JPA dengan Hibernate |
| `spring-r2dbc` | Akses database relasional secara reaktif |
| `spring-oxm` | Pemetaan object dan XML |
| `spring-jms` | Messaging dengan JMS |
| `spring-messaging` | Dasar pemrograman berbasis pesan |

## 🌐 Web

| Modul | Peran |
| --- | --- |
| `spring-web` | Dasar fitur web dan HTTP client |
| `spring-webmvc` | **Spring MVC**, berbasis Servlet |
| `spring-webflux` | **Spring WebFlux**, model reaktif |
| `spring-websocket` | Komunikasi WebSocket |

## 🧪 Testing

| Modul | Peran |
| --- | --- |
| `spring-test` | Menguji komponen Spring, termasuk object tiruan untuk web |
| `spring-core-test` | Dukungan pengujian untuk bagian inti |

Ada juga `spring-context-indexer` untuk mengindeks komponen saat build.

:::note
Daftar nama modul di atas diambil dari `spring-framework-bom` versi **7.1.0**. Penjelasannya sengaja ringkas.
:::

## 🔗 Modul Saling Bergantung

Anda tidak perlu menambahkan semua modul satu per satu. Saat menambahkan `spring-context`, Maven otomatis membawa modul yang dibutuhkannya. Buktinya ada di [project pertama](/spring/springframework/spring-overview/project-pertama).
