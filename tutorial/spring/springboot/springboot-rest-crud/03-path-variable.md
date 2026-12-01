---
sidebar_position: 3
title: 'Path Variable'
---

Untuk mengambil **satu** data, nilainya bisa disertakan di path, misalnya `/api/pelanggan/1`.

## 1️⃣ `@PathVariable`

Tambahkan ke `PelangganRestController`:

```java
@GetMapping("/pelanggan/{indeks}")
public Pelanggan satu(@PathVariable("indeks") int indeks) {
    return daftar.get(indeks);
}
```

Import: `org.springframework.web.bind.annotation.PathVariable`.

* `{indeks}` adalah **path variable**.
* `@PathVariable("indeks")` mengikat nilainya ke parameter method, dan teksnya dikonversi ke `int`.

Hasil `GET /api/pelanggan/1`:

```json
{"nama":"Ade","kota":"Bandung"}
```

Indeks dimulai dari `0`. Untuk sementara indeks list dipakai sebagai ID. Nanti diganti dengan ID database.

:::note
Nama di `@PathVariable("...")` boleh tidak ditulis jika nama parameter sama dengan nama variabel di path dan kode di-compile dengan opsi `-parameters`. Menuliskannya membuat kode tidak bergantung pada hal itu.
:::

## 💥 Data yang Salah

| Request | Hasil |
| --- | --- |
| `/api/pelanggan/999` | `500 Internal Server Error` |
| `/api/pelanggan/-1` | `500 Internal Server Error` |
| `/api/pelanggan/abc` | `400 Bad Request` |

Response bawaan untuk `999`:

```json
{"timestamp":"...","status":500,"error":"Internal Server Error","path":"/api/pelanggan/999"}
```

Di log, penyebabnya adalah `IndexOutOfBoundsException`.

Status `500` berarti **server yang bermasalah**. Padahal yang terjadi adalah data tidak ada, sehingga status yang tepat adalah `404`. Kita perbaiki di materi berikutnya.
