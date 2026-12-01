---
sidebar_position: 4
title: 'Perubahan Lain yang Perlu Diperiksa'
---

Rangkuman ini diambil dari [panduan migrasi resmi](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide) dan **tidak diuji satu per satu** di seri ini. Hanya poin yang sering relevan untuk aplikasi web, JPA, dan Security yang dicantumkan.

## 🧪 Testing

| Perubahan | Tindakan |
| --- | --- |
| `@MockBean` dan `@SpyBean` dihapus | Gunakan `@MockitoBean` dan `@MockitoSpyBean`. Lihat [@MockitoBean](/spring/springboot-unit-test/mocking-mockito/mockito-bean) |
| `@SpringBootTest` tidak lagi otomatis menyediakan MockMvc | Tambahkan `@AutoConfigureMockMvc` |
| `TestRestTemplate` perlu pengaturan tambahan | Pertimbangkan `RestTestClient` |

`@MockitoBean` tidak sepenuhnya sama dengan `@MockBean`. Misalnya, anotasi baru dipakai pada field test, bukan di class `@Configuration`.

## 🌐 Server dan Web

| Perubahan | Tindakan |
| --- | --- |
| Dukungan **Undertow** dihapus | Gunakan Tomcat atau Jetty |
| Baseline **Servlet 6.1** | Pastikan server atau container tujuan mendukungnya |

## 🗄️ Data dan Konfigurasi

| Perubahan | Tindakan |
| --- | --- |
| Flyway dan Liquibase memakai starter sendiri | `spring-boot-starter-flyway` atau `spring-boot-starter-liquibase` |
| `hibernate-jpamodelgen` diganti | `hibernate-processor` |
| `@EntityScan` pindah package | `org.springframework.boot.persistence.autoconfigure.EntityScan` |
| Live reload DevTools mati secara bawaan | Aktifkan `spring.devtools.livereload.enabled=true` jika dibutuhkan |

## 📈 Probe Kesehatan

Probe *liveness* dan *readiness* aktif secara bawaan pada Actuator. Pengaturannya `management.endpoint.health.probes.enabled`. Jika aplikasi memakai Actuator, periksa endpoint apa saja yang dapat diakses dan oleh siapa.

:::tip
Daftar ini **tidak lengkap**. Baca panduan resmi untuk teknologi lain yang Anda pakai, misalnya Kafka, Spring Batch, MongoDB, atau Spring Session.
:::
