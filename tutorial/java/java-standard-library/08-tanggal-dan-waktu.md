---
sidebar_position: 9
title: 'Tanggal dan Waktu'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membuat, membaca, mengubah, dan membandingkan tanggal serta waktu dengan `java.time`.
:::

## 📌 `java.time`

Sejak **Java 8**, package `java.time` menjadi API utama untuk tanggal dan waktu. Dibanding `Date` dan `Calendar`, object utamanya **immutable** dan namanya lebih jelas.

| Class | Menyimpan | Contoh |
| --- | --- | --- |
| `LocalDate` | Tanggal | `2026-08-17` |
| `LocalTime` | Jam | `10:30` |
| `LocalDateTime` | Tanggal dan jam | `2026-08-17T10:30` |

Kata **Local** berarti object tersebut **tidak menyimpan zona waktu**. Zona waktu dibahas pada materi [berikutnya](./09-duration-period-zona-waktu.md).

## 📅 Membuat Object

```java
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.Month;

public class Main {
    public static void main(String[] args) {
        LocalDate tanggal = LocalDate.of(2026, Month.AUGUST, 17);
        LocalTime jam = LocalTime.of(10, 30);
        LocalDateTime acara = LocalDateTime.of(tanggal, jam);

        System.out.println(tanggal);
        System.out.println(jam);
        System.out.println(acara);
        System.out.println(LocalDate.parse("2026-12-31"));
    }
}
```

📌 Output:

```text
2026-08-17
10:30
2026-08-17T10:30
2026-12-31
```

## 🕒 Waktu Saat Ini

```java
import java.time.LocalDate;
import java.time.LocalDateTime;

public class Main {
    public static void main(String[] args) {
        System.out.println(LocalDate.now());
        System.out.println(LocalDateTime.now());
    }
}
```

📌 Contoh output (nilainya akan berbeda di komputer Anda):

```text
2026-11-29
2026-11-29T16:23:14.043266700
```

`now()` memakai jam dan zona waktu bawaan sistem.

## 🔎 Mengambil Informasi

```java
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate tanggal = LocalDate.of(2026, 8, 17);

        System.out.println(tanggal.getYear());
        System.out.println(tanggal.getMonth());
        System.out.println(tanggal.getMonthValue());
        System.out.println(tanggal.getDayOfWeek());
        System.out.println(tanggal.getDayOfYear());
        System.out.println(tanggal.lengthOfMonth());
        System.out.println(tanggal.isLeapYear());
    }
}
```

📌 Output:

```text
2026
AUGUST
8
MONDAY
229
31
false
```

## ➕ Mengubah Tanggal

Karena immutable, setiap method pengubah mengembalikan **object baru**.

```java
import java.time.LocalDate;
import java.time.temporal.TemporalAdjusters;

public class Main {
    public static void main(String[] args) {
        LocalDate awal = LocalDate.of(2026, 1, 31);

        awal.plusDays(10); // hasilnya diabaikan
        System.out.println(awal);

        System.out.println(awal.plusDays(10));
        System.out.println(awal.plusMonths(1));
        System.out.println(awal.minusWeeks(2));
        System.out.println(awal.withDayOfMonth(1));
        System.out.println(awal.with(TemporalAdjusters.lastDayOfYear()));
    }
}
```

📌 Output:

```text
2026-01-31
2026-02-10
2026-02-28
2026-01-17
2026-01-01
2026-12-31
```

Perhatikan `31 Januari + 1 bulan`. Karena 31 Februari tidak ada, hasilnya disesuaikan ke hari terakhir bulan tersebut.

## ⚖️ Membandingkan

```java
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate hariIni = LocalDate.of(2026, 11, 29);
        LocalDate jatuhTempo = LocalDate.of(2026, 12, 5);

        System.out.println(hariIni.isBefore(jatuhTempo));
        System.out.println(hariIni.isAfter(jatuhTempo));
        System.out.println(hariIni.equals(jatuhTempo));
    }
}
```

📌 Output:

```text
true
false
false
```

Contoh ini memakai tanggal tetap agar hasilnya selalu sama dan mudah diperiksa.

## 🚫 Tanggal Tidak Valid

```java
import java.time.DateTimeException;
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        try {
            LocalDate.of(2026, 2, 29);
        } catch (DateTimeException e) {
            System.out.println(e.getMessage());
        }
    }
}
```

📌 Output:

```text
Invalid date 'February 29' as '2026' is not a leap year
```

## ⚠️ Kesalahan Umum

* Lupa menyimpan hasil `plusDays` dan method pengubah lainnya.
* Memakai `LocalDateTime` untuk menandai satu momen yang sama bagi pengguna di berbagai zona waktu.
* Menulis logika yang bergantung langsung pada `now()`, sehingga sulit diuji. Terima tanggal sebagai parameter, atau gunakan `Clock`.

## Latihan

1. Cari hari apa tanggal lahir Anda.
2. Buat method yang menghitung jatuh tempo, yaitu 14 hari setelah tanggal pinjam.

## 🎯 Ringkasan

Gunakan `LocalDate`, `LocalTime`, dan `LocalDateTime` untuk data tanpa zona waktu. Semuanya immutable, jadi selalu pakai nilai yang dikembalikan.
