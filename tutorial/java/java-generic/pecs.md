---
sidebar_position: 10
title: 'Java Generic PECS'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memilih antara `? extends`, `? super`, atau type parameter biasa.
:::

## Apa Itu PECS?

**PECS** adalah singkatan dari **Producer Extends, Consumer Super**. Lihat peran parameter **dari sudut pandang method**:

| Peran parameter | Artinya | Gunakan |
| --- | --- | --- |
| **Producer** | Method **mengambil** data darinya | `? extends T` |
| **Consumer** | Method **memasukkan** data ke dalamnya | `? super T` |
| **Keduanya** | Method mengambil dan memasukkan data bertipe `T` | `T` tanpa wildcard |

## Producer: `extends`

```java
import java.util.List;

public class Main {
    static double total(List<? extends Number> sumber) {
        double hasil = 0;
        for (Number angka : sumber) {
            hasil += angka.doubleValue();
        }
        return hasil;
    }

    public static void main(String[] args) {
        System.out.println(total(List.of(1, 2, 3)));
        System.out.println(total(List.of(1.5, 2.5)));
    }
}
```

📌 Output:

```text
6.0
4.0
```

`sumber` **menghasilkan** angka untuk method, sehingga menggunakan `extends`.

## Consumer: `super`

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    static void isiGenap(List<? super Integer> tujuan, int jumlah) {
        for (int i = 1; i <= jumlah; i++) {
            tujuan.add(i * 2);
        }
    }

    public static void main(String[] args) {
        List<Number> angka = new ArrayList<>();
        List<Object> objek = new ArrayList<>();
        objek.add("awal");

        isiGenap(angka, 3);
        isiGenap(objek, 2);

        System.out.println(angka);
        System.out.println(objek);
    }
}
```

📌 Output:

```text
[2, 4, 6]
[awal, 2, 4]
```

`tujuan` **menerima** `Integer` dari method, sehingga menggunakan `super`.

## Menggabungkan Keduanya

Method `salin` membaca dari `sumber` dan menulis ke `tujuan`.

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    static <T> void salin(List<? extends T> sumber, List<? super T> tujuan) {
        for (T item : sumber) {
            tujuan.add(item);
        }
    }

    public static void main(String[] args) {
        List<Integer> bulat = List.of(1, 2, 3);
        List<Number> angka = new ArrayList<>();
        angka.add(0.5);

        salin(bulat, angka);
        System.out.println(angka);
    }
}
```

📌 Output:

```text
[0.5, 1, 2, 3]
```

Seandainya kedua parameter ditulis `List<T>`, pemanggilan `salin(bulat, angka)` akan ditolak, karena `T` tidak dapat sekaligus `Integer` dan `Number`.

## Contoh dari Java

Pola ini dipakai di Standard Library. Method `Collections.copy` dideklarasikan seperti berikut:

```java
public static <T> void copy(List<? super T> dest, List<? extends T> src)
```

Perhatikan bahwa urutan parameternya adalah **tujuan lalu sumber**.

`Comparator` juga merupakan consumer, karena **menerima** elemen untuk dibandingkan. Itulah sebabnya `List.sort` menerima `Comparator<? super E>`. Akibatnya, comparator untuk supertipe dapat dipakai pada list subtipe.

```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        Comparator<Number> berdasarkanNilai = Comparator.comparingDouble(Number::doubleValue);

        List<Integer> angka = new ArrayList<>(List.of(30, 10, 20));
        angka.sort(berdasarkanNilai);

        System.out.println(angka);
    }
}
```

📌 Output:

```text
[10, 20, 30]
```

## Tipe Return

Hindari wildcard pada **tipe return** jika tipe yang lebih jelas dapat dipakai. Wildcard di return membuat pemanggil ikut berurusan dengan tipe yang tidak diketahui.

## Kesalahan Umum

* Menentukan producer atau consumer dari sudut pandang pemanggil, bukan method.
* Memakai `? extends` lalu mencoba memanggil `add`.
* Memakai wildcard padahal parameter dibaca **dan** ditulis dengan tipe yang sama.

## Latihan

1. Buat method `pindahkan` yang menyalin semua elemen, lalu mengosongkan sumbernya. Perhatikan bahwa `clear()` tetap dapat dipanggil melalui `? extends T`.
2. Buat method `maksimum` yang menerima `List<? extends T>` dan `Comparator<? super T>`.

## Ringkasan

Sumber data memakai `extends`, tujuan data memakai `super`, dan parameter yang dibaca sekaligus ditulis memakai `T`.
