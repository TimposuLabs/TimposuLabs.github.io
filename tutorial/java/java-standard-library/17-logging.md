---
sidebar_position: 18
title: 'Logging'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu mencatat kejadian program dengan `java.util.logging`.
:::

## 📌 Mengapa Tidak Cukup `println`?

Dibanding `System.out.println`, logging menyediakan:

* **level**, untuk membedakan informasi, peringatan, dan kegagalan;
* **filter**, untuk mengatur pesan yang ditampilkan tanpa menghapus kode;
* **handler**, untuk menentukan tujuan, misalnya console atau file;
* informasi tambahan seperti waktu dan asal pesan.

JDK menyediakan `java.util.logging`. Banyak project memakai library seperti SLF4J dan Logback, tetapi konsep dasarnya serupa.

## 📶 Level

Urutan dari yang paling tinggi:

| Level | Kegunaan |
| --- | --- |
| `SEVERE` | Kegagalan serius |
| `WARNING` | Hal yang perlu diperhatikan |
| `INFO` | Informasi penting jalannya program |
| `CONFIG` | Informasi konfigurasi |
| `FINE`, `FINER`, `FINEST` | Detail untuk debugging |

## ✍️ Logger Pertama

```java
import java.util.logging.Logger;

public class Main {
    private static final Logger LOG = Logger.getLogger(Main.class.getName());

    public static void main(String[] args) {
        LOG.info("Aplikasi dimulai");
        LOG.warning("Stok hampir habis");
        LOG.fine("Detail ini tidak tampil dengan konfigurasi bawaan");
    }
}
```

📌 Contoh output (nilainya akan berbeda di komputer Anda):

```text
Nov 29, 2026 4:24:07 PM Main main
INFO: Aplikasi dimulai
Nov 29, 2026 4:24:07 PM Main main
WARNING: Stok hampir habis
```

Dengan konfigurasi bawaan:

* pesan dikirim ke **standard error**;
* hanya level `INFO` ke atas yang tampil;
* teks level dan format tanggal mengikuti pengaturan bahasa komputer.

## 🎛️ Mengatur Level dan Format

Pesan harus lolos dari **logger** dan **handler**. Karena itu, keduanya perlu diatur untuk menampilkan `FINE`.

```java
import java.util.logging.Formatter;
import java.util.logging.Level;
import java.util.logging.LogRecord;
import java.util.logging.Logger;
import java.util.logging.StreamHandler;

public class Main {
    private static final Logger LOG = Logger.getLogger(Main.class.getName());

    public static void main(String[] args) {
        Formatter ringkas = new Formatter() {
            @Override
            public String format(LogRecord record) {
                return "[" + record.getLevel().getName() + "] "
                        + formatMessage(record) + System.lineSeparator();
            }
        };

        StreamHandler handler = new StreamHandler(System.out, ringkas);
        handler.setLevel(Level.ALL);

        LOG.setUseParentHandlers(false);
        LOG.addHandler(handler);
        LOG.setLevel(Level.FINE);

        LOG.severe("Gagal terhubung");
        LOG.info("Memproses data");
        LOG.fine("Jumlah baris: 25");
        LOG.finest("Tidak tampil karena di bawah FINE");

        handler.flush();
    }
}
```

📌 Output:

```text
[SEVERE] Gagal terhubung
[INFO] Memproses data
[FINE] Jumlah baris: 25
```

`setUseParentHandlers(false)` mencegah pesan juga dikirim ke handler induk, sehingga tidak tampil dua kali.

## 🧩 Pesan Berparameter dan Exception

```java
import java.util.function.Supplier;
import java.util.logging.Level;
import java.util.logging.Logger;

public class Main {
    private static final Logger LOG = Logger.getLogger(Main.class.getName());

    public static void main(String[] args) {
        LOG.log(Level.INFO, "Pengguna {0} meminjam {1} buku", new Object[] {"Budi", 2});

        Supplier<String> mahal = () -> "Ringkasan: " + buatRingkasan();
        LOG.fine(mahal); // supplier tidak dijalankan karena FINE tidak aktif

        try {
            Integer.parseInt("abc");
        } catch (NumberFormatException e) {
            LOG.log(Level.SEVERE, "Input bukan angka", e);
        }
    }

    static String buatRingkasan() {
        throw new IllegalStateException("tidak seharusnya dipanggil");
    }
}
```

📌 Contoh output (nilainya akan berbeda di komputer Anda):

```text
Nov 29, 2026 4:24:10 PM Main main
INFO: Pengguna Budi meminjam 2 buku
Nov 29, 2026 4:24:10 PM Main main
SEVERE: Input bukan angka
java.lang.NumberFormatException: For input string: "abc"
	at java.base/java.lang.NumberFormatException.forInputString(NumberFormatException.java:67)
	at java.base/java.lang.Integer.parseInt(Integer.java:662)
	at java.base/java.lang.Integer.parseInt(Integer.java:778)
	at Main.main(Main.java:15)
```

* Menyertakan object exception akan mencatat **stack trace**-nya.
* Versi `Supplier` menunda pembuatan pesan sampai logger memastikan level tersebut aktif.

## 📁 Menulis ke File

```java
FileHandler fileHandler = new FileHandler("aplikasi.log", true); // true = append
fileHandler.setFormatter(new SimpleFormatter());
LOG.addHandler(fileHandler);
```

Panggil `fileHandler.close()` saat handler tidak lagi dipakai. Tanpa `setFormatter`, `FileHandler` bawaan menulis dalam format XML.

## ⚠️ Kesalahan Umum

* Mencatat password, token, atau data pribadi yang tidak diperlukan.
* Hanya mencatat `e.getMessage()`, sehingga stack trace hilang.
* Menambahkan handler baru setiap kali method dipanggil, sehingga pesan tampil berulang.
* Mencatat semua kejadian sebagai `SEVERE`.

## Latihan

1. Buat logger yang menulis `WARNING` ke atas ke sebuah file.
2. Ganti `println` pada salah satu program latihan Anda dengan level log yang sesuai.

## 🎯 Ringkasan

Gunakan logger dengan level yang tepat, sertakan exception saat mencatat kegagalan, dan jangan menaruh data rahasia di log.
