---
sidebar_position: 24
title: 'Abstract Class Collections'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membuat collection sederhana dengan memanfaatkan abstract class.
:::

Struktur data collection di Java selalu berkembang, namun biasanya algoritma dasarnya selalu sama antar jenis collection. Hampir semua interface collection di Java sudah disediakan abstract class nya sebagai dasar algoritma nya, dan hampir semua implementasi class konkrit nya selalu extends abstract class collection. Hal ini mempermudah kita, jika ingin membuat collection manual, kita tidak perlu membuat dari awal, kita bisa menggunakan abstract class yang sudah disediakan.

## Abstract Class Collection

|Abstract Class|Untuk|
|---|---|
|AbstractCollection|Collection|
|AbstractList|List|
|AbstractMap|Map|
|AbstractQueue|Queue|
|AbstractSet|Set|

## Contoh Abstract Class Collection

Contoh misalnya kita membuat collection Queue dengan single element.

```java
import java.util.AbstractQueue;
import java.util.Collections;
import java.util.Iterator;
import java.util.Objects;
import java.util.Queue;

// membuat custom collection Queue single queue dari AbstractQueue class
class SingleQueue<E> extends AbstractQueue<E> {

	private E data;
	
	@Override
	public boolean offer(E e) {
		Objects.requireNonNull(e); // null dipakai sebagai tanda antrian kosong
		if (data == null) {
			data = e;
			return true;
		}
		return false;
	}

	@Override
	public E poll() {
		E temp = data;
		data = null;
		return temp;
	}

	@Override
	public E peek() {
		return data;
	}

	@Override
	public Iterator<E> iterator() {
		if (data == null) {
			return Collections.emptyIterator();
		}
		return Collections.singleton(data).iterator();
	}

	@Override
	public int size() {
		return data == null ? 0 : 1;
	}
	
}

public class DemoAbstractClass {

	public static void main(String[] args) {
		Queue<String> singleQueue = new SingleQueue<>();
		
		System.out.println(singleQueue.size());
		
		System.out.println(singleQueue.offer("Ucup"));
		System.out.println(singleQueue.offer("Ade"));
		System.out.println(singleQueue.offer("Restu"));
		
		System.out.println(singleQueue.size());
		System.out.println(singleQueue.peek());
		System.out.println(singleQueue.size());
		System.out.println(singleQueue.poll());
		System.out.println(singleQueue.size());	
		
	}

}
```

Output:

```
0
true
false
false
1
Ucup
1
Ucup
0
```

Dua hal yang penting pada contoh di atas:

* `offer` menolak `null`, karena `data == null` berarti antrian kosong.
* `iterator()` mengembalikan iterator kosong saat tidak ada data, sehingga selaras dengan `size()`.

Iterator pada contoh ini tidak mendukung `remove()`. Akibatnya, operasi yang bergantung padanya, seperti `remove(Object)` dan `removeIf`, melempar `UnsupportedOperationException` saat ada elemen yang harus dihapus. Class produksi perlu melengkapinya.

## Latihan

1. Cetak `SingleQueue` saat kosong dan saat terisi.
2. Buat list read-only berisi angka 1 sampai n dengan `AbstractList`.

## Ringkasan

Abstract class collection menyediakan sebagian besar perilaku. Kita melengkapi method inti dan memastikan semuanya konsisten.
