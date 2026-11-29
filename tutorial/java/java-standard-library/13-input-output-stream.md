---
sidebar_position: 14
title: 'Input dan Output Stream'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membedakan byte stream dan character stream, serta membaca file secara bertahap.
:::

## 📌 Pengertian

Di package `java.io`, **stream** adalah aliran data yang dibaca atau ditulis secara berurutan. Stream ini **berbeda** dari [Java Stream](/java/java-stream) di `java.util.stream`.

| Jenis | Mengolah | Class dasar | Contoh data |
| --- | --- | --- | --- |
| **Byte stream** | Byte | `InputStream`, `OutputStream` | Gambar, PDF, ZIP |
| **Character stream** | Karakter | `Reader`, `Writer` | Teks |

## 🔤 Teks dan Charset

File sebenarnya berisi byte. **Charset** menentukan cara karakter diubah menjadi byte.

```java
import java.nio.charset.StandardCharsets;
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        String teks = "Aé";
        byte[] data = teks.getBytes(StandardCharsets.UTF_8);

        System.out.println(teks.length() + " karakter");
        System.out.println(data.length + " byte");
        System.out.println(Arrays.toString(data));
        System.out.println(new String(data, StandardCharsets.UTF_8));
    }
}
```

📌 Output:

```text
2 karakter
3 byte
[65, -61, -87]
Aé
```

Sebutkan charset secara eksplisit, dan gunakan charset yang sama saat menulis serta membaca.

## 🚿 Buffer

**Buffer** menampung data sementara agar operasi ke sumber data tidak dilakukan untuk setiap bagian kecil. `BufferedReader` dan `BufferedWriter` juga menyediakan operasi per baris.

`Files` dapat langsung membuat reader dan writer yang sudah memiliki buffer.

```java
import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) throws IOException {
        Path file = Files.createTempFile("nilai", ".csv");

        try (BufferedWriter writer = Files.newBufferedWriter(file, StandardCharsets.UTF_8)) {
            writer.write("Budi,80");
            writer.newLine();
            writer.write("Santi,90");
            writer.newLine();
        }

        try (BufferedReader reader = Files.newBufferedReader(file, StandardCharsets.UTF_8)) {
            String baris;
            int total = 0;
            while ((baris = reader.readLine()) != null) {
                String[] bagian = baris.split(",");
                total += Integer.parseInt(bagian[1]);
                System.out.println(bagian[0] + " = " + bagian[1]);
            }
            System.out.println("Total = " + total);
        }
    }
}
```

📌 Output:

```text
Budi = 80
Santi = 90
Total = 170
```

`readLine()` mengembalikan `null` saat sudah mencapai akhir data. Pemisahan dengan `split(",")` hanya cocok untuk CSV sederhana. CSV dengan tanda kutip membutuhkan parser CSV.

## 🧹 Try-with-resources

Resource yang mengimplementasikan `AutoCloseable` dan dideklarasikan di dalam `try (...)` akan **ditutup otomatis**, termasuk saat terjadi exception. Dasarnya ada di materi [Exception Handling](/java/java-oop/exception-handling).

Menutup writer juga mengirim sisa data di buffer ke tujuan.

## 💾 Byte Stream

```java
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) throws IOException {
        Path sumber = Files.createTempFile("sumber", ".bin");
        Path tujuan = Files.createTempFile("tujuan", ".bin");
        Files.write(sumber, new byte[10_000]);

        try (InputStream in = Files.newInputStream(sumber);
             OutputStream out = Files.newOutputStream(tujuan)) {

            byte[] buffer = new byte[4096];
            int jumlah;
            while ((jumlah = in.read(buffer)) != -1) {
                out.write(buffer, 0, jumlah);
                System.out.println("Disalin " + jumlah + " byte");
            }
        }

        System.out.println(Files.mismatch(sumber, tujuan));
    }
}
```

📌 Output:

```text
Disalin 4096 byte
Disalin 4096 byte
Disalin 1808 byte
-1
```

`read` mengembalikan jumlah byte yang benar-benar terbaca, dan `-1` di akhir data. Karena itu, tulis hanya sebanyak `jumlah`. `Files.mismatch` mengembalikan `-1` jika kedua file identik.

:::tip
Jumlah byte setiap pembacaan tidak selalu memenuhi buffer. Untuk sekadar menyalin, gunakan `Files.copy` atau `InputStream.transferTo`.
:::

## 🌊 Membaca Baris sebagai Java Stream

```java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        Path log = Files.createTempFile("app", ".log");
        Files.writeString(log, "INFO mulai\nERROR gagal\nINFO selesai\nERROR timeout\n");

        try (Stream<String> baris = Files.lines(log)) {
            System.out.println(baris.filter(b -> b.startsWith("ERROR")).count());
        }
    }
}
```

📌 Output:

```text
2
```

`Files.lines` membaca secara bertahap, sehingga seluruh isi file tidak perlu dimuat sekaligus.

## ⚠️ Kesalahan Umum

* Memakai `Reader` untuk file biner seperti gambar.
* Menulis `out.write(buffer)` padahal buffer hanya terisi sebagian.
* Tidak menutup stream.
* Menelan `IOException` dengan blok `catch` kosong.

## Latihan

1. Hitung jumlah kata di dalam sebuah file teks.
2. Salin file dengan `InputStream.transferTo`.

## 🎯 Ringkasan

Gunakan `Reader` dan `Writer` untuk teks, `InputStream` dan `OutputStream` untuk byte, tentukan charset, dan tutup resource dengan try-with-resources.
