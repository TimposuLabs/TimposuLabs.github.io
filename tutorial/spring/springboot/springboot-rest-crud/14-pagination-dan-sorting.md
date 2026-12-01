---
sidebar_position: 14
title: 'Pagination, Sorting, dan Filter'
---

`GET /api/produk` mengembalikan **semua** data. Dengan lima produk tidak masalah, tetapi dengan ribuan data, response menjadi besar dan lambat. Solusinya adalah membagi data per **halaman**.

## 1️⃣ Repository

Tambahkan query turunan di `ProdukRepository`:

```java
public interface ProdukRepository extends JpaRepository<Produk, Integer> {

    Page<Produk> findByKategori(String kategori, Pageable pageable);
}
```

Import `org.springframework.data.domain.Page` dan `org.springframework.data.domain.Pageable`.

| Tipe | Isi |
| --- | --- |
| `Pageable` | **Permintaan**: nomor halaman, ukuran, dan urutan |
| `Page<T>` | **Hasil**: data satu halaman beserta jumlah total |

`findAll(Pageable)` sudah tersedia dari `JpaRepository`.

## 2️⃣ Service

Di `ProdukService`, **ganti** `List<Produk> findAll();` dengan:

```java
Page<Produk> cariHalaman(String kategori, Pageable pageable);
```

Di `ProdukServiceImpl`, ganti method `findAll`:

```java
@Override
public Page<Produk> cariHalaman(String kategori, Pageable pageable) {
    if (kategori == null || kategori.isBlank()) {
        return repository.findAll(pageable);
    }
    return repository.findByKategori(kategori, pageable);
}
```

Hapus import `java.util.List` dan `org.springframework.data.domain.Sort` yang tidak lagi dipakai.

## 3️⃣ Format Response

`rest/HalamanResponse.java`:

```java
package com.timposulabs.restcrud.rest;

import java.util.List;
import org.springframework.data.domain.Page;

public record HalamanResponse<T>(List<T> data, int halaman, int ukuran,
        long totalData, int totalHalaman) {

    static <T> HalamanResponse<T> dari(Page<T> page) {
        return new HalamanResponse<>(page.getContent(), page.getNumber(), page.getSize(),
                page.getTotalElements(), page.getTotalPages());
    }
}
```

Kita tidak mengembalikan objek `Page` secara langsung, agar **bentuk JSON ditentukan oleh API kita**, bukan oleh class internal library.

## 4️⃣ Controller

Ganti method `semua`:

```java
@GetMapping
public HalamanResponse<Produk> semua(
        @RequestParam(name = "kategori", required = false) String kategori,
        @PageableDefault(size = 10, sort = "id") Pageable pageable) {
    return HalamanResponse.dari(produkService.cariHalaman(kategori, pageable));
}
```

Import:

```java
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.web.bind.annotation.RequestParam;
```

Import `java.util.List` di controller bisa dihapus. Spring mengisi `Pageable` dari query parameter `page`, `size`, dan `sort`.

:::warning
Bentuk response `GET /api/produk` **berubah** dari array menjadi object. Pada API yang sudah dipakai client lain, perubahan seperti ini bisa merusak aplikasi mereka.
:::

## 5️⃣ Batasi Ukuran Halaman

Tanpa batas tambahan, `?size=500` diterima apa adanya. Tambahkan ke `application.properties`:

```properties
spring.data.web.pageable.max-page-size=100
```

## 6️⃣ Tangani `sort` yang Salah

`?sort=warna`, padahal field `warna` tidak ada, menghasilkan `500`. Kesalahannya ada di request, jadi seharusnya `400`. Tambahkan ke `GlobalExceptionHandler`:

```java
@ExceptionHandler(PropertyReferenceException.class)
public ResponseEntity<ErrorResponse> kolomTidakDikenal(PropertyReferenceException e) {
    return buat(HttpStatus.BAD_REQUEST, "Parameter sort tidak dikenal");
}
```

Import: `org.springframework.data.core.PropertyReferenceException`.

## 7️⃣ Uji Coba

Contoh `GET /api/produk?size=2` (isi `data` dipersingkat):

```json
{"data":[{"id":1,"nama":"Buku Tulis"},{"id":2,"nama":"Pulpen"}],
 "halaman":0,"ukuran":2,"totalData":5,"totalHalaman":3}
```

Dengan lima produk awal:

| Query | Hasil |
| --- | --- |
| *(tanpa query)* | 5 produk, urut `id`, ukuran 10 |
| `?size=2&page=1` | Tas Sekolah, Botol Minum |
| `?size=2&page=9` | `data` kosong, status tetap `200` |
| `?sort=harga,desc&size=3` | Tas Sekolah, Botol Minum, Kotak Pensil |
| `?sort=kategori&sort=nama,desc` | Pulpen, Kotak Pensil, Buku Tulis, Botol Minum, Tas Sekolah |
| `?kategori=alat-tulis&size=2&sort=nama` | Buku Tulis, Kotak Pensil (total 3) |
| `?kategori=tidak-ada` | `data` kosong, `200` |
| `?size=500` | Ukuran menjadi `100` |
| `?page=-1&size=abc` | Nilai bawaan dipakai: halaman `0`, ukuran `10` |
| `?sort=warna` | `400` |

* Nomor halaman dimulai dari **0**.
* Nilai `sort` adalah **nama field entity**.

:::warning
Client bisa mengurutkan berdasarkan **field apa pun** milik entity. Jika entity memuat field sensitif atau tidak berindeks, batasi nilai `sort` yang diizinkan.
:::

:::info
Pembahasan tambahan ada di artikel [Pagination REST API di Spring Boot](/blog/spring-boot-rest-api-pagination).
:::
