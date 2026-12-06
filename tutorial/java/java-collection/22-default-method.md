---
sidebar_position: 25
title: 'Default Method'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai default method pada collection dan map.
:::

Di Java 8 ada fitur bernama Default Method, dimana kita bisa menambahkan konkrit method di interface. Fitur ini banyak sekali digunakan di Java Collection, karena kita tahu semua collection di Java memiliki kontrak interface, sehingga dengan mudah di Java bisa meng-improve kemampuan semua collection hanya dengan menambahkan default method di interface collection-nya.

## Default Method di Collection

| Default Method | Interface | Keterangan |
| --- | --- | --- |
| `forEach(consumer)` | `Iterable` | Melakukan iterasi seluruh data |
| `removeIf(predicate)` | `Collection` | Menghapus data yang memenuhi syarat |
| `replaceAll(operator)` | `List` | Mengubah seluruh data list |
| `sort(comparator)` | `List` | Mengurutkan list |

Contoh:

```java
import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;
import java.util.function.Predicate;
import java.util.function.UnaryOperator;

public class DemoDefaultMethod {

	public static void main(String[] args) {
		defaultMethodCollection();
	}

	private static void defaultMethodCollection() {
		List<Integer> numbers = new ArrayList<Integer>();

		for (int i = 1; i <= 10; i++) {
			numbers.add(i);
		}

		System.out.println(numbers);

		// replaceAll default method untuk melakukan replace value dalam elemen
		numbers.replaceAll(new UnaryOperator<Integer>() {

			@Override
			public Integer apply(Integer value) {
				return value * 10;
			}
		});

		System.out.println(numbers);

		/** Looping forEach **/
		// looping dengan forEach
		for (var number : numbers) {
			System.out.println(number);
		}

		// looping dengan forEach method consumer
		numbers.forEach(new Consumer<Integer>() {
			@Override
			public void accept(Integer value) {
				System.out.println("nilai ke: " + value);
			}
		});

		// looping dengan forEach method consumer dengan lambda
		numbers.forEach((value) -> System.out.println("Value ke: " + value));

		/** Remove If **/
		// remove if dengan removeIf() method
		numbers.removeIf(new Predicate<Integer>() {
			@Override
			public boolean test(Integer value) {
				return value > 80;
			}
		});

		// remove if dengan removeIf() method predicate dengan lambda
		numbers.removeIf(value -> value > 50);

		System.out.println(numbers);
	}
}
```

📌 Output:

```text
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
[10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
10
20
30
40
50
60
70
80
90
100
nilai ke: 10
nilai ke: 20
nilai ke: 30
nilai ke: 40
nilai ke: 50
nilai ke: 60
nilai ke: 70
nilai ke: 80
nilai ke: 90
nilai ke: 100
Value ke: 10
Value ke: 20
Value ke: 30
Value ke: 40
Value ke: 50
Value ke: 60
Value ke: 70
Value ke: 80
Value ke: 90
Value ke: 100
[10, 20, 30, 40, 50]
```


## Default Method di Map

| Default Method | Keterangan |
| --- | --- |
| `getOrDefault(key, defaultValue)` | Mengambil value, atau `defaultValue` jika key tidak ada |
| `forEach(biConsumer)` | Melakukan iterasi seluruh data key-value |
| `replaceAll(biFunction)` | Mengubah seluruh value |
| `putIfAbsent(key, value)` | Menyimpan jika key belum ada atau value-nya `null` |
| `remove(key, value)` | Menghapus jika pasangan key-value cocok |
| `replace(key, oldValue, newValue)` | Mengganti value jika value sekarang sama dengan `oldValue` |
| `computeIfAbsent(key, function)` | Mengisi value dari function jika belum ada |
| `computeIfPresent(key, biFunction)` | Menghitung ulang value jika sudah ada |
| `merge(key, value, biFunction)` | Menyimpan value, atau menggabungkannya dengan value lama |

Contoh penggunaan default method pada `Map`:

```java
Map<String, String> countrys = new HashMap<String, String>();
countrys.put("id", "Indonesia");
countrys.put("vn", "Vietnam");
countrys.put("th", "Thailand");
countrys.put("ph", "Philippines");

// menggunakan forEach default method
countrys.forEach(new BiConsumer<String, String>() {
	@Override
	public void accept(String k, String v) {
		System.out.println("Key: " + k + ", value: " + v);				
	}
});

// menggunakan forEach default method dengan lambda
countrys.forEach((k, v) -> System.out.println("Key: " + k + ", value: " + v));
```

## `computeIfAbsent` untuk Pengelompokan

```java
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Map<Character, List<String>> kelompok = new TreeMap<>();

        for (String nama : List.of("Ade", "Budi", "Agus", "Bayu")) {
            kelompok.computeIfAbsent(nama.charAt(0), huruf -> new ArrayList<>()).add(nama);
        }

        System.out.println(kelompok);
    }
}
```

📌 Output:

```text
{A=[Ade, Agus], B=[Budi, Bayu]}
```

## Latihan

1. Hapus semua angka ganjil dengan `removeIf`.
2. Naikkan semua harga pada map sebesar 10% dengan `replaceAll`.

## Ringkasan

Default method menambahkan operasi siap pakai pada interface collection, terutama jika dipakai bersama lambda.
