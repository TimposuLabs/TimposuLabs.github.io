---
sidebar_position: 10
title: 'Duration, Period, dan Zona Waktu'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menghitung selisih waktu dan bekerja dengan momen di berbagai zona waktu.
:::

## ⏳ `Period` dan `Duration`

| Class | Satuan | Cocok untuk |
| --- | --- | --- |
| `Period` | Tahun, bulan, hari | Selisih tanggal, misalnya umur |
| `Duration` | Detik dan nanodetik | Lama waktu, misalnya durasi proses |

### `Period`

```java
import java.time.LocalDate;
import java.time.Period;
import java.time.temporal.ChronoUnit;

public class Main {
    public static void main(String[] args) {
        LocalDate lahir = LocalDate.of(2000, 3, 15);
        LocalDate acuan = LocalDate.of(2026, 11, 29);

        Period umur = Period.between(lahir, acuan);
        System.out.println(umur);
        System.out.println(umur.getYears() + " tahun, "
                + umur.getMonths() + " bulan, "
                + umur.getDays() + " hari");

        System.out.println(ChronoUnit.DAYS.between(lahir, acuan) + " hari");
    }
}
```

📌 Output:

```text
P26Y8M14D
26 tahun, 8 bulan, 14 hari
9755 hari
```

`getDays()` hanya mengambil **bagian hari** dari sebuah `Period`, bukan total hari. Untuk total hari, gunakan `ChronoUnit.DAYS.between`.

### `Duration`

```java
import java.time.Duration;
import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        LocalTime mulai = LocalTime.of(8, 15);
        LocalTime selesai = LocalTime.of(10, 45);

        Duration lama = Duration.between(mulai, selesai);
        System.out.println(lama);
        System.out.println(lama.toMinutes() + " menit");
        System.out.println(lama.toHours() + " jam " + lama.toMinutesPart() + " menit");
        System.out.println(mulai.plus(Duration.ofMinutes(90)));
    }
}
```

📌 Output:

```text
PT2H30M
150 menit
2 jam 30 menit
09:45
```

## 📍 `Instant`

`Instant` mewakili **satu titik pada garis waktu**, ditampilkan dalam UTC. `Instant` cocok untuk mencatat kapan sebuah kejadian berlangsung.

```java
import java.time.Instant;

public class Main {
    public static void main(String[] args) {
        System.out.println(Instant.EPOCH);
        System.out.println(Instant.ofEpochSecond(1_000_000_000));
        System.out.println(Instant.parse("2026-11-29T03:00:00Z").getEpochSecond());
    }
}
```

📌 Output:

```text
1970-01-01T00:00:00Z
2001-09-09T01:46:40Z
1795921200
```

Akhiran `Z` menandakan UTC.

## 🌐 Zona Waktu

* **`ZoneId`**: identitas zona, misalnya `Asia/Jakarta`.
* **`ZonedDateTime`**: tanggal, jam, dan zona waktu.
* **`OffsetDateTime`**: tanggal, jam, dan selisih tetap terhadap UTC.

```java
import java.time.Instant;
import java.time.ZoneId;
import java.time.ZonedDateTime;

public class Main {
    public static void main(String[] args) {
        Instant momen = Instant.parse("2026-11-29T03:00:00Z");

        String[] zona = {"Asia/Jakarta", "Asia/Makassar", "Asia/Jayapura", "Europe/London"};
        for (String id : zona) {
            ZonedDateTime lokal = momen.atZone(ZoneId.of(id));
            System.out.println(lokal);
        }
    }
}
```

📌 Output:

```text
2026-11-29T10:00+07:00[Asia/Jakarta]
2026-11-29T11:00+08:00[Asia/Makassar]
2026-11-29T12:00+09:00[Asia/Jayapura]
2026-11-29T03:00Z[Europe/London]
```

Keempat baris menunjukkan **momen yang sama** dengan jam lokal berbeda.

## 🔄 Pindah Zona

```java
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;

public class Main {
    public static void main(String[] args) {
        ZonedDateTime rapatJakarta = ZonedDateTime.of(
                LocalDateTime.of(2026, 12, 1, 9, 0),
                ZoneId.of("Asia/Jakarta"));

        ZoneId tokyo = ZoneId.of("Asia/Tokyo");

        System.out.println(rapatJakarta.withZoneSameInstant(tokyo));
        System.out.println(rapatJakarta.withZoneSameLocal(tokyo));
        System.out.println(rapatJakarta.toInstant());
    }
}
```

📌 Output:

```text
2026-12-01T11:00+09:00[Asia/Tokyo]
2026-12-01T09:00+09:00[Asia/Tokyo]
2026-12-01T02:00:00Z
```

| Method | Yang dipertahankan |
| --- | --- |
| `withZoneSameInstant` | Momennya; jam lokal berubah |
| `withZoneSameLocal` | Jam lokalnya jika memungkinkan; momennya dapat berubah |

:::tip
Gunakan **ID wilayah** seperti `Europe/London`, bukan selisih tetap, jika wilayahnya dapat menerapkan perubahan jam musiman. Aturannya mengikuti data zona waktu pada JDK, sehingga JDK perlu diperbarui secara berkala.
:::

## ⚠️ Kesalahan Umum

* Menganggap `getDays()` pada `Period` sebagai total hari.
* Menganggap satu hari kalender selalu 24 jam. Di wilayah dengan perubahan jam musiman, hal ini tidak selalu benar.
* Tertukar antara `withZoneSameInstant` dan `withZoneSameLocal`.

## Latihan

1. Hitung jumlah hari menuju 1 Januari 2027 dari tanggal 29 November 2026.
2. Tampilkan jadwal rapat pukul 14.00 `Asia/Jakarta` dalam zona `Asia/Jayapura`.

## 🎯 Ringkasan

`Period` untuk selisih kalender, `Duration` untuk lama waktu, `Instant` untuk titik waktu, dan `ZonedDateTime` untuk waktu lokal di zona tertentu.
