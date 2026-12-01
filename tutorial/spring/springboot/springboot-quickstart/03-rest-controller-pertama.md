---
sidebar_position: 3
title: 'REST Controller Pertama'
---

## 1️⃣ Membuat Controller

Buat `HaloController.java` di package `com.timposulabs.quickstart`:

```java
package com.timposulabs.quickstart;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HaloController {

    @GetMapping("/")
    public String halo() {
        return "Halo dari Spring Boot!";
    }
}
```

| Anotasi | Fungsi |
| --- | --- |
| `@RestController` | Nilai kembalian method menjadi **isi response** |
| `@GetMapping("/")` | Method menangani request `GET` pada path `/` |

Jalankan ulang aplikasi, lalu buka http://localhost:8080 atau gunakan `curl`:

```bash
curl http://localhost:8080/
```

```
Halo dari Spring Boot!
```

:::tip
Di Windows PowerShell 5.1, `curl` adalah alias perintah lain. Gunakan `curl.exe`.
:::

## 2️⃣ Mengirim JSON

Tambahkan method dan `record` berikut di dalam `HaloController`:

```java
@GetMapping("/hari-ini")
public Info hariIni() {
    return new Info("TimposuLabs", LocalDate.now());
}

public record Info(String nama, LocalDate tanggal) {
}
```

Import: `import java.time.LocalDate;`

Hasil `GET /hari-ini` (tanggal mengikuti hari Anda mencobanya):

```json
{"nama":"TimposuLabs","tanggal":"2026-12-01"}
```

Objek Java otomatis diubah menjadi JSON. Pada Spring Boot 4, tugas ini dikerjakan oleh **Jackson 3** yang dibawa starter web.

## ⚖️ `@RestController` dan `@Controller`

| | `@RestController` | `@Controller` |
| --- | --- | --- |
| Nilai kembalian `String` | Dikirim sebagai teks | Dianggap **nama view** (tanpa `@ResponseBody`) |
| Dipakai untuk | REST API | Halaman HTML, misalnya dengan Thymeleaf |

`@Controller` dibahas pada seri [Spring Boot MVC](/spring/springboot/springboot-mvc).
