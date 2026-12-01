---
sidebar_position: 10
title: 'PUT dan DELETE'
---

Tambahkan dua method ke `ProdukRestController`.

## 1️⃣ PUT

```java
@PutMapping("/{id}")
public Produk ganti(@PathVariable("id") int id,
        @Valid @RequestBody ProdukRequest request) {
    cari(id);
    return produkService.save(request.keProduk(id));
}
```

* ID diambil **dari path**, bukan dari body. Dengan begitu hanya ada satu sumber ID.
* `cari(id)` memastikan data ada. ID yang tidak ada menghasilkan `404`.

## 2️⃣ DELETE

```java
@DeleteMapping("/{id}")
@ResponseStatus(HttpStatus.NO_CONTENT)
public void hapus(@PathVariable("id") int id) {
    cari(id);
    produkService.deleteById(id);
}
```

Import:

```java
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
```

`204 No Content` berarti berhasil dan tidak ada body.

## 3️⃣ Uji Coba

```bash
curl -i -X PUT http://localhost:8080/api/produk/2 \
  -H 'Content-Type: application/json' \
  -d '{"nama":"Pulpen Gel","kategori":"alat-tulis","harga":5000,"stok":200}'

curl -i -X DELETE http://localhost:8080/api/produk/4
```

| Request | Hasil |
| --- | --- |
| `PUT /api/produk/2` dengan data lengkap | `200` |
| `PUT /api/produk/2` hanya `{"harga":7000}` | `400` |
| `PUT /api/produk/999` | `404` |
| `DELETE /api/produk/4` | `204` |
| `DELETE /api/produk/4` sekali lagi | `404` |

## 💡 PUT Mengganti Seluruh Data

`PUT` bermakna **mengganti** resource. Client harus mengirim data lengkap. Karena `ProdukRequest` divalidasi, data yang tidak lengkap **ditolak**.

Tanpa validasi, field yang tidak dikirim bisa menjadi `null` atau nilai bawaan, dan **menimpa data lama**. Untuk mengubah sebagian data, gunakan `PATCH`.
