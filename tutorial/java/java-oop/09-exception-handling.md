---
sidebar_position: 14
title: 'Exception Handling'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menangani, melempar, dan membuat exception.
:::

## 📌 Pengertian Exception
Exception adalah **kejadian/error saat runtime** yang mengganggu alur normal program.

Contoh:
- Pembagian dengan nol
- File tidak ditemukan
- Input tidak valid

Tujuan exception handling:
- Mencegah program berhenti tanpa penanganan
- Menangani error dengan elegan
- Memberikan pesan yang jelas

## 🌳 Hierarki Exception

```mermaid
flowchart TD
    A[Throwable] --> B[Error]
    A --> C[Exception]
    C --> D[RuntimeException]
    C --> E[Checked exception lain<br/>misalnya IOException]
    D --> F[ArithmeticException<br/>NullPointerException<br/>IllegalArgumentException]
```

| Jenis | Diperiksa compiler? | Penjelasan |
| --- | :---: | --- |
| **Checked** (`Exception` selain turunan `RuntimeException`) | Ya | Wajib ditangani dengan `catch` atau dideklarasikan dengan `throws` |
| **Unchecked** (turunan `RuntimeException`) | Tidak | Sering menandakan kesalahan logika atau argumen |
| **Error** | Tidak | Masalah serius, misalnya `OutOfMemoryError`. Umumnya tidak ditangani aplikasi |

## 🧱 Try-Catch-Finally

### 🔹 Struktur Dasar

```java
try {
    // kode berpotensi error
} catch (Exception e) {
    // penanganan error
} finally {
    // umumnya selalu dijalankan
}
```

### 🔹 Contoh

```java
public class Main {
    public static void main(String[] args) {
        try {
            int a = 10 / 0;
        } catch (ArithmeticException e) {
            System.out.println("Terjadi error: " + e.getMessage());
        } finally {
            System.out.println("Program selesai");
        }
    }
}
```

📌 Output:
```
Terjadi error: / by zero
Program selesai
```

### 🔹 Beberapa Catch

Tulis exception yang **lebih spesifik lebih dulu**. Jika `catch (Exception e)` ditaruh paling atas, `catch` subclass di bawahnya menyebabkan compile error. `|` menangani beberapa jenis yang tidak saling mewarisi dalam satu blok.

```java
public class Main {
    static void proses(String teks) {
        try {
            int angka = Integer.parseInt(teks);
            System.out.println(100 / angka);
        } catch (NumberFormatException e) {
            System.out.println("Bukan angka");
        } catch (ArithmeticException e) {
            System.out.println("Tidak bisa dibagi nol");
        }
    }

    public static void main(String[] args) {
        proses("abc");
        proses("0");
        proses("5");
    }
}
```

📌 Output:
```text
Bukan angka
Tidak bisa dibagi nol
20
```

```java
try {
    Integer.parseInt("abc");
} catch (NumberFormatException | ArithmeticException e) {
    System.out.println("Input tidak dapat diproses");
}
```

## 🔑 Throw dan Throws

### 🔹 `throw`
Digunakan untuk melempar exception secara manual.

```java
public class Main {
    public static void cekUmur(int umur) {
        if (umur < 18) {
            throw new IllegalArgumentException("Umur harus >= 18");
        }
    }

    public static void main(String[] args) {
        cekUmur(15);
    }
}
```

📌 Output (diikuti daftar baris *stack trace*):
```text
Exception in thread "main" java.lang.IllegalArgumentException: Umur harus >= 18
```

### 🔹 `throws`
Digunakan untuk mendeklarasikan exception pada method.

```java
import java.io.*;

public class Main {
    public static void bacaFile() throws IOException {
        FileReader file = new FileReader("data.txt");
    }

    public static void main(String[] args) {
        try {
            bacaFile();
        } catch (IOException e) {
            System.out.println("File tidak dapat dibaca");
        }
    }
}
```

📌 Output jika `data.txt` tidak ada:
```text
File tidak dapat dibaca
```

Contoh ini hanya menunjukkan `throws`. File yang dibuka sebaiknya selalu ditutup, seperti pada bagian berikut.

### 🔹 Try-with-Resources

Resource yang mengimplementasikan `AutoCloseable` akan **ditutup otomatis** ketika blok `try` selesai, termasuk saat terjadi exception.

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class Main {
    public static void main(String[] args) {
        try (BufferedReader reader = new BufferedReader(new FileReader("data.txt"))) {
            System.out.println(reader.readLine());
        } catch (IOException e) {
            System.out.println("Gagal membaca: " + e.getClass().getSimpleName());
        }
    }
}
```

📌 Output jika `data.txt` tidak ada:
```text
Gagal membaca: FileNotFoundException
```

## 🛠️ Custom Exception

Custom exception adalah exception yang dibuat sendiri.

### 🔹 Contoh

```java
class UmurException extends Exception {
    public UmurException(String message) {
        super(message);
    }
}

public class Main {
    public static void cekUmur(int umur) throws UmurException {
        if (umur < 18) {
            throw new UmurException("Umur tidak valid");
        }
    }

    public static void main(String[] args) {
        try {
            cekUmur(15);
        } catch (UmurException e) {
            System.out.println(e.getMessage());
        }
    }
}
```

📌 Output:
```
Umur tidak valid
```

## 🧠 Best Practice

- Tangkap exception yang spesifik
- Jangan membiarkan blok `catch` kosong
- Jangan memakai exception untuk alur program biasa
- Pesan error harus membantu menemukan penyebabnya
- Saat membungkus exception, sertakan penyebab aslinya (*cause*)
- Pilih custom **checked** jika pemanggil perlu dipaksa menanganinya, atau turunkan `RuntimeException` untuk **unchecked**

## Latihan

1. Minta angka dengan `Scanner`, lalu tangani input yang tidak valid.
2. Buat custom exception `SaldoTidakCukupException`.

## Ringkasan

Tangani exception secara spesifik dan tutup resource dengan try-with-resources.

## 🎯 Penutup

Exception handling adalah bagian penting dalam Java untuk membuat program lebih robust, aman, dan profesional dalam menangani error.
