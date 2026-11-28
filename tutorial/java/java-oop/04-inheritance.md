---
sidebar_position: 6
title: 'Inheritance'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menurunkan class serta memakai `super` dan overriding.
:::

## 📌 Pengertian Inheritance

Inheritance (Pewarisan) adalah konsep dalam OOP yang memungkinkan sebuah class (**child/subclass**) mewarisi anggota dari class lain (**parent/superclass**).

Anggota `private` tidak dapat diakses langsung oleh subclass, walaupun data tersebut tetap menjadi bagian dari object. **Constructor tidak diwariskan**.

Tujuan:
- Reusability (menggunakan ulang kode)
- Mengurangi duplikasi
- Membentuk hubungan hierarki

## 🔑 Keyword `extends`

Keyword `extends` digunakan untuk membuat subclass dari superclass.

```java
class Hewan {
    void makan() {
        System.out.println("Hewan makan");
    }
}

class Kucing extends Hewan {
    void suara() {
        System.out.println("Meong");
    }
}
```

## 🧭 Hubungan IS-A

Gunakan inheritance jika hubungan **"adalah sebuah"** benar-benar berlaku, misalnya *Kucing adalah Hewan*. Jika hubungannya **"memiliki"**, pertimbangkan [composition](./relasi-antar-object.md).

## 🧱 Jenis-jenis Inheritance di Java

### 🔹 1. Single Inheritance

Satu subclass mewarisi satu superclass.

```java
class Hewan {
    void makan() {
        System.out.println("Makan");
    }
}

class Kucing extends Hewan {
    void suara() {
        System.out.println("Meong");
    }
}
```

### 🔹 2. Multilevel Inheritance

Class diturunkan lebih dari satu level.

```java
class Hewan {
    void makan() {
        System.out.println("Makan");
    }
}

class Mamalia extends Hewan {
    void bernapas() {
        System.out.println("Bernapas");
    }
}

class Kucing extends Mamalia {
    void suara() {
        System.out.println("Meong");
    }
}
```

### 🔹 3. Hierarchical Inheritance

Satu superclass memiliki banyak subclass.

```java
class Hewan {
    void makan() {
        System.out.println("Makan");
    }
}

class Kucing extends Hewan {
    void suara() {
        System.out.println("Meong");
    }
}

class Anjing extends Hewan {
    void suara() {
        System.out.println("Guk guk");
    }
}
```

:::note
Java **tidak mendukung** satu class melakukan `extends` ke lebih dari satu class. Namun, sebuah class dapat mengimplementasikan banyak [interface](./07-interface.md). Class yang tidak menuliskan `extends` otomatis menjadi turunan [`Object`](./class-object-java.md).
:::

## 🔁 Method Overriding

Subclass dapat mengganti implementasi method dari superclass.

```java
class Hewan {
    void suara() {
        System.out.println("Hewan bersuara");
    }
}

class Kucing extends Hewan {
    @Override
    void suara() {
        System.out.println("Meong");
    }
}

public class Main {
    public static void main(String[] args) {
        Kucing k = new Kucing();
        k.suara();
    }
}
```

📌 Output:
```
Meong
```

## 🔑 Keyword `super`

Digunakan untuk mengakses method atau constructor dari superclass.

```java
class Hewan {
    void makan() {
        System.out.println("Hewan makan");
    }
}

class Kucing extends Hewan {
    void tampil() {
        super.makan();
        System.out.println("Kucing makan");
    }
}

public class Main {
    public static void main(String[] args) {
        Kucing k = new Kucing();
        k.tampil();
    }
}
```

📌 Output:
```
Hewan makan
Kucing makan
```

## 🏗️ Constructor dan `super(...)`

Saat object subclass dibuat, constructor superclass ikut dijalankan. `super(...)` memilih constructor superclass. Pada seri ini, letakkan `super(...)` sebagai **statement pertama**. Jika tidak ditulis, compiler memanggil `super()`.

```java
class Hewan {
    protected String nama;

    Hewan(String nama) {
        System.out.println("Constructor Hewan");
        this.nama = nama;
    }
}

class Kucing extends Hewan {
    Kucing(String nama) {
        super(nama);
        System.out.println("Constructor Kucing");
    }
}

public class Main {
    public static void main(String[] args) {
        Kucing kucing = new Kucing("Mimi");
        System.out.println(kucing.nama);
    }
}
```

📌 Output:
```text
Constructor Hewan
Constructor Kucing
Mimi
```

Karena `Hewan` pada contoh ini tidak punya constructor tanpa parameter, subclass **harus** memanggil `super(nama)`.

## 📏 Aturan Overriding

| Aturan | Penjelasan |
| --- | --- |
| Nama dan parameter | Harus sesuai dengan method superclass |
| Tipe kembalian | Sama, atau subtipe untuk tipe reference (*covariant return*) |
| Akses | Tidak boleh lebih sempit, misalnya `public` menjadi `private` |
| Method `final` | Tidak bisa di-override |
| Method `static` | Tidak di-override, melainkan disembunyikan (*hiding*) |
| Method `private` | Tidak di-override |

Selalu tulis `@Override`, agar compiler memberi tahu jika method ternyata tidak meng-override apa pun.

## 🚀 Keuntungan Penggunaan Inheritance

- Mengurangi duplikasi kode
- Meningkatkan reusability
- Mempermudah maintenance
- Struktur program lebih rapi
- Mendukung polymorphism

## Latihan

1. Buat superclass `Kendaraan` dengan subclass `Motor` dan `Mobil`.
2. Panggil constructor superclass memakai `super(...)`.

## Ringkasan

`extends` mewariskan anggota, constructor tidak diwariskan, dan overriding mengganti perilaku.

## 🎯 Penutup

Inheritance adalah salah satu pilar utama OOP yang memungkinkan kode lebih modular, reusable, dan mudah dikembangkan.
