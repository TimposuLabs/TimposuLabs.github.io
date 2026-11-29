---
sidebar_position: 11
title: 'Java NavigableSet'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu mencari elemen terdekat dengan method navigasi.
:::

`NavigableSet` adalah turunan dari `SortedSet`. `NavigableSet` menambah method-method untuk melakukan navigasi pencarian element, seperti mencari elemen yang lebih besar dari, kurang dari, membalikkan urutan set, dan lain-lain.

Berikut method-method dalam interface `NavigableSet`:

![](/img/java/navigableset.png)

Contoh:

```java
import java.util.Collections;
import java.util.NavigableSet;
import java.util.Set;
import java.util.TreeSet;

public class DemoNavigableSet {

	public static void main(String[] args) {
		
		NavigableSet<String> persons = new TreeSet<String>();
		persons.addAll(Set.of("Ucup", "Azwar", "Munir", "Ketut", "Eta", "Gunawan"));
		
		System.out.println("Data Person:");
		printOut(persons);
		
		System.out.println("Reverse Person:");
		printOut(persons.descendingSet());
		
		System.out.println("Tail Set dari Ketut:");
		printOut(persons.tailSet("Ketut", true)); // inclusive true jika nama sort pengembalian dimulai dari endpoint dalam hal ini"Ketut" akan disertakan dalam tampilan yang dikembalikan
				
	}
	
	static void printOut(NavigableSet<String> persons) {
		for(var p : persons) {
			System.out.println(p);
		}
	}

}
```

📌 Output:

```text
Data Person:
Azwar
Eta
Gunawan
Ketut
Munir
Ucup
Reverse Person:
Ucup
Munir
Ketut
Gunawan
Eta
Azwar
Tail Set dari Ketut:
Ketut
Munir
Ucup
```


## Immutable NavigableSet

```java
// Immutable NavigableSet
NavigableSet<String> personsImmutable = Collections.unmodifiableNavigableSet(persons);
personsImmutable.add("Budi"); // Error

// Membuat Collection Menjadi Kosong
personsImmutable = Collections.emptyNavigableSet();
```

## Method Navigasi

| Method | Mengembalikan |
| --- | --- |
| `lower(x)` | Elemen terbesar yang **kurang dari** `x` |
| `floor(x)` | Elemen terbesar yang **kurang dari atau sama dengan** `x` |
| `ceiling(x)` | Elemen terkecil yang **lebih dari atau sama dengan** `x` |
| `higher(x)` | Elemen terkecil yang **lebih dari** `x` |
| `pollFirst()`, `pollLast()` | Mengambil sekaligus menghapus elemen ujung |

Jika tidak ada elemen yang memenuhi, hasilnya `null`.

```java
import java.util.List;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        var angka = new TreeSet<>(List.of(10, 20, 30, 40));

        System.out.println(angka.lower(20));
        System.out.println(angka.floor(20));
        System.out.println(angka.ceiling(25));
        System.out.println(angka.higher(40));
        System.out.println(angka.headSet(30, false));
        System.out.println(angka.subSet(20, true, 40, false));
        System.out.println(angka.pollFirst());
        System.out.println(angka);
    }
}
```

📌 Output:

```text
10
20
30
null
[10, 20]
[20, 30]
10
[20, 30, 40]
```

## Latihan

1. Cari jadwal terdekat setelah pukul tertentu dari sebuah `NavigableSet` berisi `LocalTime`.
2. Bandingkan hasil `headSet(30, true)` dan `headSet(30, false)`.

## Ringkasan

`NavigableSet` menambahkan operasi pencarian elemen terdekat dan tampilan sebagian data.
