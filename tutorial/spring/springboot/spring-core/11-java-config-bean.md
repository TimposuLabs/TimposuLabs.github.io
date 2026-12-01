---
sidebar_position: 11
title: 'Java Config Bean'
---

`@Component` hanya bisa dipakai pada class yang **source code-nya bisa kita ubah**. Bagaimana dengan class dari library pihak ketiga, misalnya SDK layanan penyimpanan awan atau klien API?

Jawabannya adalah **`@Bean`**: kita menulis kode Java yang membuat objeknya, lalu Spring mengelola hasilnya sebagai bean.

## 1️⃣ Meniru Library Pihak Ketiga

Buat class berikut di package `com.contoh.pustaka`, di luar package aplikasi. Anggap ini isi sebuah file JAR. Perhatikan **tidak ada anotasi Spring**.

```java
package com.contoh.pustaka;

public class KlienTelegram implements AutoCloseable {

    private final String namaBot;

    public KlienTelegram(String namaBot) {
        this.namaBot = namaBot;
        System.out.println("Membuat KlienTelegram");
    }

    public String kirimTeks(String teks) {
        return namaBot + " -> " + teks;
    }

    @Override
    public void close() {
        System.out.println("Menutup KlienTelegram");
    }
}
```

Class ini hanya simulasi. Tidak ada pesan yang benar-benar dikirim ke Telegram.

## 2️⃣ Implementasi `Notifikasi`

`TelegramNotifikasi.java`, juga **tanpa** `@Component`:

```java
package com.timposulabs.core;

import com.contoh.pustaka.KlienTelegram;

public class TelegramNotifikasi implements Notifikasi {

    private final KlienTelegram klien;

    public TelegramNotifikasi(KlienTelegram klien) {
        this.klien = klien;
    }

    @Override
    public String kirim(String pesan) {
        return klien.kirimTeks(pesan);
    }
}
```

Agar fokus pada materi ini, hapus implementasi `Notifikasi` lain beserta `@Qualifier` di controller. Jika aplikasi dijalankan sekarang, bean `Notifikasi` **tidak ditemukan**.

## 3️⃣ Class Konfigurasi

`config/TelegramConfig.java`:

```java
package com.timposulabs.core.config;

import com.contoh.pustaka.KlienTelegram;
import com.timposulabs.core.Notifikasi;
import com.timposulabs.core.TelegramNotifikasi;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class TelegramConfig {

    @Bean
    KlienTelegram klienTelegram(@Value("${telegram.nama-bot}") String namaBot) {
        return new KlienTelegram(namaBot);
    }

    @Bean
    Notifikasi telegramNotifikasi(KlienTelegram klienTelegram) {
        return new TelegramNotifikasi(klienTelegram);
    }
}
```

`application.properties`:

```properties
telegram.nama-bot=TimposuBot
```

Hasil `GET /kirim`:

```
TimposuBot -> Pesanan diterima
```

* `@Configuration` menandai class sebagai sumber konfigurasi. Class ini ditemukan lewat component scan.
* **Parameter method `@Bean`** diisi oleh container. Begitulah `telegramNotifikasi` mendapatkan `KlienTelegram`.

## 🏷️ Nama Bean

Nama bawaannya adalah **nama method**, yaitu `telegramNotifikasi`. Untuk menggantinya:

```java
@Bean("telegram")
Notifikasi telegramNotifikasi(KlienTelegram klienTelegram) {
    return new TelegramNotifikasi(klienTelegram);
}
```

Lalu dipanggil dengan `@Qualifier("telegram")`.

## 🧹 Pembersihan Otomatis

`KlienTelegram` mengimplementasikan `AutoCloseable`. Saat aplikasi dihentikan secara normal, Spring memanggil `close()`:

```
Menutup KlienTelegram
```

Jika method pembersihan library bernama lain, tentukan dengan `@Bean(destroyMethod = "namaMethod")`. Untuk inisialisasi tersedia `initMethod`.

## 🔁 Memanggil Method `@Bean` Lain

Di dalam class `@Configuration` bawaan, memanggil method `@Bean` secara langsung **tidak membuat singleton baru**:

```java
klienTelegram("a") == klienTelegram("b")   // true
```

Panggilan tersebut dicegat Spring, yang mengembalikan bean yang sudah ada. Argumen yang kita berikan **tidak berpengaruh** jika bean sudah dibuat. Karena itu, gaya **parameter method** seperti pada langkah 3 lebih jelas.

## ⚖️ `@Component` atau `@Bean`?

| | `@Component` | `@Bean` |
| --- | --- | --- |
| Ditulis di | Class | Method di class konfigurasi |
| Cocok untuk | Class milik kita | Class pihak ketiga, atau objek yang cara membuatnya perlu diatur |
| Siapa memanggil constructor | Spring | Kode kita |

## 🎉 Selanjutnya

Anda sudah memahami fondasi Spring: container, injeksi, pemilihan bean, scope, dan lifecycle. Lanjutkan ke [Spring Boot JPA/Hibernate](/spring/springboot/springboot-jpa-hibernate).
