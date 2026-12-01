---
sidebar_position: 8
title: 'Versi Baseline dan Penanda Usang'
---

Tidak semua endpoint berubah di setiap versi. Menyalin method hanya untuk menaikkan angka versi jelas merepotkan.

## ➕ Versi Baseline dengan `+`

`version = "2+"` artinya method melayani **versi 2 dan versi di atasnya**, selama tidak ada method lain yang lebih sesuai.

```java title="BukuController.java"
package com.timposulabs.katalog;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/buku")
public class BukuController {

    @GetMapping(version = "1")
    public List<BukuV1> daftarV1() {
        return List.of(new BukuV1("Bumi Manusia"));
    }

    @GetMapping(version = "2+")
    public List<BukuV2> daftarV2() {
        return List.of(new BukuV2("Bumi Manusia", "Pramoedya Ananta Toer"));
    }
}
```

```properties
spring.mvc.apiversion.use.header=X-API-Version
```

## 📋 Versi yang Didukung

Meski sudah memakai `2+`, **versi 3 masih ditolak** (`400`). Secara bawaan, daftar versi yang didukung diambil dari versi yang tertulis di controller, yaitu `1` dan `2`.

Daftarkan versi tambahan:

```properties
spring.mvc.apiversion.supported=1,2,3
```

| `X-API-Version` | Tanpa `supported` | Dengan `supported=1,2,3` |
| --- | --- | --- |
| `1` | Versi 1 | Versi 1 |
| `1.5` | `400` | `400` |
| `2` | Method `2+` | Method `2+` |
| `2.5` | `400` | `400` |
| `3` | **`400`** | **Method `2+`** |

Baseline tidak membuat sembarang angka menjadi sah.

## 🕰️ Menandai Versi Usang

Sebelum menghapus versi lama, beri tahu client lewat header response. Pengaturan ini dilakukan dengan **konfigurasi Java**:

```java title="VersiConfig.java"
package com.timposulabs.katalog;

import java.net.URI;
import java.time.ZoneOffset;
import java.time.ZonedDateTime;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.accept.StandardApiVersionDeprecationHandler;
import org.springframework.web.servlet.config.annotation.ApiVersionConfigurer;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class VersiConfig implements WebMvcConfigurer {

    @Override
    public void configureApiVersioning(ApiVersionConfigurer configurer) {
        StandardApiVersionDeprecationHandler penanda = new StandardApiVersionDeprecationHandler();
        penanda.configureVersion("1")
                .setDeprecationDate(ZonedDateTime.of(2027, 1, 1, 0, 0, 0, 0, ZoneOffset.UTC))
                .setSunsetDate(ZonedDateTime.of(2027, 7, 1, 0, 0, 0, 0, ZoneOffset.UTC))
                .setDeprecationLink(URI.create("https://example.com/migrasi-v2"));

        configurer.useRequestHeader("X-API-Version")
                .setDefaultVersion("1")
                .setDeprecationHandler(penanda);
    }
}
```

Hapus property `spring.mvc.apiversion.*` agar konfigurasi hanya ada di satu tempat.

```bash
curl -i -H "X-API-Version: 1" http://localhost:8080/api/buku
```

Response versi 1 memuat header berikut:

```text
Deprecation: @1798761600
Link: <https://example.com/migrasi-v2>; rel="deprecation"; type="text/html"
Sunset: Thu, 1 Jul 2027 00:00:00 GMT
```

| Header | Isi |
| --- | --- |
| `Deprecation` | Waktu versi dinyatakan usang. Angkanya adalah waktu Unix (di sini 1 Januari 2027 UTC) |
| `Sunset` | Rencana waktu versi dihentikan |
| `Link` | Alamat dokumentasi migrasi |

Response versi 2 tidak memuat header tersebut. Request **tanpa** header versi dilayani sebagai versi 1, sehingga ikut mendapat penanda.

:::warning
Tanggal-tanggal ini hanya **informasi**. Pengaturan di atas tidak mematikan versi 1 secara otomatis. Anda yang harus menghapusnya, setelah memastikan client sudah pindah. Alamat `example.com` adalah contoh.
:::
