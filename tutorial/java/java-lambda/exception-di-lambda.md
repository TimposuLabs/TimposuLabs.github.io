---
sidebar_position: 11
title: 'Exception di dalam Lambda'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menangani *checked* dan *unchecked exception* pada lambda.
:::

Dasar exception dibahas pada materi [Exception Handling](/java/java-oop/exception-handling).

## Unchecked Exception

*Unchecked exception* dari dalam lambda diteruskan seperti pada method biasa. Exception muncul **saat lambda dijalankan**, bukan saat dibuat.

```java
import java.util.function.Function;

public class Main {
    public static void main(String[] args) {
        Function<String, Integer> keAngka = Integer::parseInt;
        System.out.println("Lambda sudah dibuat");

        try {
            keAngka.apply("abc");
        } catch (NumberFormatException e) {
            System.out.println("Gagal: " + e.getMessage());
        }
    }
}
```

📌 Output:

```text
Lambda sudah dibuat
Gagal: For input string: "abc"
```

## Checked Exception

Method abstract pada `Function`, `Consumer`, `Supplier`, dan `Predicate` **tidak mendeklarasikan** `throws`. Karena itu, lambda untuk interface tersebut tidak boleh meneruskan *checked exception*.

```java
Function<String, Integer> tunggu = s -> {
    Thread.sleep(1);   // ERROR: unreported exception InterruptedException
    return 1;
};
```

Ada beberapa pilihan untuk menanganinya.

### 1. Tangani di Dalam Lambda

Jika lambda dapat memutuskan hasil penggantinya, gunakan `try-catch`. Agar lambda tetap mudah dibaca, pindahkan isinya ke method tersendiri.

### 2. Bungkus Menjadi Unchecked Exception

Untuk `IOException`, JDK menyediakan `UncheckedIOException`. Exception aslinya tetap tersimpan sebagai *cause*.

```java
import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.file.Files;
import java.nio.file.NoSuchFileException;
import java.nio.file.Path;
import java.util.List;

public class Main {
    static String baca(Path file) {
        try {
            return Files.readString(file);
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }

    public static void main(String[] args) throws IOException {
        Path ada = Files.createTempFile("data", ".txt");
        Files.writeString(ada, "isi file");
        Path hilang = ada.resolveSibling("tidak-ada-" + System.nanoTime());

        try {
            List.of(ada, hilang).forEach(f -> System.out.println(baca(f)));
        } catch (UncheckedIOException e) {
            System.out.println(e.getCause() instanceof NoSuchFileException);
        }
    }
}
```

📌 Output:

```text
isi file
true
```

### 3. Buat Functional Interface Sendiri

Jika exception ingin diteruskan apa adanya, buat interface yang mendeklarasikan `throws`.

```java
public class Main {
    @FunctionalInterface
    interface FungsiBerisiko<T, R, E extends Exception> {
        R apply(T nilai) throws E;
    }

    static <T, R, E extends Exception> R jalankan(T nilai, FungsiBerisiko<T, R, E> fungsi) throws E {
        return fungsi.apply(nilai);
    }

    public static void main(String[] args) {
        FungsiBerisiko<Integer, Integer, Exception> bagi = n -> {
            if (n == 0) {
                throw new Exception("pembagi tidak boleh nol");
            }
            return 100 / n;
        };

        try {
            System.out.println(jalankan(5, bagi));
            System.out.println(jalankan(0, bagi));
        } catch (Exception e) {
            System.out.println(e.getMessage());
        }
    }
}
```

📌 Output:

```text
20
pembagi tidak boleh nol
```

`Callable<V>` dari JDK juga mengizinkan `throws Exception` pada method `call()`.

## Kesalahan Umum

* Membuat blok `catch` kosong agar kode bisa di-compile.
* Membungkus exception tanpa menyertakan *cause*.
* Menangkap `InterruptedException` tanpa memulihkan status interupsi dengan `Thread.currentThread().interrupt()`.

## Latihan

1. Buat method `parseAtauNol(String teks)`, lalu pakai sebagai method reference.
2. Buat functional interface `Aksi` yang `run`-nya boleh melempar `IOException`.

## Ringkasan

Interface bawaan seperti `Function` tidak mengizinkan checked exception. Tangani di dalam lambda, bungkus dengan menyertakan penyebabnya, atau buat functional interface sendiri.
