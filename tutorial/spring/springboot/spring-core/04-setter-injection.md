---
sidebar_position: 4
title: 'Setter Injection'
---

Pada **setter injection**, Spring memanggil sebuah method untuk memberikan dependency.

## 1️⃣ Contoh

Ubah `NotifikasiController`:

```java
@RestController
public class NotifikasiController {

    private Notifikasi notifikasi;

    @Autowired
    public void setNotifikasi(Notifikasi notifikasi) {
        this.notifikasi = notifikasi;
    }

    @GetMapping("/kirim")
    public String kirim() {
        return notifikasi.kirim("Pesanan diterima");
    }
}
```

Import: `org.springframework.beans.factory.annotation.Autowired`.

Urutannya: Spring membuat objek controller, lalu memanggil `setNotifikasi(...)`.

## 2️⃣ Nama Method Bebas

Yang membuat method dipanggil adalah `@Autowired`, bukan awalan `set`. Method bernama `siapkan(Notifikasi notifikasi)` juga bekerja. Tetap gunakan awalan `set` agar maksudnya mudah dibaca.

## ⚠️ Lupa `@Autowired`

Pada setter, anotasi ini **wajib**. Jika dihapus, aplikasi tetap bisa start, tetapi request menghasilkan `500`:

```
NullPointerException: Cannot invoke "com.timposulabs.core.Notifikasi.kirim(String)" because "this.notifikasi" is null
```

## 3️⃣ Dependency Opsional

Setter injection cocok jika aplikasi punya **perilaku bawaan** saat dependency tidak tersedia:

```java
private Notifikasi notifikasi = pesan -> "Tidak dikirim: " + pesan;

@Autowired(required = false)
public void setNotifikasi(Notifikasi notifikasi) {
    this.notifikasi = notifikasi;
}
```

| Kondisi | Hasil `GET /kirim` |
| --- | --- |
| Ada bean `Notifikasi` | `Email: Pesanan diterima` |
| `@Component` pada `EmailNotifikasi` dihapus | `Tidak dikirim: Pesanan diterima` |

:::warning
Tanpa `required = false`, bean yang tidak ada tetap membuat aplikasi gagal start.
:::

## ⚖️ Constructor atau Setter?

| | Constructor | Setter |
| --- | --- | --- |
| Cocok untuk | Dependency wajib | Dependency opsional |
| Field bisa `final` | Ya | Tidak |
| Risiko lupa mengisi | Dicegah compiler saat memakai `new` | Bisa terlewat |

Gunakan constructor injection sebagai **pilihan utama**.
