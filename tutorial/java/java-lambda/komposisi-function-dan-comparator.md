---
sidebar_position: 6
title: 'Komposisi Function dan Comparator'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menggabungkan lambda kecil menjadi perilaku yang lebih lengkap.
:::

Beberapa functional interface memiliki **default method** untuk menggabungkan lambda.

## `andThen` dan `compose`

| Method | Urutan eksekusi |
| --- | --- |
| `f.andThen(g)` | `f` dulu, lalu `g` |
| `f.compose(g)` | `g` dulu, lalu `f` |

```java
import java.util.function.Consumer;
import java.util.function.Function;

public class Main {
    public static void main(String[] args) {
        Function<Integer, Integer> tambahDua = n -> n + 2;
        Function<Integer, Integer> kaliTiga = n -> n * 3;

        System.out.println(tambahDua.andThen(kaliTiga).apply(5));
        System.out.println(tambahDua.compose(kaliTiga).apply(5));

        Consumer<String> cetak = s -> System.out.println("Nilai: " + s);
        Consumer<String> panjang = s -> System.out.println("Panjang: " + s.length());
        cetak.andThen(panjang).accept("Java");
    }
}
```

📌 Output:

```text
21
17
Nilai: Java
Panjang: 4
```

## `and`, `or`, dan `negate`

`Predicate` dapat digabungkan secara logika.

```java
import java.util.List;
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        Predicate<Integer> genap = n -> n % 2 == 0;
        Predicate<Integer> besar = n -> n > 10;

        List<Integer> angka = List.of(4, 7, 12, 15);

        for (Integer n : angka) {
            System.out.println(n
                    + " and=" + genap.and(besar).test(n)
                    + " or=" + genap.or(besar).test(n)
                    + " negate=" + genap.negate().test(n));
        }

        Predicate<String> kosong = String::isBlank;
        System.out.println(Predicate.not(kosong).test("Java"));
    }
}
```

📌 Output:

```text
4 and=false or=true negate=false
7 and=false or=false negate=true
12 and=true or=true negate=false
15 and=false or=true negate=true
true
```

`Predicate.not` tersedia sejak Java 11 dan praktis dipakai bersama method reference.

## `Comparator`

`Comparator<T>` adalah functional interface, sehingga dapat ditulis dengan lambda. Namun, method bantuannya biasanya lebih mudah dibaca.

```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Main {
    record Siswa(String nama, String kelas, int nilai) {}

    public static void main(String[] args) {
        List<Siswa> siswa = new ArrayList<>(List.of(
                new Siswa("Budi", "B", 80),
                new Siswa("Ade", "A", 90),
                new Siswa("Rani", "A", 75),
                new Siswa("Eka", "B", 80)));

        // lambda biasa
        siswa.sort((a, b) -> Integer.compare(a.nilai(), b.nilai()));
        siswa.forEach(System.out::println);

        System.out.println("--- kelas, lalu nilai tertinggi, lalu nama");
        siswa.sort(Comparator.comparing(Siswa::kelas)
                .thenComparing(Siswa::nilai, Comparator.reverseOrder())
                .thenComparing(Siswa::nama));
        siswa.forEach(System.out::println);
    }
}
```

📌 Output:

```text
Siswa[nama=Rani, kelas=A, nilai=75]
Siswa[nama=Budi, kelas=B, nilai=80]
Siswa[nama=Eka, kelas=B, nilai=80]
Siswa[nama=Ade, kelas=A, nilai=90]
--- kelas, lalu nilai tertinggi, lalu nama
Siswa[nama=Ade, kelas=A, nilai=90]
Siswa[nama=Rani, kelas=A, nilai=75]
Siswa[nama=Budi, kelas=B, nilai=80]
Siswa[nama=Eka, kelas=B, nilai=80]
```

| Method | Kegunaan |
| --- | --- |
| `Comparator.comparing(kunci)` | Membandingkan berdasarkan nilai yang diambil dari object |
| `comparingInt`, `comparingLong`, `comparingDouble` | Versi untuk kunci primitif |
| `thenComparing` | Pembanding lanjutan jika hasil sebelumnya sama |
| `reversed()` | Membalik **seluruh** comparator sebelum titik tersebut |
| `Comparator.reverseOrder()` | Urutan bawaan yang dibalik |
| `nullsFirst`, `nullsLast` | Mengatur posisi `null` |

:::tip
Hindari membandingkan dengan pengurangan seperti `a.nilai() - b.nilai()`. Untuk nilai yang sangat besar atau negatif, hasilnya dapat *overflow*. Gunakan `Integer.compare`.
:::

Penjelasan dasarnya ada di [Java Comparator](/blog/java-comparator-interface).

## Latihan

1. Buat tiga `Function<String, String>` untuk membersihkan teks, lalu gabungkan dengan `andThen`.
2. Urutkan daftar produk berdasarkan harga termurah, lalu nama.

## Ringkasan

Gunakan `andThen` dan `compose` untuk merangkai function, `and`, `or`, dan `negate` untuk predicate, serta `thenComparing` untuk urutan bertingkat.
