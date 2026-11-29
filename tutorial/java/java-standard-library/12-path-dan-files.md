---
sidebar_position: 13
title: 'Path dan Files'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu mengelola path, file, dan folder menggunakan `Path` dan `Files`.
:::

## 📌 Pengertian

Package `java.nio.file` menyediakan dua bagian penting:

* **`Path`**: alamat file atau folder. Membuat `Path` tidak membuat file.
* **`Files`**: static method untuk melakukan operasi pada path.

## 🧭 Mengenal `Path`

```java
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) {
        Path laporan = Path.of("data", "2026", "laporan.txt");

        System.out.println(laporan.getFileName());
        System.out.println(laporan.getParent().getFileName());
        System.out.println(laporan.getNameCount());
        System.out.println(laporan.isAbsolute());
        System.out.println(Path.of("data/../catatan.txt").normalize());
    }
}
```

📌 Output:

```text
laporan.txt
2026
3
false
catatan.txt
```

Susun path dengan `Path.of(...)` atau `resolve`, bukan menyambung teks dengan `/` atau `\`. Dengan begitu, pemisah path mengikuti sistem operasi.

## ✍️ Menulis dan Membaca

Contoh berikut bekerja di **folder sementara**, sehingga tidak menimpa file Anda.

```java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        Path folder = Files.createTempDirectory("belajar");
        Path file = folder.resolve("catatan.txt");

        Files.writeString(file, "Baris pertama\nBaris kedua\n");

        System.out.println(Files.exists(file));
        System.out.print(Files.readString(file));

        List<String> baris = Files.readAllLines(file);
        System.out.println("Jumlah baris: " + baris.size());
    }
}
```

📌 Output:

```text
true
Baris pertama
Baris kedua
Jumlah baris: 2
```

`writeString`, `readString`, dan `readAllLines` memakai **UTF-8** jika charset tidak disebutkan.

## ➕ Menambah Isi

Secara bawaan, `writeString` **menimpa** isi file yang sudah ada. Gunakan `StandardOpenOption.APPEND` untuk menambahkan di akhir.

```java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;

public class Main {
    public static void main(String[] args) throws IOException {
        Path file = Files.createTempFile("log", ".txt");

        Files.writeString(file, "pertama\n");
        Files.writeString(file, "kedua\n");
        Files.writeString(file, "ketiga\n", StandardOpenOption.APPEND);

        System.out.print(Files.readString(file));
    }
}
```

📌 Output:

```text
kedua
ketiga
```

## 📁 Folder, Salin, Pindah, dan Hapus

```java
import java.io.IOException;
import java.nio.file.FileAlreadyExistsException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;

public class Main {
    public static void main(String[] args) throws IOException {
        Path akar = Files.createTempDirectory("belajar");

        Path arsip = Files.createDirectories(akar.resolve("arsip/2026"));
        Path asli = Files.writeString(akar.resolve("data.txt"), "isi");
        Path salinan = arsip.resolve("data.txt");

        Files.copy(asli, salinan);
        try {
            Files.copy(asli, salinan);
        } catch (FileAlreadyExistsException e) {
            System.out.println("Tujuan sudah ada");
        }
        Files.copy(asli, salinan, StandardCopyOption.REPLACE_EXISTING);

        Path baru = Files.move(asli, akar.resolve("data-lama.txt"));
        System.out.println(Files.exists(asli));
        System.out.println(Files.exists(baru));
        System.out.println(Files.size(salinan) + " byte");

        System.out.println(Files.deleteIfExists(baru));
        System.out.println(Files.deleteIfExists(baru));
    }
}
```

📌 Output:

```text
Tujuan sudah ada
false
true
3 byte
true
false
```

:::danger
`Files.delete` dan `Files.deleteIfExists` menghapus file **secara langsung**, bukan memindahkannya ke Recycle Bin. Periksa path-nya sebelum menjalankan operasi hapus.
:::

## 📜 Melihat Isi Folder

`Files.list` mengembalikan [Stream](/java/java-stream) yang harus ditutup, sehingga gunakan *try-with-resources*.

```java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        Path folder = Files.createTempDirectory("belajar");
        Files.writeString(folder.resolve("b.txt"), "B");
        Files.writeString(folder.resolve("a.txt"), "A");
        Files.createDirectory(folder.resolve("gambar"));

        try (Stream<Path> isi = Files.list(folder)) {
            isi.map(p -> p.getFileName().toString())
               .sorted()
               .forEach(System.out::println);
        }
    }
}
```

📌 Output:

```text
a.txt
b.txt
gambar
```

Urutan hasil `Files.list` tidak dijamin, karena itu contoh ini mengurutkannya. Untuk menelusuri subfolder, gunakan `Files.walk`.

## ⚠️ Kesalahan Umum

* Menganggap path relatif dihitung dari lokasi file `.java`. Path relatif dihitung dari **working directory** program.
* Tidak menutup stream dari `Files.list`, `Files.walk`, atau `Files.lines`.
* Membaca file sangat besar dengan `readString` atau `readAllLines`.
* Memakai nama file dari pengguna tanpa memeriksa bahwa hasil path tetap berada di folder yang diizinkan.

## Latihan

1. Buat file `todo.txt` di folder sementara berisi tiga tugas.
2. Tampilkan hanya file berakhiran `.txt` dari sebuah folder.

## 🎯 Ringkasan

`Path` menyatakan lokasi dan `Files` menjalankan operasinya. Perhatikan opsi menimpa, tutup stream, dan berhati-hati saat menghapus.
