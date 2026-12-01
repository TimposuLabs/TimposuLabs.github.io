---
sidebar_position: 15
title: 'Spring Data REST'
---

**Spring Data REST** melangkah lebih jauh: dari repository yang ada, endpoint REST dibuat **otomatis**.

:::tip
Salin project Anda sebelum melanjutkan. Materi ini menghapus controller, sedangkan versi dengan controller masih berguna sebagai pembanding.
:::

## 1️⃣ Tambahkan Dependency

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-rest</artifactId>
</dependency>
```

Lalu **hapus** package `rest` dan `service`. Yang tersisa: class utama, `Produk`, dan `ProdukRepository`.

## 2️⃣ Hasilnya

Buka http://localhost:8080/produks. Endpoint ini ada tanpa kita menulis controller.

```json
{
  "_embedded" : {
    "produks" : [ {
      "_links" : {
        "self" : { "href" : "http://localhost:8080/produks/1" },
        "produk" : { "href" : "http://localhost:8080/produks/1" }
      },
      "nama" : "Buku Tulis",
      "kategori" : "alat-tulis",
      "harga" : 5000.00,
      "stok" : 100
    } ]
  },
  "page" : { "number" : 0, "size" : 20, "totalElements" : 5, "totalPages" : 1 }
}
```

Contoh di atas dipersingkat menjadi satu produk.

* Format ini disebut **HAL**. Selain data, response memuat **link**. Gaya ini dikenal sebagai **HATEOAS**.
* Secara bawaan, `id` tidak tampil sebagai field, tetapi terlihat pada link.

## 3️⃣ Nama Path

Nama path dibentuk dari nama entity dan **dijamakkan dengan aturan bahasa Inggris**, sehingga `Produk` menjadi `produks`. Atur sendiri dengan anotasi:

```java
package com.timposulabs.restcrud.dao;

import com.timposulabs.restcrud.entity.Produk;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;

@RepositoryRestResource(path = "produk")
public interface ProdukRepository extends JpaRepository<Produk, Integer> {
}
```

:::note
`path` hanya mengubah alamat. Nama koleksi di dalam JSON tetap `produks`.
:::

## 4️⃣ Konfigurasi

```properties
spring.data.rest.base-path=/api-data
spring.data.rest.default-page-size=3
spring.data.rest.max-page-size=100
```

Alamatnya menjadi `/api-data/produk`, dan `/produks` menghasilkan `404`. Permintaan `?size=500` dibatasi menjadi `100`.

## 5️⃣ Pagination dan Sorting

Nomor halaman dimulai dari **0**.

| Query | Hasil (ukuran halaman 3) |
| --- | --- |
| *(tanpa query)* | Buku Tulis, Pulpen, Tas Sekolah |
| `?page=1` | Botol Minum, Kotak Pensil |
| `?sort=nama` | Botol Minum, Buku Tulis, Kotak Pensil |
| `?sort=harga,desc` | Tas Sekolah, Botol Minum, Kotak Pensil |
| `?sort=kategori,nama,asc&size=100` | Diurutkan menurut kategori, lalu nama |

Nilai `sort` adalah **nama field Java**. Arah bawaannya menaik (`asc`).

## 6️⃣ CRUD

| Request | Hasil uji |
| --- | --- |
| `POST /api-data/produk` | `201` |
| `PUT /api-data/produk/2` dengan data lengkap dan `"id":99` | `200`. ID di path yang dipakai |
| `PATCH /api-data/produk/2` dengan `{"stok":150}` | `200` |
| `PUT /api-data/produk/2` dengan data tidak lengkap | `400` atau `409`, bergantung pada field yang hilang |
| `DELETE /api-data/produk/4` | Berhasil, lalu `404` jika diulang |

Status `DELETE` yang berhasil dipengaruhi header `Accept`: tanpa header tersebut `204`, sedangkan `curl` bawaan (`Accept: */*`) menerima `200` beserta body.

:::note
Pada percobaan dengan Spring Boot 4.0.1, `PUT` ke ID yang belum ada (`/api-data/produk/500`) menghasilkan `409`, bukan membuat data baru.
:::

## 🚨 Peringatan Penting

:::danger
**Validasi tidak berjalan otomatis seperti pada controller kita.** Dalam percobaan:

* `PATCH` dengan `{"harga":-5}` **berhasil tersimpan** ke database.
* `POST` dengan nama kosong, harga `-1`, dan stok `-1` menghasilkan `201`.

Entity kita tidak memiliki aturan validasi, dan `ProdukRequest` tidak lagi dipakai.
:::

:::danger
Dependency ini **membuka operasi tulis dan hapus** untuk repository yang diekspos. Tanpa pengamanan, siapa pun yang bisa mengakses server dapat mengubah data. Pasang keamanan, batasi repository atau method dengan `@RepositoryRestResource(exported = false)` atau `@RestResource(exported = false)`, dan tambahkan validasi sebelum dipakai di luar latihan. Penanganan validasi di Spring Data REST perlu dikonfigurasi sendiri.
:::

## ⚖️ Kapan Dipakai?

| Cocok | Kurang cocok |
| --- | --- |
| Prototipe, atau alat internal sederhana yang diamankan | API dengan aturan bisnis |
| CRUD apa adanya | Perlu bentuk request dan response yang berbeda dari entity |

Spring Data REST juga membuat struktur API sangat bergantung pada bentuk entity.
