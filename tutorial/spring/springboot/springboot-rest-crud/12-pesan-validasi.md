---
sidebar_position: 12
title: 'Pesan Error Validasi'
---

Saat data tidak valid, API kita saat ini hanya menjawab:

```json
{"status":400,"pesan":"Permintaan tidak dapat diproses","waktu":"..."}
```

Client tidak tahu **field mana** yang salah. Kita tambahkan rincian per field, tanpa membocorkan detail internal.

## 1️⃣ Pesan pada Aturan Validasi

Tanpa atribut `message`, pesan bawaan dipakai, dan bahasanya bergantung pada pengaturan *locale*. Tulis pesan sendiri di `ProdukRequest`. Method `dari` dan `keProduk` **tetap sama**:

```java
public record ProdukRequest(
        @NotBlank(message = "Nama wajib diisi")
        @Size(max = 100, message = "Nama maksimal 100 karakter")
        String nama,

        @NotBlank(message = "Kategori wajib diisi")
        @Size(max = 50, message = "Kategori maksimal 50 karakter")
        String kategori,

        @NotNull(message = "Harga wajib diisi")
        @PositiveOrZero(message = "Harga tidak boleh negatif")
        BigDecimal harga,

        @NotNull(message = "Stok wajib diisi")
        @PositiveOrZero(message = "Stok tidak boleh negatif")
        Integer stok) {

    static ProdukRequest dari(Produk produk) {
        return new ProdukRequest(produk.getNama(), produk.getKategori(),
                produk.getHarga(), produk.getStok());
    }

    Produk keProduk(Integer id) {
        return new Produk(id, nama, kategori, harga, stok);
    }
}
```

## 2️⃣ Format Response

`rest/ValidasiErrorResponse.java`:

```java
package com.timposulabs.restcrud.rest;

import java.time.Instant;
import java.util.List;
import java.util.Map;

public record ValidasiErrorResponse(int status, String pesan, Instant waktu,
        Map<String, List<String>> kesalahan) {
}
```

Nilainya berupa **list**, karena satu field bisa melanggar lebih dari satu aturan.

## 3️⃣ Override di Handler

Ketika `@Valid` gagal pada `@RequestBody`, Spring melempar `MethodArgumentNotValidException`. Class induk `ResponseEntityExceptionHandler` menyediakan method khusus yang bisa kita *override*.

Tambahkan ke `GlobalExceptionHandler`:

```java
@Override
protected ResponseEntity<Object> handleMethodArgumentNotValid(MethodArgumentNotValidException ex,
        HttpHeaders headers, HttpStatusCode status, WebRequest request) {
    Map<String, List<String>> kesalahan = new TreeMap<>();
    for (FieldError error : ex.getBindingResult().getFieldErrors()) {
        kesalahan.computeIfAbsent(error.getField(), field -> new ArrayList<>())
                .add(error.getDefaultMessage());
    }
    ValidasiErrorResponse body = new ValidasiErrorResponse(
            status.value(), "Data tidak valid", Instant.now(), kesalahan);
    return ResponseEntity.status(status).headers(headers).body(body);
}
```

Import:

```java
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
```

:::note
Jangan membuat `@ExceptionHandler(MethodArgumentNotValidException.class)` terpisah. Class induk sudah menangani exception ini, sehingga cukup *override* method di atas.
:::

## 4️⃣ Uji Coba

`POST /api/produk` dengan body `{"nama":"","kategori":"","harga":-1}`:

```json
{
  "status": 400,
  "pesan": "Data tidak valid",
  "waktu": "2026-12-01T04:40:50.830001500Z",
  "kesalahan": {
    "harga": ["Harga tidak boleh negatif"],
    "kategori": ["Kategori wajib diisi"],
    "nama": ["Nama wajib diisi"],
    "stok": ["Stok wajib diisi"]
  }
}
```

| Request | Isi response |
| --- | --- |
| `POST` atau `PUT` dengan nilai tidak valid | `400` dengan rincian `kesalahan` |
| JSON rusak | `400`, pesan umum |
| `PATCH` dengan `{"harga":-5}` | `400`, `Nilai tidak valid` |

JSON rusak tidak punya rincian field, karena belum berhasil diubah menjadi objek. `PATCH` memvalidasi secara manual, sehingga tidak melewati method di atas.

:::tip
Jangan menyertakan nilai yang dikirim client di response error. Nilai tersebut bisa berisi data sensitif, misalnya password.
:::
