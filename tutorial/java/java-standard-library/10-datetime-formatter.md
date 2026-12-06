---
sidebar_position: 11
title: 'DateTimeFormatter'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memformat tanggal menjadi teks dan membaca teks menjadi tanggal.
:::

## 📌 Pengertian

`java.time.format.DateTimeFormatter` memiliki dua tugas:

* **format**: object tanggal menjadi teks;
* **parse**: teks menjadi object tanggal.

`DateTimeFormatter` bersifat immutable dan *thread-safe*, sehingga aman disimpan sebagai konstanta.

## 🔤 Simbol Pola

| Simbol | Arti | Contoh |
| --- | --- | --- |
| `uuuu` | Tahun | `2026` |
| `MM` | Bulan, angka | `08` |
| `MMM` | Nama bulan, singkat | `Agu` |
| `MMMM` | Nama bulan, lengkap | `Agustus` |
| `dd` | Tanggal | `17` |
| `EEEE` | Nama hari | `Senin` |
| `HH` | Jam 0 sampai 23 | `14` |
| `mm` | Menit | `05` |
| `ss` | Detik | `09` |

Contoh nama bulan dan hari di tabel memakai locale Indonesia. Huruf besar dan kecil **berbeda arti**: `MM` adalah bulan, sedangkan `mm` adalah menit.

## 🖨️ Memformat

```java
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        LocalDateTime waktu = LocalDateTime.of(2026, 8, 17, 14, 5, 9);
        Locale indonesia = Locale.forLanguageTag("id-ID");

        System.out.println(waktu.format(DateTimeFormatter.ofPattern("dd/MM/uuuu HH:mm:ss")));
        System.out.println(waktu.format(DateTimeFormatter.ofPattern("EEEE, d MMMM uuuu", indonesia)));
        System.out.println(waktu.format(DateTimeFormatter.ofPattern("d MMM uuuu", indonesia)));
        System.out.println(waktu.format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        System.out.println(waktu.format(DateTimeFormatter.ISO_LOCAL_DATE));
    }
}
```

📌 Output:

```text
17/08/2026 14:05:09
Senin, 17 Agustus 2026
17 Agu 2026
2026-08-17T14:05:09
2026-08-17
```

## 📥 Membaca Teks

```java
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class Main {
    public static void main(String[] args) {
        DateTimeFormatter tanggal = DateTimeFormatter.ofPattern("dd-MM-uuuu");
        DateTimeFormatter lengkap = DateTimeFormatter.ofPattern("dd-MM-uuuu HH:mm");

        System.out.println(LocalDate.parse("05-12-2026", tanggal));
        System.out.println(LocalDateTime.parse("05-12-2026 08:30", lengkap));
    }
}
```

📌 Output:

```text
2026-12-05
2026-12-05T08:30
```

## 🛡️ Validasi Ketat

Secara bawaan, formatter dari `ofPattern` memakai `ResolverStyle.SMART`, yang dapat **menyesuaikan** tanggal tertentu. Gunakan `ResolverStyle.STRICT` jika tanggal yang tidak ada harus ditolak.

```java
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.time.format.ResolverStyle;

public class Main {
    public static void main(String[] args) {
        DateTimeFormatter longgar = DateTimeFormatter.ofPattern("dd-MM-uuuu");
        DateTimeFormatter ketat = longgar.withResolverStyle(ResolverStyle.STRICT);

        System.out.println(LocalDate.parse("31-02-2026", longgar));

        try {
            LocalDate.parse("31-02-2026", ketat);
        } catch (DateTimeParseException e) {
            System.out.println("Ditolak: " + e.getParsedString());
        }
    }
}
```

📌 Output:

```text
2026-02-28
Ditolak: 31-02-2026
```

:::warning
Pada mode `STRICT`, gunakan `uuuu` untuk tahun. Simbol `yyyy` berarti *year-of-era*, sehingga tanpa informasi era tanggalnya tidak dapat ditentukan secara ketat.

Hindari juga `YYYY`, yaitu *week-based year*. Nilainya dapat berbeda dari tahun kalender pada hari-hari di sekitar pergantian tahun.
:::

## ⚠️ Kesalahan Umum

* Tertukar antara `MM` dan `mm`.
* Memakai `YYYY` untuk tahun kalender.
* Tidak menangani `DateTimeParseException` pada input pengguna.
* Memformat `LocalDate` dengan pola yang meminta jam.

## Latihan

1. Tampilkan `2026-11-29` dalam bentuk `Minggu, 29 November 2026`.
2. Buat method yang memeriksa apakah sebuah teks adalah tanggal valid berformat `dd/MM/uuuu`.

## 🎯 Ringkasan

Gunakan `ofPattern` untuk format khusus, tentukan `Locale` saat menampilkan nama hari atau bulan, dan pakai `STRICT` untuk validasi tanggal.
