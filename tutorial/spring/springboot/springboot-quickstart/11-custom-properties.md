---
sidebar_position: 11
title: 'Custom Properties'
---

Nilai yang bisa berubah, seperti nama toko atau batas pesanan, sebaiknya tidak ditulis langsung di kode.

## 1️⃣ Menambahkan Properti

```properties
toko.nama=TimposuMart
toko.maksimal-pesanan=10
toko.kategori=Buku,Alat Tulis
```

Gunakan awalan sendiri, misalnya `toko.`, agar tidak bentrok dengan properti bawaan.

## 2️⃣ Membaca dengan `@Value`

```java
package com.timposulabs.quickstart;

import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TokoController {

    private final String nama;
    private final String kota;
    private final int maksimalPesanan;
    private final List<String> kategori;

    public TokoController(@Value("${toko.nama}") String nama,
                          @Value("${toko.kota:Makassar}") String kota,
                          @Value("${toko.maksimal-pesanan}") int maksimalPesanan,
                          @Value("${toko.kategori}") List<String> kategori) {
        this.nama = nama;
        this.kota = kota;
        this.maksimalPesanan = maksimalPesanan;
        this.kategori = kategori;
    }

    @GetMapping("/toko")
    public Toko toko() {
        return new Toko(nama, kota, maksimalPesanan, kategori);
    }

    public record Toko(String nama, String kota, int maksimalPesanan, List<String> kategori) {
    }
}
```

Hasil `GET /toko`:

```json
{"nama":"TimposuMart","kota":"Makassar","maksimalPesanan":10,"kategori":["Buku","Alat Tulis"]}
```

* Teks otomatis dikonversi ke `int` dan `List`.
* `${toko.kota:Makassar}` memakai `Makassar` jika `toko.kota` tidak diisi.

## ⚠️ Properti yang Tidak Ada

Jika `toko.nama` dihapus, aplikasi gagal start:

```
Could not resolve placeholder 'toko.nama' in value "${toko.nama}"
```

Kegagalan saat start lebih mudah diketahui daripada aplikasi yang berjalan dengan nilai yang salah.

## 3️⃣ Mengganti Nilai dari Luar

Argumen:

```bash
java -jar target/quickstart-0.0.1-SNAPSHOT.jar --toko.nama=CabangBaru
```

*Environment variable* (macOS / Linux):

```bash
TOKO_NAMA=CabangBaru java -jar target/quickstart-0.0.1-SNAPSHOT.jar
```

Aturan penamaan variabel yang disarankan: titik diganti garis bawah, tanda `-` **dihapus**, lalu semua huruf dibuat kapital. Jadi `toko.maksimal-pesanan` menjadi `TOKO_MAKSIMALPESANAN`.

Untuk tiga sumber berikut, urutan prioritas dari yang **tertinggi**:

1. Argumen command line.
2. *Environment variable*.
3. `application.properties`.

## 4️⃣ Alternatif: `@ConfigurationProperties`

Jika properti dengan awalan yang sama sudah banyak, kumpulkan dalam satu objek:

```java
package com.timposulabs.quickstart;

import java.util.List;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.context.properties.bind.DefaultValue;

@ConfigurationProperties(prefix = "toko")
public record TokoProperties(String nama,
                             @DefaultValue("Makassar") String kota,
                             int maksimalPesanan,
                             List<String> kategori) {
}
```

Aktifkan pemindaiannya pada class utama:

```java
@SpringBootApplication
@ConfigurationPropertiesScan
public class QuickstartApplication {
    // method main tetap sama
}
```

Import: `org.springframework.boot.context.properties.ConfigurationPropertiesScan`.

Setelah itu, `TokoProperties` bisa di-*inject* lewat constructor seperti bean lainnya.

| | `@Value` | `@ConfigurationProperties` |
| --- | --- | --- |
| Cocok untuk | Satu atau dua nilai | Sekelompok nilai yang berkaitan |
| Penulisan nama properti | Di setiap tempat pemakaian | Cukup awalannya |

:::warning
Berbeda dengan `@Value` tanpa nilai bawaan, properti yang tidak diisi di sini **tidak otomatis menggagalkan start**. Field objek bisa bernilai `null`, dan `int` bernilai `0`. Gunakan `@DefaultValue` atau tambahkan validasi.
:::
