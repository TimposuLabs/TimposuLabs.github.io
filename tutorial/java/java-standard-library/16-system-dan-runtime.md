---
sidebar_position: 17
title: 'System dan Runtime'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membaca informasi lingkungan program dan memakai method penting pada `System` dan `Runtime`.
:::

## 📌 Pengertian

* **`System`**: akses ke input dan output standar, waktu, properti, dan environment.
* **`Runtime`**: akses ke lingkungan JVM tempat program berjalan.

Keduanya ada di `java.lang`, sehingga tidak perlu di-`import`.

## 🖥️ System Property dan Environment Variable

| Aspek | System property | Environment variable |
| --- | --- | --- |
| Asal | JVM, dapat diberi lewat opsi `-D` | Sistem operasi atau proses pemanggil |
| Dibaca dengan | `System.getProperty` | `System.getenv` |
| Dapat diubah saat program berjalan | Ya, dengan `System.setProperty` | Method ini hanya membaca |

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Java : " + System.getProperty("java.version"));
        System.out.println("OS   : " + System.getProperty("os.name"));

        System.setProperty("app.mode", "belajar");
        System.out.println(System.getProperty("app.mode"));
        System.out.println(System.getProperty("app.tidakAda", "nilai bawaan"));

        String level = System.getenv("APP_LEVEL");
        System.out.println(level != null ? level : "APP_LEVEL belum diatur");
    }
}
```

📌 Contoh output (nilainya akan berbeda di komputer Anda):

```text
Java : 21.0.6
OS   : Windows 11
belajar
nilai bawaan
APP_LEVEL belum diatur
```

Opsi `-D` ditulis **sebelum** nama class:

```bash
java -Dapp.mode=produksi Main
```

## ⌨️ Argumen Program

Nilai setelah nama class masuk ke parameter `args`.

```java
public class Main {
    public static void main(String[] args) {
        String nama = args.length > 0 ? args[0] : "Dunia";
        System.out.println("Halo, " + nama);
    }
}
```

📌 Output:

```text
Halo, Dunia
```

Hasil di atas diperoleh tanpa argumen. Perintah `java Main Budi` menampilkan `Halo, Budi`.

## ⏱️ Mengukur Lama Proses

| Method | Kegunaan |
| --- | --- |
| `System.currentTimeMillis()` | Waktu jam sistem dalam milidetik sejak epoch |
| `System.nanoTime()` | Mengukur selisih waktu yang berlalu |

```java
public class Main {
    public static void main(String[] args) {
        long mulai = System.nanoTime();

        long total = 0;
        for (int i = 1; i <= 10_000_000; i++) {
            total += i;
        }

        long durasi = System.nanoTime() - mulai;
        System.out.println(total);
        System.out.println(durasi / 1_000_000 + " ms");
    }
}
```

📌 Contoh output (nilainya akan berbeda di komputer Anda):

```text
50000005000000
8 ms
```

Nilai `nanoTime()` hanya bermakna sebagai **selisih** dalam JVM yang sama. Pengukuran sekali seperti ini hanya perkiraan kasar. Untuk membandingkan performa, gunakan alat *benchmark* seperti JMH.

## 📋 Menyalin Array

```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] sumber = {1, 2, 3, 4, 5};
        int[] tujuan = new int[7];

        System.arraycopy(sumber, 1, tujuan, 2, 3);

        System.out.println(Arrays.toString(tujuan));
    }
}
```

📌 Output:

```text
[0, 0, 2, 3, 4, 0, 0]
```

Artinya: ambil mulai indeks 1 dari `sumber`, letakkan mulai indeks 2 di `tujuan`, sebanyak 3 elemen.

## 🧠 `Runtime`

```java
public class Main {
    public static void main(String[] args) {
        Runtime runtime = Runtime.getRuntime();

        System.out.println("Processor : " + runtime.availableProcessors());
        System.out.println("Max memory: " + runtime.maxMemory() / (1024 * 1024) + " MB");
        System.out.println("Versi     : " + Runtime.version().feature());
    }
}
```

📌 Contoh output (nilainya akan berbeda di komputer Anda):

```text
Processor : 16
Max memory: 3944 MB
Versi     : 21
```

## 🚪 Shutdown Hook

**Shutdown hook** adalah thread yang dijalankan saat JVM mulai berhenti secara normal.

```java
public class Main {
    public static void main(String[] args) {
        Runtime.getRuntime().addShutdownHook(
                new Thread(() -> System.out.println("Membersihkan resource")));

        System.out.println("Program selesai");
    }
}
```

📌 Output:

```text
Program selesai
Membersihkan resource
```

Hook tidak dijamin berjalan jika proses dimatikan paksa atau komputer mati mendadak. Jadi, jangan menggantungkan penyimpanan data penting hanya pada hook.

## ⚠️ Kesalahan Umum

* Memakai `System.exit()` di tengah method biasa. Method ini menghentikan seluruh JVM.
* Mengandalkan `System.gc()`. Method itu hanya meminta JVM menjalankan *garbage collection*.
* Mengukur durasi dengan `currentTimeMillis()`, yang dapat terpengaruh perubahan jam sistem.
* Menampilkan seluruh environment variable ke log. Isinya dapat memuat rahasia.

## Latihan

1. Buat program yang membaca dua angka dari `args`, lalu menjumlahkannya.
2. Tampilkan lokasi folder pengguna dengan properti `user.home`.

## 🎯 Ringkasan

`System` dan `Runtime` memberi akses ke lingkungan program. Gunakan `nanoTime` untuk selisih waktu dan berhati-hati dengan informasi sensitif.
