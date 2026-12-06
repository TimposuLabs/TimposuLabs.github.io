---
sidebar_position: 21
title: 'Sorting Collection'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu mengurutkan list dengan urutan bawaan maupun comparator.
:::

`Sorting` atau pengurutan adalah algoritma yang sering kita gunakan, dan Java sudah menyediakannya. :warning: Pengurutan **di tempat** dengan `Collections.sort` atau `List.sort` berlaku untuk `List`. `TreeSet` dan `TreeMap` sudah menjaga urutannya sendiri. Data dari collection lain dapat disalin ke `List` terlebih dahulu.

## Sorting pada List

| Method | Keterangan |
| --- | --- |
| `Collections.sort(list)` | Mengurutkan list dengan comparable bawaan element |
| `Collections.sort(list, comparator)` | Mengurutkan list dengan comparator |

Contoh:

```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

// Sort hanya bisa di List
public class DemoSortCollection {
	
	public static void main(String[] args) {
		List<String> names = new ArrayList<String>();		
		names.addAll(List.of("Rani", "Endang", "Upik", "Mike"));
		
		// Contoh sort
		Collections.sort(names);
		
		for (var name : names) {
			System.out.println(name);
		}
		
		System.out.println();
		
		// Contoh sort with comparator
		Collections.sort(names, new MyComparator());
		
		for (var name : names) {
			System.out.println(name);
		}
	}
	
	static class MyComparator implements Comparator<String> {

		// reverse sort
		@Override
		public int compare(String o1, String o2) {
			return o2.compareTo(o1);
		}
		
	}

}
```

Output:

```
Endang
Mike
Rani
Upik

Upik
Rani
Mike
Endang
```

## `List.sort`

Sejak Java 8, `List` memiliki method `sort`. Argumen `null` berarti urutan bawaan.

```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Set<String> sumber = new HashSet<>(List.of("Rani", "Endang", "Upik", "Mike"));
        List<String> names = new ArrayList<>(sumber);

        names.sort(null);
        System.out.println(names);

        names.sort(Comparator.reverseOrder());
        System.out.println(names);

        names.sort(Comparator.comparingInt(String::length)
                .thenComparing(Comparator.naturalOrder()));
        System.out.println(names);
    }
}
```

📌 Output:

```text
[Endang, Mike, Rani, Upik]
[Upik, Rani, Mike, Endang]
[Mike, Rani, Upik, Endang]
```

Pengurutan list di Java bersifat **stabil**: elemen yang dianggap setara tetap pada urutan relatifnya.

## Latihan

1. Urutkan daftar produk berdasarkan harga, lalu nama.
2. Apa yang terjadi jika `sort` dipanggil pada hasil `List.of`?

## Ringkasan

Gunakan `List.sort` atau `Collections.sort`, dengan comparator jika memerlukan urutan khusus.
