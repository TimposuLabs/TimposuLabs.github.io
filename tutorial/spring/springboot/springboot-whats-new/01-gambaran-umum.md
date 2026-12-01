---
sidebar_position: 1
title: 'Gambaran Umum Spring Boot 4'
---

## 🎯 Arah Perubahan

| Arah | Contoh |
| --- | --- |
| Modernisasi ekosistem | Versi baru Spring, Hibernate, Jackson, JUnit, dan Tomcat |
| Produktivitas | API versioning bawaan dan pendaftaran HTTP interface client yang lebih ringkas |
| Modular | Auto-configuration dipecah menjadi banyak modul kecil |
| Keamanan kode | Anotasi null safety JSpecify di API Spring |
| Cloud dan observability | Dukungan probe dan observability yang diperluas |

## 📦 Versi Library

Versi yang dikelola Spring Boot **4.0.1**:

| Library | Versi |
| --- | --- |
| Spring Framework | 7.0.2 |
| Spring Security | 7.0.2 |
| Spring Data | 2025.1.1 |
| Hibernate | 7.2.0 |
| Jackson | 3.0.3 |
| Jakarta Servlet | 6.1.0 |
| Tomcat | 11.0.15 |
| JUnit Jupiter | 6.0.1 |
| JSpecify | 1.0.0 |

Syarat Java minimal adalah **17**. Pilih versi LTS terbaru yang didukung tim Anda. Contoh di situs ini memakai target Java 21.

## 🧩 Modular dan Starter

Di Spring Boot 4, setiap teknologi punya modul dan **starter** sendiri, dengan pasangan starter untuk test:

```
spring-boot-starter-<teknologi>
spring-boot-starter-<teknologi>-test
```

Contohnya `spring-boot-starter-webmvc` dan `spring-boot-starter-webmvc-test`.

Akibat yang perlu diingat: sebuah fitur bisa membutuhkan starter tersendiri. Contohnya, HTTP client `RestClient` punya `spring-boot-starter-restclient`, yang [diperlukan di bab client](/spring/springboot/springboot-whats-new/http-interface-client).

## 🔁 Apakah Pengetahuan Spring Boot 3 Masih Berlaku?

Ya. Dependency injection, `@RestController`, `@Service`, `@Repository`, dan cara membuat REST API tetap sama. Migrasi besar `javax` ke `jakarta` sudah terjadi di Spring Boot 3.

Meski begitu, **jangan menganggap migrasinya otomatis**. Ada perubahan nama starter, Jackson 3, dan penghapusan beberapa fitur. Ketiganya dibahas di tiga bab berikutnya.
