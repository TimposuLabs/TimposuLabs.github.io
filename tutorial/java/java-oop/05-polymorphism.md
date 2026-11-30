---
sidebar_position: 8
title: 'Polymorphism'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menerapkan overloading, overriding, dan `instanceof`.
:::

## 📌 Pengertian Polymorphism
Polymorphism adalah konsep dalam OOP yang memungkinkan sebuah **method memiliki banyak bentuk (poly = banyak, morph = bentuk)**.

Artinya, satu nama method bisa memiliki perilaku berbeda tergantung konteks penggunaannya.

## 🧱 Jenis Polymorphism

### 🔹 1. Compile-time Polymorphism (Method Overloading)

Terjadi saat method memiliki **nama yang sama tetapi parameter berbeda**.

```java
class Kalkulator {
    int tambah(int a, int b) {
        return a + b;
    }

    int tambah(int a, int b, int c) {
        return a + b + c;
    }
}

public class Main {
    public static void main(String[] args) {
        Kalkulator k = new Kalkulator();
        System.out.println(k.tambah(2, 3));
        System.out.println(k.tambah(2, 3, 4));
    }
}
```

📌 Output:
```
5
9
```

### 🔹 2. Runtime Polymorphism (Method Overriding)

Terjadi saat subclass mengubah method dari superclass.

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
        Hewan h = new Kucing();
        h.suara();
    }
}
```

📌 Output:
```
Meong
```

## ⚖️ Perbedaan Overloading vs Overriding

| Overloading | Overriding |
|------------|-----------|
| Pilihan method ditentukan saat compile | Implementasi dipilih saat program berjalan |
| Parameter berbeda | Parameter sama |
| Dalam satu class, atau antara method warisan dan method subclass | Antara subtipe dan supertipenya |

:::note
Sebagian sumber hanya menyebut overriding sebagai polymorphism pada OOP. Istilah *compile-time polymorphism* untuk overloading juga umum dipakai.
:::

## 🔧 Contoh Implementasi

```java
class Hewan {
    void suara() {
        System.out.println("Hewan bersuara");
    }
}

class Anjing extends Hewan {
    void suara() {
        System.out.println("Guk guk");
    }
}

class Kucing extends Hewan {
    void suara() {
        System.out.println("Meong");
    }
}

public class Main {
    public static void main(String[] args) {
        Hewan h1 = new Anjing();
        Hewan h2 = new Kucing();

        h1.suara();
        h2.suara();
    }
}
```

📌 Output:
```
Guk guk
Meong
```

## 🔼 Upcasting, Downcasting, dan `instanceof`

**Upcasting** adalah memperlakukan object subclass sebagai tipe superclass. Prosesnya otomatis. **Downcasting** adalah mengubah acuan kembali ke tipe subclass, dan perlu diperiksa terlebih dahulu.

Sejak Java 16, `instanceof` dapat langsung membuat variabel bertipe tujuan (*pattern matching*).

```java
class Hewan {}

class Kucing extends Hewan {
    void memanjat() {
        System.out.println("Kucing memanjat");
    }
}

class Anjing extends Hewan {}

public class Main {
    static void periksa(Hewan hewan) {
        if (hewan instanceof Kucing kucing) {
            kucing.memanjat();
        } else {
            System.out.println("Bukan kucing");
        }
    }

    public static void main(String[] args) {
        periksa(new Kucing()); // upcasting terjadi otomatis
        periksa(new Anjing());
    }
}
```

📌 Output:
```text
Kucing memanjat
Bukan kucing
```

Casting paksa seperti `(Kucing) hewan` pada object `Anjing` menyebabkan `ClassCastException`.

## 📚 Satu Array, Banyak Perilaku

Inilah manfaat utama polymorphism: kode pemanggil tidak perlu tahu jenis konkret setiap object.

```java
class Hewan {
    String suara() {
        return "...";
    }
}

class Kucing extends Hewan {
    @Override
    String suara() {
        return "Meong";
    }
}

class Anjing extends Hewan {
    @Override
    String suara() {
        return "Guk guk";
    }
}

public class Main {
    public static void main(String[] args) {
        Hewan[] daftar = {new Kucing(), new Anjing()};

        for (Hewan hewan : daftar) {
            System.out.println(hewan.suara());
        }
    }
}
```

📌 Output:
```text
Meong
Guk guk
```

## ⚠️ Yang Tidak Polimorfik

Runtime polymorphism berlaku pada **instance method**. Attribute dan method `static` ditentukan berdasarkan **tipe variabel**.

```java
class Induk {
    String nama = "Induk";

    String sapa() {
        return "Halo dari Induk";
    }
}

class Anak extends Induk {
    String nama = "Anak";

    @Override
    String sapa() {
        return "Halo dari Anak";
    }
}

public class Main {
    public static void main(String[] args) {
        Induk x = new Anak();

        System.out.println(x.nama);
        System.out.println(x.sapa());
    }
}
```

📌 Output:
```text
Induk
Halo dari Anak
```

## Latihan

1. Buat array `Hewan` berisi tiga jenis hewan, lalu panggil `suara()`.
2. Tebak hasil akses attribute yang sama nama pada induk dan anak, lalu buktikan.

## Ringkasan

Pada instance method yang di-override, implementasi dipilih berdasarkan object sebenarnya.

## 🎯 Penutup

Polymorphism membuat kode lebih fleksibel, reusable, dan mudah dikembangkan dalam Java.
