---
sidebar_position: 9
title: 'REST Controller: GET dan POST'
---

## 1️⃣ Class untuk Request Body

Cara singkat adalah menerima `Produk` langsung sebagai `@RequestBody`. Namun entity memuat field yang **tidak boleh diatur client**, misalnya `id`. Karena itu kita membuat class khusus untuk data masuk.

`rest/ProdukRequest.java`:

```java
package com.timposulabs.restcrud.rest;

import com.timposulabs.restcrud.entity.Produk;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

public record ProdukRequest(
        @NotBlank @Size(max = 100) String nama,
        @NotBlank @Size(max = 50) String kategori,
        @NotNull @PositiveOrZero BigDecimal harga,
        @NotNull @PositiveOrZero Integer stok) {

    static ProdukRequest dari(Produk produk) {
        return new ProdukRequest(produk.getNama(), produk.getKategori(),
                produk.getHarga(), produk.getStok());
    }

    Produk keProduk(Integer id) {
        return new Produk(id, nama, kategori, harga, stok);
    }
}
```

## 2️⃣ Controller

`rest/ProdukRestController.java`:

```java
package com.timposulabs.restcrud.rest;

import com.timposulabs.restcrud.entity.Produk;
import com.timposulabs.restcrud.service.ProdukService;
import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/produk")
public class ProdukRestController {

    private final ProdukService produkService;

    public ProdukRestController(ProdukService produkService) {
        this.produkService = produkService;
    }

    @GetMapping
    public List<Produk> semua() {
        return produkService.findAll();
    }

    @GetMapping("/{id}")
    public Produk satu(@PathVariable("id") int id) {
        return cari(id);
    }

    @PostMapping
    public ResponseEntity<Produk> tambah(@Valid @RequestBody ProdukRequest request) {
        Produk tersimpan = produkService.save(request.keProduk(null));
        return ResponseEntity
                .created(URI.create("/api/produk/" + tersimpan.getId()))
                .body(tersimpan);
    }

    private Produk cari(int id) {
        Produk produk = produkService.findById(id);
        if (produk == null) {
            throw new DataTidakDitemukanException("Produk tidak ditemukan: " + id);
        }
        return produk;
    }
}
```

| Anotasi / Method | Fungsi |
| --- | --- |
| `@RequestBody` | Mengubah JSON di body menjadi objek |
| `@Valid` | Menjalankan validasi pada objek tersebut |
| `ResponseEntity.created(...)` | Status `201` beserta header `Location` |

`keProduk(null)` memastikan request `POST` selalu membuat **data baru**.

## 3️⃣ Uji Coba

| Request | Hasil |
| --- | --- |
| `GET /api/produk` | `200`, lima produk |
| `GET /api/produk/1` | `200` |
| `GET /api/produk/999` | `404`, `Produk tidak ditemukan: 999` |
| `POST /api/produk` dengan data valid | `201` |
| `POST` dengan `"nama":""` atau `"harga":-1` | `400` |
| `POST` dengan JSON rusak | `400` |
| `POST` tanpa `Content-Type: application/json` | `415` |

Contoh response `201` untuk produk baru:

```json
{"id":6,"nama":"Penghapus","kategori":"alat-tulis","harga":2000,"stok":300}
```

dengan header:

```
Location: /api/produk/6
```

### Bagaimana jika client mengirim `id`?

```json
{"id":1,"nama":"Penggaris","kategori":"alat-tulis","harga":4000,"stok":80}
```

Produk dengan `id` 1 **tidak berubah**. Dibuat data baru dengan ID dari database, karena `ProdukRequest` tidak memiliki field `id`.

:::note
Pada response `POST`, `harga` tampil `2000`, sedangkan saat dibaca ulang dari database tampil `2000.00`. Response `POST` memuat nilai yang dikirim, belum dalam skala kolom `DECIMAL(12,2)`.
:::
