---
sidebar_position: 7
title: 'Strategi dan Versi Bawaan'
---

Selain path, versi bisa dikirim lewat **header**, **query parameter**, atau **parameter media type**.

## 🛣️ Siapkan Path Tanpa Versi

Ubah base path di `BukuController`, sedangkan method-nya tetap:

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

    @GetMapping(version = "2")
    public List<BukuV2> daftarV2() {
        return List.of(new BukuV2("Bumi Manusia", "Pramoedya Ananta Toer"));
    }
}
```

Pilih **satu** strategi di `application.properties`, dan hapus property `path-segment` dari bab sebelumnya.

## 📮 Header

```properties
spring.mvc.apiversion.use.header=X-API-Version
```

```bash
curl -H "X-API-Version: 2" http://localhost:8080/api/buku
```

## ❓ Query Parameter

```properties
spring.mvc.apiversion.use.query-parameter=versi
```

```bash
curl "http://localhost:8080/api/buku?versi=2"
```

## 🏷️ Parameter Media Type

```properties
spring.mvc.apiversion.use.media-type-parameter[application/json]=version
```

```bash
curl -H "Accept: application/json;version=2" http://localhost:8080/api/buku
```

## 🚧 Versi Wajib secara Bawaan

Setelah strategi header diaktifkan **tanpa pengaturan lain**:

| Request | Status |
| --- | --- |
| `/api/buku` dengan `X-API-Version: 2` | `200`, versi 2 |
| `/api/buku` dengan `X-API-Version: 9` | `400` |
| `/api/buku` dengan `X-API-Version: abc` | `400` |
| `/api/buku` tanpa header | `400` |
| `/status` tanpa header | `400` |
| `/status` dengan `X-API-Version: 2` | `200` |

Sama seperti strategi path, kewajiban ini juga mengenai **endpoint tanpa versi**.

## 🎚️ Dua Cara Mengizinkan Tanpa Versi

Keduanya membuat `/status` tanpa header menjadi `200`, tetapi **hasil `/api/buku` tanpa header berbeda**:

| Pengaturan | `/api/buku` tanpa header |
| --- | --- |
| `spring.mvc.apiversion.default=1` | **Versi 1** |
| `spring.mvc.apiversion.required=false` | **Versi 2** (yang tertinggi) |

:::danger Hati-hati dengan required=false
Dengan `required=false`, client yang tidak mengirim versi memperoleh versi **tertinggi**. Saat Anda merilis versi baru, perilaku yang diterima client tersebut **ikut berubah**, yaitu hal yang ingin dihindari oleh versioning.

Untuk melindungi client lama, tetapkan **versi bawaan** secara eksplisit.
:::

Konfigurasi yang disarankan untuk aplikasi yang sudah berjalan:

```properties
spring.mvc.apiversion.use.header=X-API-Version
spring.mvc.apiversion.default=1
```

## ⚖️ Memilih Strategi

| Strategi | Kelebihan | Kekurangan |
| --- | --- | --- |
| Path | Terlihat jelas di URL, mudah dicoba di browser | Pada percobaan, memengaruhi seluruh endpoint |
| Header | URL tetap | Tidak terlihat di URL |
| Query | URL dasar tetap, mudah dicoba | Parameter versi bercampur dengan parameter lain |
| Media type | Memanfaatkan header `Accept` | Paling mudah salah tulis |

:::note
Jika response dibedakan berdasarkan header dan ada cache di depan aplikasi, pastikan cache ikut membedakan header tersebut. Pengaturan cache tidak dibahas di sini.
:::
