---
sidebar_position: 2
title: 'Pengenalan Standard Library'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menjelaskan Standard Library, memakai `import`, dan mencari informasi di dokumentasi API.
:::

## 📌 Pengertian

**Java Standard Library** adalah kumpulan class dan interface yang disertakan bersama **JDK**. Kumpulan ini sering juga disebut **Java API**.

Sebenarnya kita sudah sering memakainya: `String`, `System`, `Math`, dan `Scanner` semuanya bagian dari Standard Library.

Keuntungan memakainya:

* **Tidak perlu menulis dari nol.** Sebagai contoh, aturan kalender dan tahun kabisat sudah ditangani.
* **Sudah teruji** oleh banyak pengguna.
* **Dipahami banyak programmer**, sehingga kode lebih mudah dibaca.
* **Tidak perlu dependency tambahan.**

## 🧩 Module dan Package

Sejak Java 9, Standard Library dibagi ke dalam **module**. Setiap module berisi beberapa **package**, dan setiap package berisi class serta interface.

| Module | Contoh package | Kegunaan |
| --- | --- | --- |
| `java.base` | `java.lang`, `java.util`, `java.time`, `java.nio.file` | Fondasi yang paling sering dipakai |
| `java.logging` | `java.util.logging` | Pencatatan log |
| `java.net.http` | `java.net.http` | HTTP Client |
| `java.sql` | `java.sql` | Akses database dengan JDBC |

Beberapa package yang akan sering kita temui:

| Package | Isi |
| --- | --- |
| `java.lang` | `String`, `Math`, `System`, wrapper class |
| `java.util` | Collection, `Objects`, `Random`, `UUID` |
| `java.util.regex` | Regular expression |
| `java.math` | `BigInteger`, `BigDecimal` |
| `java.text` | Format angka dan teks |
| `java.time` | Tanggal dan waktu |
| `java.io`, `java.nio.file` | Input, output, dan file |

## 📦 Menggunakan `import`

Class di package `java.lang` dapat langsung dipakai. Class dari package lain perlu di-`import`, atau ditulis dengan nama lengkapnya. Pembahasan dasarnya ada di [Package dan Import](/java/java-dasar/package-import).

```java
import java.time.Month;
import java.util.UUID;

public class Main {
    public static void main(String[] args) {
        // java.lang: tidak perlu import
        System.out.println(Math.max(10, 25));

        // package lain: perlu import
        System.out.println(Month.AUGUST.getValue());
        System.out.println(UUID.fromString("123e4567-e89b-12d3-a456-426614174000"));

        // tanpa import: tulis nama lengkap
        System.out.println(java.time.DayOfWeek.MONDAY.getValue());
    }
}
```

📌 Output:

```text
25
8
123e4567-e89b-12d3-a456-426614174000
1
```

## 🔍 Module Sebuah Class

Kita dapat menanyakan module dan package tempat sebuah class berada.

```java
import java.net.http.HttpClient;
import java.util.logging.Logger;

public class Main {
    public static void main(String[] args) {
        tampilkan(String.class);
        tampilkan(Logger.class);
        tampilkan(HttpClient.class);
    }

    static void tampilkan(Class<?> tipe) {
        System.out.println(tipe.getSimpleName()
                + " -> module " + tipe.getModule().getName()
                + ", package " + tipe.getPackageName());
    }
}
```

📌 Output:

```text
String -> module java.base, package java.lang
Logger -> module java.logging, package java.util.logging
HttpClient -> module java.net.http, package java.net.http
```

## 📚 Membaca Dokumentasi API

Dokumentasi resmi untuk JDK 21 ada di [Java SE 21 API Specification](https://docs.oracle.com/en/java/javase/21/docs/api/).

Saat membuka halaman sebuah class, perhatikan:

1. **Module dan package**, untuk mengetahui apa yang harus di-`import`.
2. **Deskripsi class**, termasuk apakah class itu *immutable* atau *thread-safe*.
3. **Method Summary**, untuk melihat nama, parameter, dan tipe kembalian.
4. **`Throws`**, yaitu exception yang mungkin muncul.
5. **`Since`**, yaitu versi Java saat fitur ditambahkan.

:::tip
Di IDE, arahkan kursor ke nama class atau method untuk melihat dokumentasinya. Di terminal, `jshell` berguna untuk mencoba sebuah method dengan cepat.
:::

## ⚠️ Kesalahan Umum

* Salah memilih class bernama sama, misalnya `java.util.Date` dan `java.sql.Date`.
* Memakai API lama padahal ada penggantinya. Contohnya, untuk kode baru gunakan `java.time`, bukan `Date` dan `Calendar`.
* Mengikuti contoh dari versi Java berbeda tanpa memeriksa bagian `Since`.

## Latihan

1. Cari method `repeat` di dokumentasi `String`. Sejak versi berapa method itu tersedia?
2. Tampilkan module dan package dari `java.time.LocalDate`.

## 🎯 Ringkasan

Standard Library adalah API bawaan JDK yang tersusun dalam module dan package. Biasakan membuka dokumentasinya sebelum menulis fungsi umum dari nol.
