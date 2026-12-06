---
sidebar_position: 22
title: 'Binary Search Collection'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai `Collections.binarySearch` dengan benar.
:::

Pencarian seperti `contains` dan `indexOf` pada `List` memeriksa data satu per satu (*sequential search*). **Binary search** lebih efisien untuk list besar dengan akses indeks cepat seperti `ArrayList`, tetapi **data harus sudah terurut**. Di Java, tersedia `Collections.binarySearch`.

:::danger
Jika list **belum terurut**, hasil `binarySearch` **tidak dapat dipercaya**. Data yang ada pun dapat dilaporkan tidak ditemukan. List juga harus diurutkan dengan **aturan yang sama** dengan comparator yang dipakai saat mencari.
:::

:::info
:thinking: Untuk selanjutnya pelajari terlebih dahulu binarysearch

:link: https://www.geeksforgeeks.org/collections-binarysearch-java-examples/
:::

Contoh:

```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> lists = new ArrayList<>(List.of(10, 40, 60, 20, 50, 90));

        // 1. urutkan dulu
        Collections.sort(lists);
        System.out.println(lists);
        System.out.println("20 ditemukan pada index ke: " + Collections.binarySearch(lists, 20));

        // 2. urutan menurun: comparator yang sama untuk sort dan search
        Comparator<Integer> menurun = Collections.reverseOrder();
        lists.sort(menurun);
        System.out.println(lists);
        System.out.println("20 ditemukan pada index ke: "
                + Collections.binarySearch(lists, 20, menurun));

        // 3. data yang tidak ada
        Collections.sort(lists);
        int hasil = Collections.binarySearch(lists, 45);
        System.out.println("Hasil cari 45: " + hasil);
        System.out.println("Posisi sisip : " + (-hasil - 1));
    }
}
```

📌 Output:

```text
[10, 20, 40, 50, 60, 90]
20 ditemukan pada index ke: 1
[90, 60, 50, 40, 20, 10]
20 ditemukan pada index ke: 4
Hasil cari 45: -4
Posisi sisip : 3
```

## Arti Nilai Negatif

Jika data tidak ditemukan, hasilnya adalah `-(posisi sisip) - 1`. **Posisi sisip** adalah indeks tempat data tersebut harus dimasukkan agar list tetap terurut. Pada contoh, `45` harus berada di indeks 3.

Jika ada beberapa elemen yang sama, indeks yang dikembalikan tidak dijamin merupakan kemunculan pertama.

## Latihan

1. Sisipkan angka baru ke list terurut memakai posisi sisip.
2. Jalankan `binarySearch` sebelum dan sesudah `sort`, lalu bandingkan.

## Ringkasan

Urutkan data lebih dulu, gunakan aturan urutan yang sama saat mencari, dan pahami arti nilai negatif.
