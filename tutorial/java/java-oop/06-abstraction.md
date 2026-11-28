---
sidebar_position: 9
title: 'Abstraction'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai abstraction untuk menyederhanakan penggunaan class.
:::

## 📌 Pengertian Abstraction
Abstraction adalah konsep dalam OOP yang digunakan untuk **menyembunyikan detail implementasi** dan hanya menampilkan **fungsi penting (essential features)** kepada pengguna.

Tujuan:
- Menyederhanakan kompleksitas
- Fokus pada apa yang dilakukan, bukan bagaimana cara kerjanya

## 🧱 Abstract Class

Abstract class adalah class yang tidak bisa diinstansiasi dan dapat memiliki:
- Method abstract (tanpa body)
- Method biasa (dengan body)

### Contoh:
```java
abstract class Hewan {
    abstract void suara();

    void makan() {
        System.out.println("Hewan makan");
    }
}

class Kucing extends Hewan {
    void suara() {
        System.out.println("Meong");
    }
}

public class Main {
    public static void main(String[] args) {
        Hewan h = new Kucing();
        h.suara();
        h.makan();
    }
}
```

📌 Output:
```
Meong
Hewan makan
```

## 🔌 Interface

Interface mendefinisikan **kontrak**. Method tanpa body di interface secara otomatis `public abstract`. Interface juga dapat memiliki konstanta serta method `default`, `static`, dan `private`.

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
        Kendaraan k = new Mobil();
        k.jalan();
    }
}
```

📌 Output:
```
Mobil berjalan
```

## ⚖️ Perbedaan Abstract Class vs Interface

| Aspek | Abstract Class | Interface |
|---|---------------|----------|
| Method dengan body | Bisa | Bisa, lewat `default`, `static`, dan `private` |
| Constructor | Punya | Tidak punya |
| Attribute | Boleh memiliki *instance field* | Hanya konstanta (`public static final`) |
| Dipakai dengan | `extends` | `implements` |
| Jumlah per class | Satu superclass | Bisa banyak interface |
| Cocok untuk | Class yang berkerabat dan berbagi data atau kode | Kemampuan yang bisa dimiliki class yang tidak berkerabat |

## 🔧 Implementasi dalam Java

```java
abstract class Shape {
    abstract double luas();
}

class Lingkaran extends Shape {
    double r;

    Lingkaran(double r) {
        this.r = r;
    }

    double luas() {
        return 3.14 * r * r;
    }
}

public class Main {
    public static void main(String[] args) {
        Shape s = new Lingkaran(7);
        System.out.println(s.luas());
    }
}
```

📌 Output:
```
153.86
```

:::note
Abstraction tidak selalu membutuhkan `abstract class` atau `interface`. Method dengan nama yang jelas, misalnya `rekening.setor(...)`, juga menyembunyikan detail dari pemanggilnya.
:::

## 🧠 Kapan Menggunakan Abstraction

Gunakan abstraction ketika:
- Ingin menyembunyikan detail implementasi
- Membuat kontrak (interface) antar class
- Mengurangi kompleksitas sistem
- Membuat sistem scalable dan fleksibel

## Latihan

1. Tambahkan class `Persegi` yang menurunkan `Shape`.
2. Jelaskan kapan Anda memilih abstract class dibanding interface.

## Ringkasan

Abstraction membuat pemanggil fokus pada apa yang bisa dilakukan, bukan rinciannya.

## 🎯 Penutup

Abstraction membantu developer fokus pada fitur utama tanpa harus memahami detail kompleks di balik layar, sehingga membuat kode lebih modular dan mudah dikembangkan.
