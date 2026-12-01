---
sidebar_position: 6
title: 'API Versioning lewat Path'
---

## 🧩 Masalah

API katalog mengembalikan daftar buku. Versi baru ingin menambahkan penulis dengan **bentuk response yang berbeda**. Client lama belum tentu bisa segera berubah, jadi **dua versi harus hidup berdampingan**.

Spring Framework 7 menyediakan **API versioning bawaan** lewat atribut `version` pada mapping.

## 🏗️ Project

Buat project dengan Artifact `katalog`, Package name `com.timposulabs.katalog`, Java 21, dan dependency **Spring Web**.

```java title="BukuV1.java"
package com.timposulabs.katalog;

public record BukuV1(String judul) {}
```

```java title="BukuV2.java"
package com.timposulabs.katalog;

public record BukuV2(String judul, String penulis) {}
```

```java title="BukuController.java"
package com.timposulabs.katalog;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/{versi}/buku")
public class BukuController {

    @GetMapping(version = "1")
    public List<BukuV1> daftarV1() {
        return List.of(new BukuV1("Bumi Manusia"));
    }

    @GetMapping(version = "2")
    public List<BukuV2> daftarV2() {
        return List.of(new BukuV2("Bumi Manusia", "Pramoedya Ananta Toer"));
    }
}
```

Base path ditulis sekali di `@RequestMapping`. Setiap method cukup menyatakan versinya.

Tambahkan satu endpoint tanpa versi, untuk percobaan:

```java title="StatusController.java"
package com.timposulabs.katalog;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class StatusController {

    @GetMapping("/status")
    public String status() {
        return "OK";
    }
}
```

## ⚙️ Pilih Lokasi Versi

`application.properties`:

```properties
spring.mvc.apiversion.use.path-segment=1
```

Angka `1` adalah **indeks segmen path yang dihitung dari 0**:

```
/api / v2 / buku
  0     1     2
```

Nama `{versi}` bebas. Yang menentukan adalah posisinya.

:::danger Strategi wajib ditentukan
Jika atribut `version` dipakai tetapi strategi versioning belum diatur, aplikasi **gagal start**:

```text
API version specified, but no ApiVersionStrategy configured
```
:::

## ▶️ Coba

```bash
curl http://localhost:8080/api/v1/buku
curl http://localhost:8080/api/v2/buku
```

| Request | Status | Response |
| --- | --- | --- |
| `/api/v1/buku` | `200` | `[{"judul":"Bumi Manusia"}]` |
| `/api/v2/buku` | `200` | `[{"judul":"Bumi Manusia","penulis":"Pramoedya Ananta Toer"}]` |
| `/api/2/buku` | `200` | Versi 2 |
| `/api/abc2/buku` | `200` | Versi 2 |
| `/api/v2.0/buku` | `200` | Versi 2 |
| `/api/v3/buku` | `400` | Versi tidak didukung |

Parser bawaan **mengabaikan karakter bukan angka di depan** versi, sehingga `v2`, `2`, dan `abc2` dianggap sama. Gunakan satu format yang konsisten di dokumentasi API, misalnya `v1`, `v2`.

## 🚨 Berlaku untuk Semua Endpoint

```bash
curl -i http://localhost:8080/status
```

Hasilnya **`400`**, padahal `StatusController` tidak ada hubungannya dengan versi.

Strategi path diterapkan ke **seluruh request**. Segmen ke-1 pada setiap URL dianggap versi. Pada percobaan, `/status`, `/api/info`, dan `/api/toko/info` semuanya ditolak.

:::warning
Pertimbangkan strategi path hanya jika **semua** endpoint memang memakai versi di posisi yang sama. Untuk menambahkan versioning ke aplikasi yang sudah berjalan, [strategi header dengan versi bawaan](/spring/springboot/springboot-whats-new/strategi-versioning) lebih aman terhadap endpoint lama.
:::
