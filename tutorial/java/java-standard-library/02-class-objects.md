---
sidebar_position: 3
title: 'Utilitas Class Objects'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai `java.util.Objects` untuk menangani `null`, membandingkan object, dan memvalidasi argumen.
:::

## 📌 Pengertian

`java.util.Objects` berisi **static method** untuk bekerja dengan object. Jangan tertukar dengan [class `Object`](/java/java-oop/class-object-java), yaitu induk semua class.

## ⚖️ Membandingkan dengan Aman

Memanggil `a.equals(b)` saat `a` bernilai `null` menghasilkan `NullPointerException`. `Objects.equals(a, b)` aman untuk keduanya.

```java
import java.util.Objects;

public class Main {
    public static void main(String[] args) {
        String a = null;
        String b = "Java";

        System.out.println(Objects.equals(a, b));
        System.out.println(Objects.equals(a, null));
        System.out.println(Objects.equals(b, "Java"));

        System.out.println(Objects.isNull(a));
        System.out.println(Objects.nonNull(b));
    }
}
```

📌 Output:

```text
false
true
true
true
true
```

## 🛟 Nilai Pengganti untuk `null`

```java
import java.util.Objects;

public class Main {
    public static void main(String[] args) {
        String nama = null;

        System.out.println(Objects.toString(nama));
        System.out.println(Objects.toString(nama, "Tanpa nama"));
        System.out.println(Objects.requireNonNullElse(nama, "Anonim"));
        System.out.println(Objects.requireNonNullElseGet(nama, () -> "Tamu"));
    }
}
```

📌 Output:

```text
null
Tanpa nama
Anonim
Tamu
```

`requireNonNullElseGet` hanya menjalankan lambda saat nilainya `null`. Gunakan method ini jika membuat nilai penggantinya cukup mahal.

## 🚧 Memvalidasi Argumen

`Objects.requireNonNull` membuat program gagal **sejak awal** dengan pesan yang jelas, bukan gagal belakangan di tempat yang membingungkan.

```java
import java.util.Objects;

public class Main {
    static class Buku {
        private final String judul;

        Buku(String judul) {
            this.judul = Objects.requireNonNull(judul, "judul wajib diisi");
        }
    }

    public static void main(String[] args) {
        try {
            new Buku(null);
        } catch (NullPointerException e) {
            System.out.println(e.getMessage());
        }

        try {
            Objects.checkIndex(5, 3);
        } catch (IndexOutOfBoundsException e) {
            System.out.println(e.getMessage());
        }
    }
}
```

📌 Output:

```text
judul wajib diisi
Index 5 out of bounds for length 3
```

## #️⃣ `hash` dan `hashCode`

```java
import java.util.Objects;

public class Main {
    public static void main(String[] args) {
        System.out.println(Objects.hashCode(null));
        System.out.println(Objects.hash("Budi", 20) == Objects.hash("Budi", 20));
    }
}
```

📌 Output:

```text
0
true
```

`Objects.hash(...)` praktis untuk meng-*override* `hashCode()`. Field yang dipakai harus selaras dengan field pada `equals()`.

## ⚠️ Kesalahan Umum

* Menulis `Objects.requireNonNull(x)` tanpa pesan pada constructor dengan banyak parameter, sehingga penyebabnya lebih sulit dicari.
* Menutupi semua `null` dengan nilai pengganti, padahal `null` tersebut menandakan bug.
* Memakai `Objects.hash` untuk menyimpan password. Method ini bukan fungsi hash kriptografi.

## Latihan

1. Buat class `Produk` yang menolak nama `null`.
2. Override `equals()` dan `hashCode()` pada `Produk` memakai class `Objects`.

## 🎯 Ringkasan

`Objects` membantu menangani `null` secara jelas: bandingkan dengan `equals`, beri nilai pengganti dengan `requireNonNullElse`, dan validasi dengan `requireNonNull`.
