---
sidebar_position: 3
title: 'Class & Object'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membuat class, object, dan constructor.
:::

## 📌 Definisi Class
Class adalah blueprint atau template untuk membuat object. Class berisi:
- Attribute (data)
- Method (perilaku)

## 🏗️ Struktur Class di Java

```java
class NamaClass {
    // attribute
    String nama;

    // constructor
    NamaClass() {}

    // method
    void tampil() {
        System.out.println("Hello");
    }
}
```

## 🧩 Membuat Object dari Class

Object adalah instance dari class.

```java
NamaClass obj = new NamaClass();
```

## ⚙️ Constructor

**Constructor** adalah bagian khusus class yang dijalankan saat object dibuat dengan `new`. Bentuknya mirip method, tetapi **bukan method**:

- namanya sama dengan nama class;
- tidak memiliki tipe kembalian, termasuk `void`.

### 🔹 Default Constructor

**Default constructor** adalah constructor tanpa parameter yang **dibuatkan otomatis oleh compiler** jika class tidak menuliskan constructor sama sekali.

```java
class Buku {
    String judul;
}
// Buku buku = new Buku(); // bisa, memakai default constructor
```

:::warning
Jika Anda menulis constructor apa pun, compiler tidak lagi membuatkan default constructor.
:::

### 🔹 No-Argument Constructor

Constructor tanpa parameter yang **kita tulis sendiri**.

```java
class Mobil {
    String merk;

    Mobil() {
        merk = "Default";
    }
}
```

### 🔹 Parameterized Constructor

Constructor dengan parameter.

```java
class Mobil {
    String merk;

    Mobil(String merk) {
        this.merk = merk;
    }
}
```

### 🔹 Constructor Overloading dan `this(...)`

Sebuah class boleh punya beberapa constructor dengan daftar parameter berbeda. `this(...)` memanggil constructor lain di class yang sama. Pada seri ini, letakkan `this(...)` sebagai **statement pertama**.

```java
class Mobil {
    String merk;
    int tahun;

    Mobil(String merk) {
        this(merk, 2026);
    }

    Mobil(String merk, int tahun) {
        this.merk = merk;
        this.tahun = tahun;
    }
}

public class Main {
    public static void main(String[] args) {
        Mobil mobil = new Mobil("Toyota");
        System.out.println(mobil.merk + " " + mobil.tahun);
    }
}
```

📌 Output:
```text
Toyota 2026
```

## 🔑 Keyword `this`

`this` merujuk ke **object saat ini**. Salah satu kegunaannya adalah membedakan attribute dengan parameter yang bernama sama.

```java
class Mobil {
    String merk;

    void setMerk(String merk) {
        this.merk = merk; // kiri: attribute, kanan: parameter
    }
}
```

Tanpa `this`, pernyataan `merk = merk;` hanya mengisi parameter dengan nilainya sendiri, sehingga attribute tidak berubah.

## 🔧 Contoh Implementasi Sederhana

```java
class Mobil {
    String merk;
    int tahun;

    // constructor
    Mobil(String merk, int tahun) {
        this.merk = merk;
        this.tahun = tahun;
    }

    void tampilkanInfo() {
        System.out.println("Merk: " + merk);
        System.out.println("Tahun: " + tahun);
    }
}

public class Main {
    public static void main(String[] args) {
        Mobil mobil1 = new Mobil("Toyota", 2022);
        mobil1.tampilkanInfo();
    }
}
```

📌 Output:
```
Merk: Toyota
Tahun: 2022
```

## Latihan

1. Buat class `PersegiPanjang` dengan constructor dan method `luas()`.
2. Tambahkan constructor kedua untuk persegi memakai `this(...)`.

## Ringkasan

Constructor menyiapkan keadaan awal object, sedangkan `this` merujuk ke object saat ini.

## 🎯 Penutup

Class dan Object adalah fondasi utama dalam OOP Java. Dengan memahami keduanya, kamu bisa membangun program yang modular, reusable, dan terstruktur.
