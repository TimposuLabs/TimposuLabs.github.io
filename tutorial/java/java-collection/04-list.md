---
sidebar_position: 5
title: 'Java List'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai `List` dan memilih antara `ArrayList` dan `LinkedList`.
:::

`List` adalah struktur data collection yang memiliki sifat sebagai berikut: 
 
 * Elemen  di `List` bisa duplikat, artinya bisa memasukkan data yang sama pada elemennya.
 * Data `List` berurut sesuai dengan posisi kita memasukkan data.
 * `List` memiliki index, sehingga kita bisa menggunakan nomor index untuk mendapatkan element di list.
 
 Di Java ada beberapa implementasi `List`, dan kita bisa memilih sesuai dengan kebutuhan kita.
 
 ## ArrayList

 * `ArrayList` adalah implementasi dari `List` seperti pada array.
 * Element pada `ArrayList` diindex seperti array. 
 * Constructor `new ArrayList<>()` memakai kapasitas awal 10 yang baru dialokasikan saat elemen pertama ditambahkan. Saat array di dalamnya penuh, `ArrayList` membuat array baru yang lebih besar. Pada implementasi JDK 21, umumnya kapasitas bertambah sekitar **1,5 kali**. Angka ini adalah detail implementasi, bukan bagian dari spesifikasi.

## LinkedList

`LinkedList` adalah implementasi `List` dengan struktur data Double Linked List, data yang dimasukkan akan berurut sesuai waktu memasukkan data. `LinkedList` menampung datanya berdasarkan node per node. 

## ArrayList vs LinkedList

| Operasi | `ArrayList` | `LinkedList` |
| --- | --- | --- |
| Tambah di akhir | Cepat, O(1) *amortized* | Cepat, O(1) |
| Tambah di awal | Lambat, elemen harus digeser | Cepat, O(1) |
| `get` dan `set` berdasarkan indeks | Cepat, O(1) | Lambat, O(n) |
| Hapus di awal | Lambat, elemen harus digeser | Cepat, O(1) |
| Hapus di tengah | O(n), karena menggeser elemen | O(n), karena posisinya harus dicari dulu |

Pada `LinkedList`, penghapusan di tengah hanya menjadi O(1) jika posisinya sudah ditemukan, misalnya saat memakai iterator.

### Contoh ArrayList

```java
import java.util.ArrayList;
import java.util.List;

public class DemoList {

	public static void main(String[] args) {
		List<String> names = new ArrayList<>(); // bisa dimasukkan default kapasitas contoh ArrayList<>(100)
		names.add("Tirta");
		names.add("Agus");
		names.add("Fahmi");
		
		System.out.println("Data List:");
		printOut(names);
		
		// ubah elemen
		names.set(1, "Wayan");
		
		System.out.println(names.get(1));
		System.out.println("Setelah mengubah data:");
		
		printOut(names);
		
		// hapus elemen
		names.remove(1);
		
		System.out.println("Setelah menghapus data:");
		printOut(names);		
	}
	
	static void printOut(List<String> names) {
		for(var name: names) {
			System.out.println(name);			
		}
	}
}
```

Output:

```
Data List:
Tirta
Agus
Fahmi
Wayan
Setelah mengubah data:
Tirta
Wayan
Fahmi
Setelah menghapus data:
Tirta
Fahmi
```

## Latihan

1. Buat daftar belanja, lalu ubah dan hapus salah satu isinya.
2. Cari posisi sebuah data dengan `indexOf`.

## Ringkasan

`List` menjaga urutan, memiliki indeks, dan boleh berisi data duplikat. `ArrayList` adalah pilihan yang umum.
