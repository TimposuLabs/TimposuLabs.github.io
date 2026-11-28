---
sidebar_position: 4
title: 'Keyword static'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membedakan anggota instance dan anggota `static`.
:::

## 📌 Pengertian

Anggota bertanda `static` adalah **milik class**, bukan milik object tertentu.

| Aspek | Instance (tanpa `static`) | `static` |
| --- | --- | --- |
| Pemilik | Setiap object | Class |
| Jumlah attribute | Satu untuk setiap object | Satu bersama untuk class tersebut |
| Cara mengakses | Lewat referensi object | Lewat nama class |

## 🧱 Static Attribute

```java
class Siswa {
    static int jumlah = 0; // dipakai bersama

    String nama;           // milik tiap object

    Siswa(String nama) {
        this.nama = nama;
        jumlah++;
    }
}

public class Main {
    public static void main(String[] args) {
        new Siswa("Budi");
        new Siswa("Santi");

        System.out.println(Siswa.jumlah);
    }
}
```

📌 Output:
```text
2
```

## ⚙️ Static Method

Static method dapat dipanggil tanpa membuat object. Method ini **tidak punya `this`**, sehingga tidak dapat langsung mengakses anggota instance.

```java
class Konversi {
    static double celsiusKeFahrenheit(double celsius) {
        return celsius * 9 / 5 + 32;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(Konversi.celsiusKeFahrenheit(100));
    }
}
```

📌 Output:
```text
212.0
```

Itulah sebabnya `main` bersifat `static` pada bentuk program yang kita pakai: JVM dapat memanggilnya tanpa membuat object lebih dulu.

## 🔒 Konstanta

Gabungan `static final` umum dipakai untuk konstanta.

```java
class Aturan {
    static final int BATAS_PINJAM = 3;
}
```

## ⚠️ Kesalahan Umum

* Mengakses attribute instance dari static method tanpa object. Pesan errornya menyebut *non-static variable cannot be referenced from a static context*.
* Menjadikan semua anggota `static` sekadar agar mudah dipanggil.
* Memakai static yang bisa berubah sebagai "variabel global". Perubahannya sulit dilacak dan diuji.

## Latihan

1. Tambahkan nomor urut otomatis pada setiap object `Siswa` memakai static counter.
2. Buat class `Geometri` berisi static method untuk luas persegi dan lingkaran.

## 🎯 Ringkasan

Gunakan `static` untuk data atau perilaku milik class. Data yang berbeda pada setiap object harus berupa anggota instance.
