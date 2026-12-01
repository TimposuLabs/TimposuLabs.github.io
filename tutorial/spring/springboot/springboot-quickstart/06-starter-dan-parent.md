---
sidebar_position: 6
title: 'Starter dan Parent'
---

## 📦 Starter

**Starter** adalah dependency yang mengumpulkan library untuk satu kebutuhan. Kita tidak perlu memilih library satu per satu.

| Starter | Kebutuhan |
| --- | --- |
| `spring-boot-starter-webmvc` | Web dan REST API dengan Spring MVC |
| `spring-boot-starter-thymeleaf` | Template HTML |
| `spring-boot-starter-validation` | Validasi data |
| `spring-boot-starter-data-jpa` | Akses database dengan JPA |
| `spring-boot-starter-security` | Autentikasi dan otorisasi |
| `spring-boot-starter-actuator` | Pemantauan aplikasi |
| `spring-boot-starter-webmvc-test` | Testing aplikasi web |

:::info
Banyak tutorial memakai `spring-boot-starter-web`. Pada Spring Boot 4, nama yang dipakai untuk project baru adalah `spring-boot-starter-webmvc`.
:::

## 🔍 Melihat Isi Starter

```bash
./mvnw dependency:tree
```

Potongan hasil pada Spring Boot 4.0.1:

```
+- org.springframework.boot:spring-boot-starter-webmvc:jar:4.0.1:compile
|  +- org.springframework.boot:spring-boot-starter:jar:4.0.1:compile
...
|  +- org.springframework.boot:spring-boot-starter-jackson:jar:4.0.1:compile
...
|  +- org.springframework.boot:spring-boot-starter-tomcat:jar:4.0.1:compile
|  |  +- org.springframework.boot:spring-boot-starter-tomcat-runtime:jar:4.0.1:compile
|  |  |  +- org.apache.tomcat.embed:tomcat-embed-core:jar:11.0.15:compile
```

Di IntelliJ, daftar yang sama ada di panel **Maven → Dependencies**.

## 👨‍👦 Parent

```xml
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>4.0.1</version>
    <relativePath/>
</parent>

<properties>
    <java.version>21</java.version>
</properties>
```

`spring-boot-starter-parent` memberikan:

* **Pengelolaan versi** (*dependency management*) untuk library yang didukung, sehingga `<version>` tidak perlu ditulis.
* Pengaturan bawaan Maven, termasuk versi Java dari `java.version` dan *encoding* UTF-8.

Karena itu, untuk menaikkan versi Spring Boot, titik awalnya adalah **mengubah versi parent**. Setelah itu, jalankan test dan baca catatan rilisnya.

:::warning
Hindari menulis versi sendiri untuk library yang sudah dikelola parent. Versi yang tidak serasi bisa menimbulkan error saat aplikasi berjalan, misalnya `NoSuchMethodError`.
:::

Library di luar daftar yang dikelola tetap memerlukan `<version>`.
