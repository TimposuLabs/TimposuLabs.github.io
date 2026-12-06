---
sidebar_position: 9
title: 'Lambda Lazy Parameter'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menunda eksekusi dengan `Supplier`.
:::

Java tidak memiliki fitur parameter lazy seperti di bahasa pemrograman seperti Scala. Lazy parameter artinya, parameter tersebut hanya akan dieksekusi ketika diakses. Untungnya, dengan menggunakan Lambda, kita bisa membuat parameter layaknya lazy parameter.

## 🏃 Eager Parameter

* Contoh 

```java
 public static void main(String[] args) {
    testScoreEager(60, getName()); // akan selalu memanggil method getName()    
}

// secara default method java selalu Eager parameter
public static void testScoreEager(int score, String name) {
    if (score > 70) {
        System.out.println("Selamat " + name + " Anda lulus");
    } else {
        System.out.println("Anda tidak lulus");
    }
}

public static String getName() {
    System.out.println("Method getName() dipanggil");
    return "Ucup";
}
```

Output:

```
Method getName() dipanggil
Anda tidak lulus
```

Dari kode di atas dapat kita lihat bahwa di dalam Java pemanggilan method akan selalu bersifat Eager Parameter, yang artinya method `getName()` akan selalu dipanggil walaupun kondisi nilai score yang `60`, yang pada method `testScoreEager` parameter `name` tidak akan dieksekusi karena kondisi tidak sesuai. 

## 🛌 Lazy Parameter

Dengan menggunakan Lambda maka kita dapat menggunakan Lazy Parameter pada method tersebut di atas. Contoh:

```java
public static void main(String[] args) {
    testScoreLazy(60, () -> getName()); // method getName() hanya akan dipanggil jika kondisi terpenuhi (dalam contoh ini score > 70)
}

// dengan lazy parameter
public static void testScoreLazy(int score, Supplier<String> name) {
    if (score > 70) {
        System.out.println("Selamat " + name.get() + " Anda lulus");
    } else {
        System.out.println("Anda tidak lulus");
    }
}

public static String getName() {
    System.out.println("Method getName() dipanggil");
    return "Ucup";
}
```

Output:

```
Anda tidak lulus
```

Dari kode di atas parameter yang digunakan adalah `Supplier` yang akan mengembalikan result tanpa perlu mengirim parameter. Dengan menggunakan lambda maka parameter method akan bersifat Lazy yang akan mengeksekusi `getName` jika kondisi dalam method `testScoreLazy` terpenuhi saja.

## Contoh Lengkap

```java
import java.util.function.Supplier;

public class Main {
    public static void main(String[] args) {
        System.out.println("Eager, nilai 60:");
        testScoreEager(60, getName());

        System.out.println("Lazy, nilai 60:");
        testScoreLazy(60, () -> getName());

        System.out.println("Lazy, nilai 80:");
        testScoreLazy(80, Main::getName);
    }

    static void testScoreEager(int score, String name) {
        System.out.println(score > 70 ? "Selamat " + name + " Anda lulus" : "Anda tidak lulus");
    }

    static void testScoreLazy(int score, Supplier<String> name) {
        System.out.println(score > 70 ? "Selamat " + name.get() + " Anda lulus" : "Anda tidak lulus");
    }

    static String getName() {
        System.out.println("Method getName() dipanggil");
        return "Ucup";
    }
}
```

📌 Output:

```text
Eager, nilai 60:
Method getName() dipanggil
Anda tidak lulus
Lazy, nilai 60:
Anda tidak lulus
Lazy, nilai 80:
Method getName() dipanggil
Selamat Ucup Anda lulus
```

## `Supplier` Tidak Menyimpan Hasil

Setiap pemanggilan `get()` **menjalankan ulang** lambda. Jika hasilnya akan dipakai berkali-kali, simpan di variabel.

```java
import java.util.function.Supplier;

public class Main {
    public static void main(String[] args) {
        Supplier<Integer> hitung = () -> {
            System.out.println("menghitung...");
            return 42;
        };

        System.out.println(hitung.get() + hitung.get());

        System.out.println("Disimpan dulu:");
        int hasil = hitung.get();
        System.out.println(hasil + hasil);
    }
}
```

📌 Output:

```text
menghitung...
menghitung...
84
Disimpan dulu:
menghitung...
84
```

## Contoh di JDK

Beberapa method bawaan memakai `Supplier` agar pekerjaan hanya dilakukan saat diperlukan, misalnya `Objects.requireNonNullElseGet`, `Optional.orElseGet`, dan method logging seperti `logger.fine(Supplier)`.

## Latihan

1. Buat method `log(boolean aktif, Supplier<String> pesan)`.
2. Hitung berapa kali supplier dijalankan di dalam sebuah perulangan.

## Ringkasan

`Supplier` menunda pekerjaan sampai `get()` dipanggil, dan menjalankannya lagi pada setiap pemanggilan.

:::info
📖 Baca Juga: [Functional Interface](/java/java-lambda/functional-interface)
:::
