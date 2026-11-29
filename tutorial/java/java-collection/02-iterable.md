---
sidebar_position: 2
title: 'Java Iterable'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu melakukan iterasi dengan *for-each* dan `Iterator`.
:::

Interface `Iterable` adalah interface yang merepresentasikan kumpulan objek/elemen yang dapat diulang/iterable, atau dengan kata lain `Iterable` dapat mengembalikan elemen-elemennya satu per satu. Class yang mengimplementasikan interface ini dapat mengulang/iterable elemen-elemennya. Interface `Collection` adalah turunan dari interface `Iterable`.

Contoh:

```java
import java.util.Iterator;
import java.util.List;

public class DemoIterable {

    public static void main(String[] args) {

        Iterable<String> names = List.of("Ucup", "Ade", "Recky");

        for (String name : names) {
            System.out.println(name);
        }

    }
}
```

📌 Output:

```text
Ucup
Ade
Recky
```


Interface `Iterable` memiliki method `Iterator<T> iterator();`. Perulangan *for-each* pada sebuah `Iterable` sebenarnya bekerja menggunakan `Iterator` yang dikembalikan method tersebut. Interface `Iterator` sudah ada sejak Java 1.2, sedangkan `Iterable` dan *for-each* ditambahkan pada Java 5. Kita juga dapat memakai `Iterator` secara langsung:

```java
Iterable<String> names = List.of("Ucup", "Ade", "Recky");

/**
 * Menggunakan Iterator secara langsung
 */
System.out.println("\nMENGGUNAKAN ITERATOR");

Iterator<String> iterator = names.iterator();

while (iterator.hasNext()) {
    System.out.println(iterator.next());
}
```

## Latihan

1. Buat `Iterator` untuk menampilkan tiga angka.
2. Apa yang terjadi jika `next()` dipanggil setelah data habis?

## Ringkasan

`Iterable` memungkinkan sebuah object dipakai pada *for-each*. Di baliknya, perulangan itu memakai `Iterator`.
