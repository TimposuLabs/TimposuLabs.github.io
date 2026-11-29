---
sidebar_position: 3
title: 'Lambda Parameter'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menulis lambda dengan berbagai bentuk parameter dan isi.
:::

Pada tutorial sebelumnya kita sudah membuat Lambda pertama, pada tutorial kali ini kita akan membuat Lambda dengan parameter method `String action(String message)`.

## Function Interface

Membuat Function Interface dengan parameter method `String action(String message)`:

```java
@FunctionalInterface
interface SimpleActionParameter {

    String action(String message);

}
```

## Menggunakan Lambda

Interface functional di atas dapat digunakan menggunakan lambda seperti di bawah ini:

```java
// menggunakan Lambda dengan menuliskan type parameter
SimpleActionParameter actionParameter1 = (String message) -> {
    return "Message 1: " + message;
};

```

Penulisan ekspresi lambda di atas dapat di variasikan seperti contoh di bawah ini:

```java
@FunctionalInterface
interface SimpleActionParameter {

    String action(String message);

}

public class DemoLambdaParameter {
    public static void main(String[] args) {

        // menggunakan Lambda dengan menuliskan type parameter
        SimpleActionParameter actionParameter1 = (String message) -> {
            return "Message 1: " + message;
        };

        System.out.println(actionParameter1.action("Salam dari lambda parameter 1"));

        // menggunakan Lambda tanpa menuliskan type parameter
        SimpleActionParameter actionParameter2 = (message) -> {
            return "Message 2: " + message;
        };

        System.out.println(actionParameter2.action("Salam dari lambda parameter 2"));

        // Lambda tanpa blok: jika block dalam 1 line
        SimpleActionParameter actionParameter3 = (String message) -> "Message 3: " + message;
        SimpleActionParameter actionParameter4 = (message) -> "Message 4: " + message;
        SimpleActionParameter actionParameter5 = message -> "Message 5: " + message;

        System.out.println(actionParameter3.action("Salam dari lambda parameter 3"));
        System.out.println(actionParameter4.action("Salam dari lambda parameter 4"));
        System.out.println(actionParameter5.action("Salam dari lambda parameter 5"));
    }
}
```

📌 Output:

```text
Message 1: Salam dari lambda parameter 1
Message 2: Salam dari lambda parameter 2
Message 3: Salam dari lambda parameter 3
Message 4: Salam dari lambda parameter 4
Message 5: Salam dari lambda parameter 5
```


Contoh Lain:

```java
@FunctionalInterface
interface Kotak {
    int hitung(int x);
}

public class DemoLambda {
    public static void main(String[] args) {
        int nilai = 10;

        // membuat lambda expression sesuai dengan yang didefinisikan pada method hitung 
        Kotak kotak = (int x) -> x * x;

        var hitung = kotak.hitung(nilai);
        System.out.println(hitung);
    }
}
```

📌 Output:

```text
100
```

## Aturan Penulisan Parameter

| Bentuk | Contoh |
| --- | --- |
| Tanpa parameter | `() -> "Halo"` |
| Satu parameter tanpa tipe | `x -> x * x` |
| Satu parameter dengan tipe | `(int x) -> x * x` |
| Beberapa parameter | `(a, b) -> a + b` |
| Memakai `var` (Java 11) | `(var a, var b) -> a + b` |

* Kurung `()` boleh dihilangkan hanya jika ada **tepat satu** parameter **tanpa** tipe dan tanpa `var`.
* Tipe harus ditulis untuk **semua** parameter atau tidak sama sekali. Bentuk `var` juga tidak boleh dicampur.

## Aturan Isi Lambda

| Bentuk isi | Aturan |
| --- | --- |
| Satu ekspresi | Tanpa `{}` dan tanpa `return`; nilai ekspresi menjadi hasilnya |
| Blok `{}` | Dapat berisi beberapa pernyataan; wajib `return` jika method mengembalikan nilai |

```java
public class Main {
    @FunctionalInterface
    interface Operasi {
        int hitung(int a, int b);
    }

    public static void main(String[] args) {
        Operasi tambah = (a, b) -> a + b;
        Operasi kali = (int a, int b) -> a * b;
        Operasi kurang = (var a, var b) -> a - b;
        Operasi terbesar = (a, b) -> {
            if (a > b) {
                return a;
            }
            return b;
        };

        System.out.println(tambah.hitung(6, 4));
        System.out.println(kali.hitung(6, 4));
        System.out.println(kurang.hitung(6, 4));
        System.out.println(terbesar.hitung(6, 4));
    }
}
```

📌 Output:

```text
10
24
2
6
```

## Latihan

1. Buat `Operasi` untuk sisa bagi.
2. Coba tulis `(int a, b) -> a + b`, lalu baca pesan compiler-nya.

## Ringkasan

Tipe parameter biasanya dapat disimpulkan. Isi berupa satu ekspresi tidak memerlukan `return`, sedangkan blok memerlukannya jika ada nilai kembalian.
