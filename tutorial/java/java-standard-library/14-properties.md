---
sidebar_position: 15
title: 'Properties'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menyimpan dan membaca konfigurasi sederhana dengan `Properties`.
:::

## 📌 Pengertian

`java.util.Properties` menyimpan pasangan **key** dan **value** berupa teks. Class ini sering dipakai untuk konfigurasi aplikasi, agar nilai seperti nama aplikasi atau batas data tidak ditulis langsung di dalam kode.

Contoh isi file `app.properties`:

```properties
# Konfigurasi aplikasi
app.nama=Perpustakaan
app.batas-pinjam=3
```

## 📝 Membuat dan Membaca Nilai

```java
import java.util.Properties;

public class Main {
    public static void main(String[] args) {
        Properties config = new Properties();
        config.setProperty("app.nama", "Perpustakaan");
        config.setProperty("app.batas-pinjam", "3");

        System.out.println(config.getProperty("app.nama"));
        System.out.println(config.getProperty("app.versi"));
        System.out.println(config.getProperty("app.versi", "1.0"));

        int batas = Integer.parseInt(config.getProperty("app.batas-pinjam"));
        System.out.println(batas + 1);
    }
}
```

📌 Output:

```text
Perpustakaan
null
1.0
4
```

Semua value berupa teks, jadi angka perlu dikonversi dengan [wrapper class](./03-wrapper-class.md).

## 💾 Menyimpan dan Memuat File

```java
import java.io.IOException;
import java.io.Reader;
import java.io.Writer;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Properties;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) throws IOException {
        Path file = Files.createTempFile("app", ".properties");

        Properties simpan = new Properties();
        simpan.setProperty("app.nama", "Perpustakaan");
        simpan.setProperty("app.kota", "Kendari");

        try (Writer writer = Files.newBufferedWriter(file, StandardCharsets.UTF_8)) {
            simpan.store(writer, "Konfigurasi aplikasi");
        }

        Properties muat = new Properties();
        try (Reader reader = Files.newBufferedReader(file, StandardCharsets.UTF_8)) {
            muat.load(reader);
        }

        for (String key : new TreeSet<>(muat.stringPropertyNames())) {
            System.out.println(key + " = " + muat.getProperty(key));
        }
    }
}
```

📌 Output:

```text
app.kota = Kendari
app.nama = Perpustakaan
```

* `store` juga menulis komentar dan waktu penyimpanan ke dalam file.
* Urutan key tidak dijamin, sehingga contoh ini memakai `TreeSet` agar terurut.
* `load` dan `store` dengan `InputStream` atau `OutputStream` memakai **ISO-8859-1**. Gunakan `Reader` atau `Writer` untuk menentukan UTF-8.

## 🧱 Nilai Bawaan

`Properties` dapat dibuat dengan **cadangan**. Cadangan dipakai saat key tidak ditemukan.

```java
import java.util.Properties;

public class Main {
    public static void main(String[] args) {
        Properties bawaan = new Properties();
        bawaan.setProperty("tema", "terang");
        bawaan.setProperty("bahasa", "id");

        Properties pengguna = new Properties(bawaan);
        pengguna.setProperty("tema", "gelap");

        System.out.println(pengguna.getProperty("tema"));
        System.out.println(pengguna.getProperty("bahasa"));
    }
}
```

📌 Output:

```text
gelap
id
```

Nilai cadangan dibaca melalui `getProperty`. Method `get` warisan `Hashtable` tidak memeriksa cadangan.

## 📦 File di Dalam Aplikasi

File konfigurasi yang dikemas bersama aplikasi dibaca dari **classpath**. Pada project [Maven](/java/maven), file semacam ini biasanya diletakkan di `src/main/resources`.

```java
try (InputStream in = Main.class.getResourceAsStream("/app.properties")) {
    if (in == null) {
        throw new IllegalStateException("app.properties tidak ditemukan");
    }
    config.load(new InputStreamReader(in, StandardCharsets.UTF_8));
}
```

## ⚠️ Kesalahan Umum

* Memakai `put` dengan value bukan teks. Gunakan `setProperty`.
* Tidak memberi nilai bawaan atau validasi untuk key yang wajib ada.
* Menyimpan password atau API key di file konfigurasi, lalu ikut di-*commit* ke Git.

## Latihan

1. Buat konfigurasi berisi `server.port`, lalu baca sebagai `int` dengan nilai bawaan `8080`.
2. Simpan preferensi tema ke file dan muat kembali.

## 🎯 Ringkasan

`Properties` cocok untuk konfigurasi key-value sederhana. Gunakan `setProperty`, `getProperty`, serta `Reader` dan `Writer` ber-charset UTF-8.
