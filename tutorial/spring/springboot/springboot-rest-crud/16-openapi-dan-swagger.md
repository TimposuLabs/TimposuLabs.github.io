---
sidebar_position: 16
title: 'OpenAPI dan Swagger UI'
---

Tanpa dokumentasi, pemakai API harus membaca source code untuk mengetahui endpoint yang tersedia.

| Istilah | Arti |
| --- | --- |
| **OpenAPI** | Standar untuk mendeskripsikan REST API (JSON atau YAML) |
| **Swagger UI** | Halaman web untuk membaca dan mencoba API tersebut |
| **springdoc** | Library yang memeriksa aplikasi Spring lalu membuat keduanya |

Contoh utama materi ini memakai project **dengan REST controller** (setelah materi Spring Data JPA).

## 1️⃣ Dependency

```xml
<dependency>
    <groupId>org.springdoc</groupId>
    <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
    <version>3.2.1</version>
</dependency>
```

Versinya ditulis karena library ini tidak dikelola parent Spring Boot. Periksa versi terbaru dan kecocokannya di [springdoc.org](https://springdoc.org/).

## 2️⃣ Swagger UI

Jalankan aplikasi, lalu buka:

http://localhost:8080/swagger-ui/index.html

`/swagger-ui.html` juga mengarahkan ke alamat tersebut. Semua endpoint tampil tanpa tambahan kode. Untuk mencoba:

1. Buka salah satu endpoint, misalnya `GET /api/produk`.
2. Klik **Try it out**.
3. Klik **Execute**.

Swagger UI juga menampilkan perintah `curl` untuk request tersebut.

:::warning
Tombol **Execute** mengirim request **sungguhan**. `DELETE` benar-benar menghapus data.
:::

## 3️⃣ Dokumen OpenAPI

| Format | Alamat |
| --- | --- |
| JSON | http://localhost:8080/v3/api-docs |
| YAML | http://localhost:8080/v3/api-docs.yaml |

Awal dokumen YAML:

```yaml
openapi: 3.1.0
info:
  title: OpenAPI definition
```

Dokumen ini tidak terikat bahasa, sehingga bisa dipakai alat lain, misalnya untuk membuat kode client, *mocking*, atau *contract testing*.

## 4️⃣ Mengubah Alamat

```properties
springdoc.swagger-ui.path=/dokumentasi.html
springdoc.api-docs.path=/dokumen-api
```

| Alamat | Hasil |
| --- | --- |
| `/dokumentasi.html` | Dialihkan ke Swagger UI |
| `/dokumen-api` | Dokumen JSON |
| `/dokumen-api.yaml` | Dokumen YAML |
| `/v3/api-docs` | `404` |

Hapus kembali kedua baris itu jika ingin memakai alamat bawaan.

## 🧩 Bersama Spring Data REST

Dukungannya bergantung pada versi springdoc. Hasil percobaan dengan Spring Boot 4.0.1:

| Versi springdoc | Hasil |
| --- | --- |
| 3.0.1 | Aplikasi **gagal start** (`ClassNotFoundException`) |
| 3.0.3 | Aplikasi start, tetapi `/v3/api-docs` menghasilkan `500` |
| **3.2.1** | Berhasil. Endpoint `/api-data/produk` tercantum |

Informasi yang menyebut Swagger tidak bisa dipakai dengan Spring Data REST di Spring Boot 4 mungkin merujuk pada versi yang lebih lama.

## 🔒 Keamanan

Matikan dokumentasi jika tidak dibutuhkan, misalnya di produksi:

```properties
springdoc.api-docs.enabled=false
springdoc.swagger-ui.enabled=false
```

Kedua alamat tersebut akan menghasilkan `404`. Menyembunyikan dokumentasi **bukan pengamanan**. Endpoint API tetap harus dilindungi.

## 🎉 Selanjutnya

Anda sudah membangun REST API lengkap: desain, validasi, penanganan error, database, pagination, dan dokumentasi. Lanjutkan dengan mengamankannya di [REST API Security](/spring/springboot/springboot-rest-security), atau mengujinya lewat seri [REST API Testing](/spring/springboot-unit-test/rest-api-testing/pengenalan-rest-testing).
