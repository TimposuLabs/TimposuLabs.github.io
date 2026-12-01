---
sidebar_position: 3
title: 'Menyiapkan Project'
---

## 🏗️ Buat Project

Buat project di [Spring Initializr](https://start.spring.io/):

| Pilihan | Nilai |
| --- | --- |
| Project | Maven |
| Spring Boot | Versi 4 yang stabil |
| Group | `com.timposulabs` |
| Artifact | `perpustakaan` |
| Package name | `com.timposulabs.perpustakaan` |
| Java | 21 |

Tidak perlu dependency web, karena ini aplikasi console.

## 📦 Dependency AOP

Tambahkan ke `pom.xml`, lalu muat ulang project Maven:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-aspectj</artifactId>
</dependency>
```

:::warning Berbeda di Spring Boot 4
Tutorial untuk Spring Boot 3 memakai `spring-boot-starter-aop`. Di Spring Boot 4 namanya **`spring-boot-starter-aspectj`**. Daftar versi dependency Spring Boot 4.0.1 memuat nama yang baru ini.
:::

Dengan starter ini, Spring Boot **otomatis** mengaktifkan dukungan AOP. Anda tidak perlu menulis `@EnableAspectJAutoProxy`. Anotasi itu masih sering dijumpai di project Spring tanpa Spring Boot.

## ⚙️ Rapikan Output

`src/main/resources/application.properties`:

```properties
spring.main.banner-mode=off
logging.level.root=warn
```

## 📚 Repository

Buat dua class di sub-package `repository`. Isinya sengaja hanya mencetak teks, supaya perhatian kita tertuju pada AOP.

```java title="repository/BukuRepository.java"
package com.timposulabs.perpustakaan.repository;

import org.springframework.stereotype.Repository;

@Repository
public class BukuRepository {

    public void tambah() {
        System.out.println("  [BukuRepository] tambah()");
    }
}
```

```java title="repository/AnggotaRepository.java"
package com.timposulabs.perpustakaan.repository;

import org.springframework.stereotype.Repository;

@Repository
public class AnggotaRepository {

    public void tambah() {
        System.out.println("  [AnggotaRepository] tambah()");
    }
}
```

## ▶️ Class Utama

```java title="PerpustakaanApplication.java"
package com.timposulabs.perpustakaan;

import com.timposulabs.perpustakaan.repository.AnggotaRepository;
import com.timposulabs.perpustakaan.repository.BukuRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class PerpustakaanApplication {

    public static void main(String[] args) {
        SpringApplication.run(PerpustakaanApplication.class, args);
    }

    @Bean
    CommandLineRunner demo(BukuRepository bukuRepository,
            AnggotaRepository anggotaRepository) {
        return args -> {
            bukuRepository.tambah();
            anggotaRepository.tambah();
        };
    }
}
```

Parameter method `@Bean` diisi otomatis oleh Spring, sehingga tidak perlu `@Autowired`.

Jalankan:

```bash
./mvnw spring-boot:run
```

Di Windows PowerShell atau CMD, gunakan `.\mvnw spring-boot:run`. Bagian output aplikasinya:

```text title="Output"
  [BukuRepository] tambah()
  [AnggotaRepository] tambah()
```

Belum ada AOP. Output ini menjadi pembanding untuk bab berikutnya.

:::tip
Pada bab-bab berikutnya, **hanya isi lambda `args -> { ... }`** di method `demo` yang diganti. Tambahkan `import` yang diminta IDE.
:::
