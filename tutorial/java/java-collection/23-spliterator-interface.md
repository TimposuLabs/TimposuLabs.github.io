---
sidebar_position: 26
title: 'Spliterator Interface'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membagi data collection dengan `Spliterator`.
:::

Spliterator adalah interface yang bisa digunakan untuk melakukan partisi data collection. Biasanya ini digunakan ketika kita akan memproses collection dalam jumlah besar, lalu agar lebih cepat di split menjadi beberapa dan diproses secara paralel agar lebih cepat. Penggunaan Spliterator biasanya erat kaitannya dengan Java Thread atau Java Concurrency, namun di  materi ini kita tidak akan membahas tentang itu, lebih fokus ke Spliterator

Contoh:

```java
import java.util.List;
import java.util.Spliterator;
import java.util.function.Consumer;

public class DemoSpliteratorInterface {
	
	public static void main(String[] args) {
		List<String> names = List.of("Ade", "Recky", "Vivin", "Restu", "Dandy", "Komang");
		
		Spliterator<String> spliterator1 = names.spliterator();
		Spliterator<String> spliterator2 = spliterator1.trySplit();
		Spliterator<String> spliterator3 = spliterator2.trySplit();
		
		System.out.println(spliterator1.estimateSize());
		System.out.println(spliterator2.estimateSize());
		System.out.println(spliterator3.estimateSize());

		// iterasi dengan forEachRemaining
		System.out.println("Split 1");
		spliterator1.forEachRemaining(new Consumer<String>() {
			@Override
			public void accept(String value) {
				System.out.println(value);
			}
		});
		
		System.out.println("Split 2");
		spliterator2.forEachRemaining(new Consumer<String>() {
			@Override
			public void accept(String value) {
				System.out.println(value);
			}
		});	
	}
}
```

Output:

```
3
2
1
Split 1
Restu
Dandy
Komang
Split 2
Recky
Vivin
```

Bagian milik `spliterator3` berisi `Ade` dan tidak dicetak pada contoh ini. `estimateSize` adalah perkiraan; untuk list pada contoh ini, nilainya tepat.


Spliterator cocok untuk memproses collection berisi banyak elemen. Misalnya, collection berisi satu juta elemen dapat dipecah berulang kali dengan `trySplit`, lalu setiap bagian diproses secara paralel. `trySplit` **tidak menjamin** semua bagian berukuran sama, dan dapat mengembalikan `null` jika data tidak dapat dibagi lagi.

:::info
Spliterator sering digunakan pada Java Multi Thread
:::

## Latihan

1. Cetak juga isi `spliterator3`.
2. Gunakan `tryAdvance` untuk memproses satu elemen.

## Ringkasan

`Spliterator` dapat melakukan iterasi sekaligus membagi data, dan menjadi dasar pemrosesan paralel pada Stream.
