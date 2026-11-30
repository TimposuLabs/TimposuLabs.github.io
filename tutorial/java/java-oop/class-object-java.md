---
sidebar_position: 11
title: 'Class Object: toString, equals, dan hashCode'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu meng-override `toString`, `equals`, dan `hashCode` dengan benar.
:::

## 📌 Pendahuluan

Setiap class di Java merupakan turunan langsung atau tidak langsung dari `java.lang.Object` (kecuali `Object` itu sendiri). Karena itu, object memiliki method seperti `toString()`, `equals()`, dan `hashCode()`.

## 🖨️ `toString()`

Tanpa override, hasilnya berupa nama class, tanda `@`, dan sebuah kode heksadesimal. Override agar informasinya mudah dibaca.

```java
class Buku {
    private final String judul;

    Buku(String judul) {
        this.judul = judul;
    }

    @Override
    public String toString() {
        return "Buku: " + judul;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Buku("Belajar Java")); // memanggil toString()
    }
}
```

📌 Output:
```text
Buku: Belajar Java
```

## ⚖️ `==` dan `equals()`

* `==` pada reference type memeriksa apakah keduanya object yang **sama**.
* `equals()` bawaan `Object` juga membandingkan identitas.
* Override `equals()` jika dua object berbeda perlu dianggap **setara** berdasarkan datanya.

## #️⃣ Kontrak `equals()` dan `hashCode()`

Jika dua object setara menurut `equals()`, keduanya **harus** menghasilkan `hashCode()` yang sama. Kebalikannya tidak wajib: hash yang sama belum berarti object setara. Karena itu, override keduanya bersama.

```java
import java.util.HashSet;
import java.util.Objects;

class Mahasiswa {
    private final String nim;

    Mahasiswa(String nim) {
        this.nim = nim;
    }

    @Override
    public boolean equals(Object lain) {
        if (this == lain) {
            return true;
        }
        if (!(lain instanceof Mahasiswa mahasiswa)) {
            return false;
        }
        return Objects.equals(nim, mahasiswa.nim);
    }

    @Override
    public int hashCode() {
        return Objects.hash(nim);
    }
}

public class Main {
    public static void main(String[] args) {
        Mahasiswa a = new Mahasiswa("M001");
        Mahasiswa b = new Mahasiswa("M001");

        System.out.println(a == b);
        System.out.println(a.equals(b));

        HashSet<Mahasiswa> data = new HashSet<>();
        data.add(a);
        data.add(b);
        System.out.println(data.size());
    }
}
```

📌 Output:
```text
false
true
1
```

`HashSet` adalah kumpulan yang tidak menyimpan elemen setara dua kali. Bahasan lengkapnya ada di seri Java Collection.

## ⚠️ Kesalahan Umum

* Menulis `equals(Mahasiswa lain)`. Itu **overloading**, bukan overriding. Parameternya harus `Object`.
* Meng-override `equals()` tanpa `hashCode()`.
* Memakai data yang berubah-ubah untuk menghitung hash, lalu mengubahnya saat object tersimpan di `HashSet`.

## Latihan

1. Tambahkan `toString()` pada class `Mahasiswa`.
2. Hapus `hashCode()` pada contoh, lalu amati ukuran `HashSet`.

## 🎯 Ringkasan

Override `toString()` agar object mudah dibaca. Jika meng-override `equals()`, override juga `hashCode()`.
