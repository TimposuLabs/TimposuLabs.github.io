---
sidebar_position: 12
title: 'Java Queue'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai `Queue` dan membedakan antrian FIFO dari antrian berprioritas.
:::

`Queue` digunakan untuk menampung data yang menunggu diproses. Umumnya urutannya **FIFO** (*First In First Out*), tetapi tidak semua implementasinya demikian: `PriorityQueue` mengeluarkan data berdasarkan **prioritas**. Beberapa class konkrit yang umum adalah `ArrayDeque`, `PriorityQueue`, dan `LinkedList`.

 ![Queue](/img/java/queue-implementation.png)
 ___source:__ https://www.programiz.com/java-programming/queue_

 Interface `Queue` menyediakan beberapa method untuk menambahkan, menghapus, dan memeriksa elemen dalam antrian. Berikut ini adalah beberapa method yang paling umum digunakan:

* `add(element)`: Menambahkan elemen ke bagian belakang antrian. Jika berhasil akan mengembalikan nilai `true`. Jika gagal atau antrian penuh, akan menimbulkan exception.
* `offer(element)`: Menambahkan elemen ke bagian belakang antrian. Jika berhasil akan mengembalikan nilai `true`. Jika gagal atau antrian penuh, mengembalikan nilai `false`.
* `remove()`: Menghapus dan mengembalikan elemen di bagian depan antrian. Jika antrian kosong, akan menimbulkan exception.
* `poll()`: Menghapus dan mengembalikan elemen di bagian depan antrian. Jika antrian kosong, akan mengembalikan nilai `null`.
* `element()`: Mengembalikan elemen di bagian depan antrian tanpa menghapusnya. Jika antrian kosong, akan menimbulkan exception.
* `peek()`: Mengembalikan elemen di bagian depan antrian tanpa menghapusnya. Jika antrian kosong, akan mengembalikan nilai `null`.

Interface `Queue` diimplementasikan oleh beberapa class di Java, termasuk `LinkedList`, `ArrayDeque`, dan `PriorityQueue`. Masing-masing class ini menyediakan implementasi yang berbeda dari interface `Queue`, dengan karakteristik dan fitur kinerja yang berbeda.

![Queue](https://www.programiz.com/sites/tutorial2program/files/queue-interface.png)
___source:__ https://www.programiz.com/java-programming/queue_

 ### `ArrayDeque` vs `LinkedList` vs `PriorityQueue`
 
 * `ArrayDeque` = menggunakan array sebagai implementasi queue nya
 * `LinkedList` = menggunakan double linked list sebagai implementasi queue nya
 * `PriorityQueue` = menggunakan struktur *heap* berbasis array. Elemen terdepan ditentukan oleh `Comparable` atau `Comparator`.

Berikut Contoh penggunaan `Queue`:

```java
import java.util.ArrayDeque;
import java.util.PriorityQueue;
import java.util.Queue;

public class DemoQueue {
	
	public static void main(String[] args) {
		
//		Queue<String> names = new ArrayDeque<String>();
		Queue<String> names = new PriorityQueue<String>(); // mengurutkan data element dengan menggunakan comparator
		
		names.add("Ucup");
		names.add("Dika");
		names.add("Anton");
		names.add("Shena");
		
		for ( String next = names.poll(); next != null; next = names.poll() ) {
			System.out.println(next);
		}

		System.out.println(names.size());
	}

}
```

📌 Output:

```text
Anton
Dika
Shena
Ucup
0
```


## Lihat Juga

* https://docs.oracle.com/javase/8/docs/api/java/util/Queue.html
* https://www.geeksforgeeks.org/queue-interface-java/
* https://www.programiz.com/java-programming/queue

## Iterasi `PriorityQueue` Tidak Terurut

Hanya **elemen terdepan** yang dijamin sesuai prioritas. Mencetak atau melakukan iterasi **tidak** menjamin urutan. Untuk mendapatkan data secara berurutan, ambil satu per satu dengan `poll()`.

```java
import java.util.List;
import java.util.PriorityQueue;
import java.util.Queue;

public class Main {
    public static void main(String[] args) {
        Queue<Integer> angka = new PriorityQueue<>();
        angka.addAll(List.of(5, 1, 4, 2, 3));

        System.out.println("Dicetak : " + angka);

        System.out.print("Di-poll :");
        while (!angka.isEmpty()) {
            System.out.print(" " + angka.poll());
        }
        System.out.println();
    }
}
```

📌 Output:

```text
Dicetak : [1, 2, 4, 5, 3]
Di-poll : 1 2 3 4 5
```

`ArrayDeque` dan `PriorityQueue` menolak `null`. `LinkedList` menerimanya, tetapi `null` sebaiknya tidak dipakai di antrian karena `poll()` dan `peek()` memakai `null` sebagai tanda antrian kosong.

## Latihan

1. Buat antrian pelanggan dengan `ArrayDeque`.
2. Buat `PriorityQueue` pasien yang mendahulukan tingkat kegawatan tertinggi.

## Ringkasan

`Queue` menyediakan dua gaya operasi: yang melempar exception dan yang mengembalikan nilai khusus. `PriorityQueue` bukan FIFO.
