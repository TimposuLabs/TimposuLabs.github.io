---
sidebar_position: 2
title: 'Migrasi: Versi dan Starter'
---

## 🪜 Langkah Awal

[Panduan migrasi resmi](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide) menyarankan untuk **naik dulu ke Spring Boot 3.5.x terbaru**, baru pindah ke 4.0.

Setelah itu, ganti versi parent di `pom.xml`:

```xml
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>4.0.1</version>
</parent>
```

Gunakan versi patch 4.x terbaru yang tersedia untuk project Anda.

## 🔤 Starter yang Berganti Nama

| Nama lama | Nama baru |
| --- | --- |
| `spring-boot-starter-web` | `spring-boot-starter-webmvc` |
| `spring-boot-starter-aop` | `spring-boot-starter-aspectj` |
| `spring-boot-starter-oauth2-resource-server` | `spring-boot-starter-security-oauth2-resource-server` |
| `spring-boot-starter-oauth2-client` | `spring-boot-starter-security-oauth2-client` |
| `spring-boot-starter-oauth2-authorization-server` | `spring-boot-starter-security-oauth2-authorization-server` |

Nama lama untuk `web` dan ketiga starter OAuth2 **masih tersedia di 4.0.1**, tetapi deskripsi POM-nya menyatakan *deprecated*. Karena masih bisa dipakai, project tetap bisa di-build **tanpa Anda menyadarinya**, jadi periksa `pom.xml` secara manual.

Untuk AOP, daftar dependency 4.0.1 memuat nama baru, `spring-boot-starter-aspectj`. Lihat [setup project Spring AOP](/spring/springboot/springboot-aop/setup-project). Kode aspect yang memakai anotasi AspectJ tidak perlu diubah karena penggantian nama ini.

## 🧪 Starter Test

Panduan migrasi memperkenalkan starter test per teknologi, misalnya:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc-test</artifactId>
    <scope>test</scope>
</dependency>
```

Masing-masing sudah membawa `spring-boot-starter-test`.

## 🛟 Starter "Classic"

Jika project besar sulit dipindahkan sekaligus, tersedia `spring-boot-starter-classic` dan `spring-boot-starter-test-classic` sebagai **bantuan sementara**. Panduan resmi menyarankan untuk akhirnya beralih ke starter per teknologi.

## 🔎 Property yang Berubah

Sebagian nama property juga berubah. Selama migrasi, tambahkan sementara:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-properties-migrator</artifactId>
    <scope>runtime</scope>
</dependency>
```

Menurut panduan resmi, modul ini membantu menemukan property yang berganti nama. **Hapus lagi** setelah migrasi selesai.

:::tip
Lakukan migrasi di branch terpisah, dan jalankan seluruh test sebelum digabung. Test adalah cara terbaik menemukan perubahan perilaku yang tidak menimbulkan error compile, seperti pada [Jackson 3](/spring/springboot/springboot-whats-new/migrasi-jackson-3).
:::
