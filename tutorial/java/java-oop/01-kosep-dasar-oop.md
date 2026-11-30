---
sidebar_position: 2
title: 'Konsep Dasar OOP dalam Java'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menjelaskan konsep dasar OOP serta perbedaan class dan object.
:::

## 📌 Pengertian OOP
Object-Oriented Programming (OOP) adalah paradigma pemrograman yang berfokus pada **objek** sebagai representasi data dan perilaku (behavior).

Dalam OOP, program dibangun menggunakan konsep:
- Object (objek)
- Class (kelas)
- Method (fungsi dalam class)
- Attribute (data dalam class)

## 🔄 Perbedaan OOP vs Procedural Programming

| OOP | Procedural |
|-----|-----------|
| Berbasis objek | Berbasis fungsi |
| Modular & reusable | Alur disusun sebagai urutan prosedur |
| Data dan perilaku dikelompokkan bersama | Data dan prosedur cenderung terpisah |
| Menggunakan class & object | Menggunakan prosedur |

## 🧱 Konsep Utama OOP

Konsep utama OOP:
- Encapsulation
- Inheritance
- Polymorphism
- Abstraction

:::note
Tidak ada paradigma yang selalu lebih baik. Pemrograman prosedural juga dipakai pada sistem besar. OOP membantu jika program memiliki banyak data dan perilaku yang saling berkaitan, **asalkan** dirancang dengan baik.
:::

| Pilar | Inti gagasan |
| --- | --- |
| **Encapsulation** | Melindungi data dan mengatur cara mengaksesnya |
| **Inheritance** | Class memperoleh anggota dari class lain |
| **Polymorphism** | Satu tipe acuan dapat menunjukkan perilaku yang berbeda |
| **Abstraction** | Menampilkan hal penting dan menyembunyikan detail |

## 🏗️ Class

Class adalah blueprint untuk membuat object.

### Contoh:
```java
class Mobil {
    String merk;
    int tahun;
}
```

## 🧩 Object

Object adalah instance dari class.

### Contoh:
```java
Mobil mobil1 = new Mobil();
```

## ⚙️ Method

Method adalah fungsi di dalam class.

### Contoh:
```java
class Mobil {
    void jalan() {
        System.out.println("Mobil berjalan");
    }
}
```

## 📦 Attribute

Attribute adalah variabel dalam class.

### Contoh:
```java
class Mobil {
    String merk;
    int tahun;
}
```

## 🔧 Contoh Lengkap OOP

```java
class Mobil {
    String merk;
    int tahun;

    void tampilkanInfo() {
        System.out.println("Merk: " + merk);
        System.out.println("Tahun: " + tahun);
    }
}

public class Main {
    public static void main(String[] args) {
        Mobil mobil1 = new Mobil();
        mobil1.merk = "Toyota";
        mobil1.tahun = 2022;

        mobil1.tampilkanInfo();
    }
}
```

📌 Output:
```
Merk: Toyota
Tahun: 2022
```

## 🧠 Memahami Class, Object, dan Referensi

```mermaid
flowchart LR
    C[Class Mobil<br/>cetak biru] --> A[Object 1<br/>Toyota, 2022]
    C --> B[Object 2<br/>Honda, 2024]
```

Setiap object punya nilai attribute sendiri. Variabel seperti `mobil1` menyimpan **referensi** ke object, bukan object itu sendiri.

```java
class Mobil {
    String merk;
}

public class Main {
    public static void main(String[] args) {
        Mobil a = new Mobil();
        a.merk = "Toyota";

        Mobil b = a;          // referensi yang sama, bukan object baru
        b.merk = "Honda";

        System.out.println(a.merk);

        Mobil kosong = null;  // tidak menunjuk object apa pun
        System.out.println(kosong == null);
    }
}
```

📌 Output:
```text
Honda
true
```

Mengakses attribute atau method object melalui referensi `null`, misalnya `kosong.merk`, menyebabkan `NullPointerException`.

## 🚀 Keuntungan Menggunakan OOP

- Kode lebih terstruktur
- Mudah dikembangkan (scalable)
- Reusable (bisa digunakan ulang)
- Mudah maintenance
- Representasi dunia nyata lebih jelas

## Latihan

1. Buat class `Buku` dengan dua attribute dan satu method.
2. Buat dua object `Buku` dengan data berbeda, lalu tampilkan.

## Ringkasan

Class adalah cetak biru, object adalah instance-nya, dan variabel object menyimpan referensi.

## 🎯 Penutup

OOP adalah konsep fundamental dalam Java yang memungkinkan developer membangun aplikasi yang kompleks dengan struktur yang rapi dan mudah dikembangkan.
