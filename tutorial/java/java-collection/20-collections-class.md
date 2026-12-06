---
sidebar_position: 23
title: 'Collections Class'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai utility method pada class `Collections`.
:::

Collections adalah class yang berisikan utility static method untuk membantu kita menggunakan Java Collection. Di materi-materi sebelumnya kita sudah bahas beberapa, seperti membuat immutable collection misalnya. Namun sebenarnya masih ada banyak static method yang bisa kita gunakan di class Collections.

:::info
Baca dokumentasi lengkapnya untuk melihat daftar utility static method yang tersedia:

https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Collections.html
:::

## Beberapa static method Collections

 | Method | Keterangan |
|---|---|
|`void copy(listTo, listFrom)`|Menyalin elemen `listFrom` ke `listTo`; ukuran `listTo` harus minimal sama |
|`int frequency(collection, object)`|Mengambil berapa banyak element yang sama dengan object|
|`max(collection)` dan `max(collection, comparator)`|Mengambil element paling besar |
|`min(collection)` dan `min(collection, comparator)`|Mengambil element paling kecil |
|`void reverse(list)`|Membalikkan seluruh element di list|
|`void shuffle(list)`|Mengacak posisi element di list|
|`void swap(list, from, to)`|Menukar posisi from ke to di list|
|… dan masih banyak| 
 
Contoh:

```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class DemoCollectionsUtility {

	public static void main(String[] args) {
		List<String> citys = new ArrayList<String>();
		citys.addAll(List.of("Surabaya", "Makassar", "Palu", "Kendari", "Ternate"));
		
		System.out.println(citys);
		
		// Reverse
		Collections.reverse(citys);
		System.out.println(citys);		
		
		// Shuffle
		Collections.shuffle(citys);
		System.out.println(citys);				
	}
}
```

Output:

```
[Surabaya, Makassar, Palu, Kendari, Ternate]
[Ternate, Kendari, Palu, Makassar, Surabaya]
[Palu, Kendari, Ternate, Makassar, Surabaya]
```

Hasil `shuffle` bersifat acak, sehingga baris ketiga di komputer Anda dapat berbeda.


## Selengkapnya

Untuk dokumentasi lengkapnya silahkan kunjungi:

:link: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Collections.html

## `max`, `frequency`, `swap`, dan `copy`

```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> kota = new ArrayList<>(List.of("Palu", "Surabaya", "Palu", "Kendari"));

        System.out.println(Collections.max(kota));
        System.out.println(Collections.max(kota, Comparator.comparingInt(String::length)));
        System.out.println(Collections.min(kota));
        System.out.println(Collections.frequency(kota, "Palu"));

        Collections.swap(kota, 0, 3);
        System.out.println(kota);

        List<String> tujuan = new ArrayList<>(Collections.nCopies(5, "-"));
        Collections.copy(tujuan, kota);
        System.out.println(tujuan);
    }
}
```

📌 Output:

```text
Surabaya
Surabaya
Kendari
2
[Kendari, Surabaya, Palu, Palu]
[Kendari, Surabaya, Palu, Palu, -]
```

`new ArrayList<>(10)` hanya mengatur kapasitas, bukan ukuran. Karena itu, contoh di atas menyiapkan tujuan dengan `nCopies`. Jika sekadar ingin menyalin, `new ArrayList<>(sumber)` lebih sederhana.

## Latihan

1. Cari data terbanyak pada sebuah list dengan `frequency`.
2. Gunakan `shuffle` dengan `new Random(42)`, lalu jalankan dua kali.

## Ringkasan

`Collections` menyediakan static method untuk mengurutkan, mencari, menyalin, dan mengolah collection.
