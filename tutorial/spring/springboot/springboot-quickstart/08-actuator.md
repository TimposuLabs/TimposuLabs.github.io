---
sidebar_position: 8
title: 'Actuator'
---

Bagaimana cara mengetahui apakah aplikasi masih sehat? **Spring Boot Actuator** menyediakan *endpoint* siap pakai untuk memantau aplikasi.

## 1️⃣ Tambahkan Dependency

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
```

Jalankan ulang aplikasi, lalu buka http://localhost:8080/actuator/health.

```json
{"groups":["liveness","readiness"],"status":"UP"}
```

## 2️⃣ Hanya `health` yang Terbuka

Secara bawaan, dari seluruh endpoint hanya `health` yang dibuka lewat web. Membuka `/actuator/info` menghasilkan `404`.

Daftar endpoint yang terbuka bisa dilihat di http://localhost:8080/actuator.

## 3️⃣ Membuka `info`

Tambahkan ke `application.properties`:

```properties
management.endpoints.web.exposure.include=health,info
management.info.env.enabled=true
info.app.name=Aplikasi Quickstart
info.app.version=1.0.0
```

Hasil http://localhost:8080/actuator/info:

```json
{"app":{"name":"Aplikasi Quickstart","version":"1.0.0"}}
```

:::note
`management.info.env.enabled=true` diperlukan agar properti berawalan `info.` ditampilkan.
:::

## 4️⃣ Endpoint yang Sering Dipakai

| Endpoint | Isi |
| --- | --- |
| `health` | Status aplikasi |
| `info` | Informasi aplikasi |
| `metrics` | Metrik, misalnya memori dan request |
| `loggers` | Level log, dan bisa diubah saat aplikasi berjalan |
| `mappings` | Daftar path beserta penanganannya |
| `beans` | Daftar bean di Application Context |
| `env` | Properti dan variabel lingkungan |

## 5️⃣ Detail `health`

Untuk melihat rinciannya **saat belajar di komputer sendiri**:

```properties
management.endpoint.health.show-details=always
```

Hasilnya memuat komponen seperti `diskSpace` dan `ping`, termasuk path folder di komputer. Karena itu, jangan membuka detail ini untuk umum. Setelah mencoba, hapus kembali baris tersebut.

## 6️⃣ Membuka Banyak Endpoint

Contoh berikut hanya untuk percobaan:

```properties
management.endpoints.web.exposure.include=*
management.endpoints.web.exposure.exclude=env,beans
```

`exclude` lebih diutamakan daripada `include`. Di file YAML, tanda `*` harus diberi tanda kutip.

:::danger
Endpoint seperti `env`, `beans`, `loggers`, dan `threaddump` bisa membocorkan detail internal, dan `loggers` bisa **mengubah** pengaturan. Buka hanya yang dibutuhkan, lalu amankan seperti pada materi berikutnya.
:::
