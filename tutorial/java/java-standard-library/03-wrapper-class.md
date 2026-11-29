---
sidebar_position: 4
title: 'Wrapper Class'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai wrapper class, mengubah teks menjadi angka, dan menghindari jebakan autoboxing.
:::

## 📌 Pengertian

Setiap tipe primitif memiliki **wrapper class**, yaitu versi object-nya di package `java.lang`.

| Primitif | Wrapper |
| --- | --- |
| `byte` | `Byte` |
| `short` | `Short` |
| `int` | `Integer` |
| `long` | `Long` |
| `float` | `Float` |
| `double` | `Double` |
| `char` | `Character` |
| `boolean` | `Boolean` |

Wrapper diperlukan saat butuh object, misalnya `List<Integer>`, karena [generic](/java/java-generic) tidak menerima tipe primitif.

## 📦 Autoboxing dan Unboxing

Java mengubah primitif menjadi wrapper (**autoboxing**) dan sebaliknya (**unboxing**) secara otomatis.

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> nilai = new ArrayList<>();
        nilai.add(80);              // autoboxing
        nilai.add(90);

        int total = 0;
        for (int n : nilai) {       // unboxing
            total += n;
        }
        System.out.println(total);
    }
}
```

📌 Output:

```text
170
```

## 🔤 Teks Menjadi Angka

| Method | Hasil |
| --- | --- |
| `Integer.parseInt("25")` | primitif `int` |
| `Integer.valueOf("25")` | object `Integer` |
| `Double.parseDouble("3.5")` | primitif `double` |
| `Boolean.parseBoolean("true")` | primitif `boolean` |

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(Integer.parseInt("25") + 5);
        System.out.println(Double.parseDouble("3.5") * 2);
        System.out.println(Boolean.parseBoolean("TRUE"));
        System.out.println(Boolean.parseBoolean("ya"));

        try {
            Integer.parseInt("dua puluh");
        } catch (NumberFormatException e) {
            System.out.println(e.getMessage());
        }
    }
}
```

📌 Output:

```text
30
7.0
true
false
For input string: "dua puluh"
```

:::note
`Boolean.parseBoolean` tidak melempar exception. Hasilnya `true` hanya jika teksnya `"true"`, tanpa membedakan huruf besar dan kecil. Teks lain menghasilkan `false`.
:::

## 🧰 Utilitas Lain

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(Integer.MAX_VALUE);
        System.out.println(Integer.MIN_VALUE);
        System.out.println(Integer.toBinaryString(10));
        System.out.println(Integer.toHexString(255));
        System.out.println(Integer.parseInt("1010", 2));
        System.out.println(Integer.compare(5, 9));
        System.out.println(Character.isDigit('7'));
        System.out.println(Character.isLetter('7'));
        System.out.println(Character.toUpperCase('j'));
    }
}
```

📌 Output:

```text
2147483647
-2147483648
1010
ff
10
-1
true
false
J
```

## 🪤 Jebakan Wrapper

### `==` Membandingkan Referensi

```java
public class Main {
    public static void main(String[] args) {
        Integer a = 127;
        Integer b = 127;
        Integer c = 1000;
        Integer d = 1000;

        System.out.println(a == b);
        System.out.println(c == d);
        System.out.println(c.equals(d));
    }
}
```

📌 Output:

```text
true
false
true
```

Java wajib menyimpan *cache* object `Integer` untuk nilai **-128 sampai 127** saat autoboxing. Di luar rentang itu, `==` tidak dapat diandalkan. Hasil `c == d` di atas diperoleh dengan pengaturan JVM bawaan. **Bandingkan nilai wrapper dengan `equals()`.**

### Unboxing `null`

```java
public class Main {
    public static void main(String[] args) {
        Integer stok = null;
        try {
            int jumlah = stok;
            System.out.println(jumlah);
        } catch (NullPointerException e) {
            System.out.println("Tidak bisa unboxing null");
        }
    }
}
```

📌 Output:

```text
Tidak bisa unboxing null
```

## ⚠️ Kesalahan Umum

* Memakai `==` untuk membandingkan dua wrapper.
* Memakai wrapper untuk variabel penghitung di dalam loop besar. Autoboxing berulang membuat object yang tidak diperlukan.
* Mengubah input pengguna menjadi angka tanpa menangani `NumberFormatException`.

## Latihan

1. Jumlahkan angka dari teks `"10,20,30"`.
2. Buat method yang mengembalikan nilai bawaan jika sebuah teks bukan angka.

## 🎯 Ringkasan

Wrapper class menjembatani tipe primitif dan object. Gunakan `parseXxx` untuk konversi teks, `equals()` untuk membandingkan nilai, dan waspadai `null`.
