---
sidebar_position: 10
title: 'Interface'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu mendefinisikan dan mengimplementasikan interface.
:::

## 📌 Definisi Interface
Interface adalah blueprint dalam Java yang digunakan untuk mendefinisikan **kontrak (contract)** yang harus diimplementasikan oleh class.

Interface berisi:
- Method abstract (secara default)
- Konstanta (public static final)

Tujuan:
- Mendukung abstraction
- Memungkinkan satu class memiliki banyak tipe
- Membuat kode lebih fleksibel

## 🔑 Keyword `implements`

Keyword `implements` digunakan untuk mengimplementasikan interface pada class.

### Contoh:
```java
interface Kendaraan {
    void jalan();
}

class Mobil implements Kendaraan {
    public void jalan() {
        System.out.println("Mobil berjalan");
    }
}

public class Main {
    public static void main(String[] args) {
        Mobil m = new Mobil();
        m.jalan();
    }
}
```

📌 Output:
```
Mobil berjalan
```

## 🔁 Multiple Inheritance dengan Interface

Java tidak mendukung multiple inheritance pada class, tetapi mendukung melalui interface.

### Contoh:
```java
interface A {
    void methodA();
}

interface B {
    void methodB();
}

class C implements A, B {
    public void methodA() {
        System.out.println("Method A");
    }

    public void methodB() {
        System.out.println("Method B");
    }
}

public class Main {
    public static void main(String[] args) {
        C obj = new C();
        obj.methodA();
        obj.methodB();
    }
}
```

📌 Output:
```
Method A
Method B
```

## ⚙️ Default Method dan Static Method

Sejak Java 8, interface dapat memiliki method dengan implementasi.

### 🔹 Default Method

```java
interface Kendaraan {
    default void info() {
        System.out.println("Ini kendaraan");
    }
}

class Mobil implements Kendaraan {}

public class Main {
    public static void main(String[] args) {
        Mobil m = new Mobil();
        m.info();
    }
}
```

📌 Output:
```
Ini kendaraan
```

### 🔹 Static Method

```java
interface Kendaraan {
    static void kategori() {
        System.out.println("Transportasi");
    }
}

public class Main {
    public static void main(String[] args) {
        Kendaraan.kategori();
    }
}
```

📌 Output:
```
Transportasi
```

### 🔹 Private Method (Java 9+)

Method `private` dipakai untuk berbagi kode di antara method lain **di dalam interface itu sendiri**.

```java
interface Pencatat {
    default void info(String pesan) {
        System.out.println(format("INFO", pesan));
    }

    default void error(String pesan) {
        System.out.println(format("ERROR", pesan));
    }

    private String format(String level, String pesan) {
        return "[" + level + "] " + pesan;
    }
}

class Aplikasi implements Pencatat {}

public class Main {
    public static void main(String[] args) {
        Aplikasi app = new Aplikasi();
        app.info("Mulai");
        app.error("Gagal");
    }
}
```

📌 Output:
```text
[INFO] Mulai
[ERROR] Gagal
```

## ⚔️ Konflik Default Method

Jika dua interface yang tidak saling mewarisi memiliki `default` method dengan bentuk yang sama, class **wajib** meng-override-nya. `NamaInterface.super.method()` memanggil salah satu versinya.

```java
interface Printer {
    default String info() {
        return "Printer";
    }
}

interface Scanner {
    default String info() {
        return "Scanner";
    }
}

class MesinKantor implements Printer, Scanner {
    @Override
    public String info() {
        return Printer.super.info() + " + " + Scanner.super.info();
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new MesinKantor().info());
    }
}
```

📌 Output:
```text
Printer + Scanner
```

:::note
Method hasil implementasi interface harus `public`, karena method abstract pada interface bersifat `public`.
:::

## ⚡ Functional Interface (Java 8+)

Functional Interface adalah interface yang hanya memiliki **satu method abstract**.

Digunakan untuk:
- Lambda expression
- Functional programming

### Contoh:
```java
@FunctionalInterface
interface Operasi {
    int hitung(int a, int b);
}

public class Main {
    public static void main(String[] args) {
        Operasi tambah = (a, b) -> a + b;
        System.out.println(tambah.hitung(5, 3));
    }
}
```

📌 Output:
```
8
```

## Latihan

1. Buat interface `Bergerak`, lalu implementasikan pada dua class yang tidak berkerabat.
2. Buat dua interface dengan default method yang sama, lalu selesaikan konfliknya.

## Ringkasan

Interface adalah kontrak. Satu class dapat mengimplementasikan banyak interface.

## 🎯 Penutup

Interface adalah komponen penting dalam Java OOP yang memungkinkan pembuatan sistem yang fleksibel, modular, dan scalable.
