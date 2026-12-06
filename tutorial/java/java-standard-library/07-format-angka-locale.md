---
sidebar_position: 8
title: 'Format Angka dan Locale'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memformat angka sesuai kebutuhan tampilan dan kebiasaan suatu wilayah.
:::

## 🌏 `Locale`

**`Locale`** mewakili bahasa dan wilayah. Locale memengaruhi tampilan, misalnya pemisah ribuan, pemisah desimal, dan nama bulan.

Pada JDK 21, locale dapat dibuat dengan `Locale.forLanguageTag`. Contohnya `id-ID` untuk bahasa Indonesia di Indonesia.

## 🖨️ `String.format`

Dasar `printf` sudah dibahas pada materi [Menampilkan Output](/java/java-dasar/output). `String.format` memakai pola yang sama, tetapi **mengembalikan** teks.

```java
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        Locale indonesia = Locale.forLanguageTag("id-ID");
        double angka = 1234567.891;

        System.out.println(String.format(Locale.US, "%,.2f", angka));
        System.out.println(String.format(indonesia, "%,.2f", angka));
        System.out.println(String.format("|%-8s|%5d|", "Pena", 25));
        System.out.println(String.format("%05d", 42));
    }
}
```

📌 Output:

```text
1,234,567.89
1.234.567,89
|Pena    |   25|
00042
```

Tanpa argumen `Locale`, format memakai locale bawaan komputer. Akibatnya, hasil program dapat berbeda antar komputer.

## 🔢 `NumberFormat`

`NumberFormat` menyediakan format siap pakai untuk setiap locale.

```java
import java.text.NumberFormat;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        Locale indonesia = Locale.forLanguageTag("id-ID");

        System.out.println(NumberFormat.getNumberInstance(indonesia).format(1234567.891));
        System.out.println(NumberFormat.getCurrencyInstance(indonesia).format(1500000));
        System.out.println(NumberFormat.getCurrencyInstance(Locale.US).format(1500000));
        System.out.println(NumberFormat.getPercentInstance(indonesia).format(0.75));
        System.out.println(NumberFormat.getIntegerInstance(Locale.US).format(1234.5));
    }
}
```

📌 Output:

```text
1.234.567,891
Rp1.500.000,00
$1,500,000.00
75%
1,234
```

:::note
Detail format locale, misalnya simbol dan spasi pada mata uang, dapat berbeda antarversi JDK. Hindari membandingkan hasil format dengan teks tetap di dalam logika program.
:::

## 📥 Membaca Angka Berformat

```java
import java.text.NumberFormat;
import java.text.ParseException;
import java.util.Locale;

public class Main {
    public static void main(String[] args) throws ParseException {
        Locale indonesia = Locale.forLanguageTag("id-ID");
        Number hasil = NumberFormat.getNumberInstance(indonesia).parse("1.250,75");

        System.out.println(hasil.doubleValue());
    }
}
```

📌 Output:

```text
1250.75
```

`parse` dapat berhasil walaupun hanya **awal teks** yang valid. Untuk validasi ketat, periksa seluruh input, misalnya dengan [regex](./05-regular-expression.md) atau `ParsePosition`.

## 🎛️ `DecimalFormat`

`DecimalFormat` memakai pola buatan sendiri.

| Simbol | Arti |
| --- | --- |
| `0` | Digit, selalu ditampilkan |
| `#` | Digit, nol yang tidak perlu disembunyikan |
| `,` | Pengelompokan |
| `.` | Posisi desimal |

```java
import java.text.DecimalFormat;
import java.text.DecimalFormatSymbols;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        var simbol = DecimalFormatSymbols.getInstance(Locale.US);

        System.out.println(new DecimalFormat("#,##0.00", simbol).format(1234567.5));
        System.out.println(new DecimalFormat("000000", simbol).format(42));
        System.out.println(new DecimalFormat("#.##", simbol).format(3.10));
        System.out.println(new DecimalFormat("0.00", simbol).format(3.10));
    }
}
```

📌 Output:

```text
1,234,567.50
000042
3.1
3.10
```

Pembulatan bawaan `DecimalFormat` dan `NumberFormat` adalah `HALF_EVEN`. Pola `,` dan `.` mewakili **posisi**. Karakter yang tampil mengikuti simbol locale.

## ⚠️ Kesalahan Umum

* Memakai locale bawaan untuk file atau data yang dibaca program lain.
* Menyimpan angka sebagai teks berformat, lalu menghitungnya kembali.
* Membagikan satu object `DecimalFormat` ke banyak thread. Class format ini tidak *thread-safe*.
* Mengalikan angka dengan 100 sebelum memakai format persen.

## Latihan

1. Tampilkan `2750000` sebagai mata uang Indonesia.
2. Buat nomor invoice enam digit, misalnya `INV-000007`.

## 🎯 Ringkasan

Format hanya untuk **tampilan**. Tentukan `Locale` secara eksplisit, gunakan `NumberFormat` untuk format standar, dan `DecimalFormat` untuk pola khusus.
