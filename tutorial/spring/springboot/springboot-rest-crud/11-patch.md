---
sidebar_position: 11
title: 'PATCH'
---

`PATCH` mengubah **sebagian** data. Misalnya hanya harga:

```json
{"harga":135000}
```

## 1️⃣ Alurnya

1. Ambil data lama. Jika tidak ada, kembalikan `404`.
2. Ubah data lama menjadi `Map`, sebatas field yang **boleh diubah**.
3. Tolak jika kiriman berisi field lain, misalnya `id`.
4. Gabungkan kiriman ke `Map` tersebut.
5. Ubah kembali menjadi `ProdukRequest`, lalu **validasi**.
6. Simpan.

## 2️⃣ Inject `JsonMapper` dan `Validator`

`JsonMapper` adalah class Jackson untuk konversi JSON. Keduanya sudah disediakan sebagai bean oleh Spring Boot. Ubah constructor `ProdukRestController`:

```java
private final ProdukService produkService;
private final JsonMapper jsonMapper;
private final Validator validator;

public ProdukRestController(ProdukService produkService, JsonMapper jsonMapper,
        Validator validator) {
    this.produkService = produkService;
    this.jsonMapper = jsonMapper;
    this.validator = validator;
}
```

## 3️⃣ Method PATCH

```java
@PatchMapping("/{id}")
public Produk ubahSebagian(@PathVariable("id") int id,
        @RequestBody Map<String, Object> patch) {
    Produk lama = cari(id);

    Map<String, Object> gabungan = jsonMapper.convertValue(
            ProdukRequest.dari(lama), new TypeReference<Map<String, Object>>() {
            });
    if (!gabungan.keySet().containsAll(patch.keySet())) {
        throw new PermintaanTidakValidException("Ada field yang tidak boleh diubah");
    }
    gabungan.putAll(patch);

    ProdukRequest hasil;
    try {
        hasil = jsonMapper.convertValue(gabungan, ProdukRequest.class);
    } catch (JacksonException | IllegalArgumentException e) {
        throw new PermintaanTidakValidException("Tipe data tidak sesuai");
    }
    if (!validator.validate(hasil).isEmpty()) {
        throw new PermintaanTidakValidException("Nilai tidak valid");
    }
    return produkService.save(hasil.keProduk(id));
}
```

Import:

```java
import jakarta.validation.Validator;
import java.util.Map;
import org.springframework.web.bind.annotation.PatchMapping;
import tools.jackson.core.JacksonException;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.json.JsonMapper;
```

:::info
Spring Boot 4 memakai **Jackson 3** dengan package `tools.jackson`. Tutorial untuk versi lama memakai `com.fasterxml.jackson.databind.ObjectMapper`.
:::

## 4️⃣ Uji Coba

| Body `PATCH /api/produk/3` | Hasil |
| --- | --- |
| `{"harga":135000}` | `200`, field lain tetap |
| `{"nama":"Tas Ransel","stok":10}` | `200`, dua field berubah |
| `{"id":99}` | `400`, `Ada field yang tidak boleh diubah` |
| `{"warna":"biru"}` | `400`, `Ada field yang tidak boleh diubah` |
| `{"harga":"mahal"}` | `400`, `Tipe data tidak sesuai` |
| `{"harga":-5}` | `400`, `Nilai tidak valid` |
| `{"nama":null}` | `400`, `Nilai tidak valid` |

`PATCH /api/produk/999` menghasilkan `404`.

## 🛡️ Mengapa Tidak Langsung ke Entity?

Cara yang lebih singkat adalah memakai `jsonMapper.updateValue(produk, patch)` pada entity, lalu memeriksa bahwa `id` tidak ikut dikirim. Risikonya, **setiap field entity yang bisa ditulis** dapat diubah client, termasuk field sensitif yang ditambahkan kemudian. Kiriman itu juga belum tervalidasi.

Dengan daftar field yang diizinkan, perilaku aman menjadi **bawaan**.

:::info
Pendekatan ini cocok untuk objek sederhana. Untuk operasi yang lebih rumit, misalnya memanipulasi elemen array, ada standar **JSON Patch** (RFC 6902) dan **JSON Merge Patch** (RFC 7386).
:::
