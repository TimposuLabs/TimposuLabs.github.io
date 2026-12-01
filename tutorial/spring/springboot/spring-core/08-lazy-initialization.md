---
sidebar_position: 8
title: 'Lazy Initialization'
---

Secara bawaan, bean *singleton* dibuat **saat aplikasi start**, walaupun belum dipakai.

## 1️⃣ Membuktikannya

Tambahkan constructor yang mencetak pesan pada `EmailNotifikasi` dan `SmsNotifikasi`. Buat juga `WhatsappNotifikasi` dengan pola yang sama:

```java
@Component
public class WhatsappNotifikasi implements Notifikasi {

    public WhatsappNotifikasi() {
        System.out.println("Membuat WhatsappNotifikasi");
    }

    @Override
    public String kirim(String pesan) {
        return "WhatsApp: " + pesan;
    }
}
```

Hapus `@Primary`, lalu pada controller pilih email dan cetak pesan juga:

```java
public NotifikasiController(@Qualifier("emailNotifikasi") Notifikasi notifikasi) {
    System.out.println("Membuat NotifikasiController");
    this.notifikasi = notifikasi;
}
```

Saat start, log memuat:

```
Membuat EmailNotifikasi
Membuat NotifikasiController
Membuat SmsNotifikasi
Membuat WhatsappNotifikasi
```

## 2️⃣ `@Lazy`

```java
@Component
@Lazy
public class WhatsappNotifikasi implements Notifikasi {
```

Import: `org.springframework.context.annotation.Lazy`.

Baris `Membuat WhatsappNotifikasi` tidak muncul lagi. Bean *lazy* baru dibuat ketika **dibutuhkan**, misalnya untuk disuntikkan ke bean lain atau diminta langsung dari container.

:::warning
Jika `@Lazy` diletakkan pada `EmailNotifikasi`, bean itu **tetap dibuat saat start**, karena dibutuhkan oleh controller yang tidak lazy.
:::

## 3️⃣ Lazy untuk Semua Bean

Daripada memberi anotasi satu per satu, aktifkan secara global:

```properties
spring.main.lazy-initialization=true
```

Sekarang tidak ada pesan "Membuat" saat start. Setelah `GET /kirim` pertama, barulah muncul:

```
Membuat EmailNotifikasi
Membuat NotifikasiController
```

`EmailNotifikasi` dibuat lebih dulu karena controller membutuhkannya.

## ⚖️ Untung dan Rugi

| Keuntungan | Kerugian |
| --- | --- |
| Start bisa lebih cepat | Request pertama menanggung waktu pembuatan bean |
| Bean yang tidak dipakai tidak dibuat | Error konfigurasi baru muncul belakangan |
| | Kebutuhan memori saat start tidak mencerminkan kebutuhan sebenarnya |

## 💥 Error yang Tersembunyi

Hapus `@Qualifier`, sehingga controller kembali punya tiga kandidat, lalu jalankan dengan lazy global. Aplikasi **berhasil start**, tetapi `GET /kirim` menghasilkan `500` dengan `NoUniqueBeanDefinitionException`.

:::tip
Lazy initialization global tidak aktif secara bawaan. Aktifkan hanya jika Anda sudah **mengukur** waktu start dan manfaatnya terbukti. Hindari optimasi yang terlalu dini.
:::

Sebelum lanjut, hapus `spring.main.lazy-initialization`, `@Lazy`, dan pesan di constructor. Pastikan juga controller kembali memakai `@Qualifier`.
