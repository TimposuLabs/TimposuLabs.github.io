---
sidebar_position: 20
title: 'Legacy Collection'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu mengenali legacy collection dan memilih penggantinya.
:::

Sebelum Collections Framework hadir pada **Java 1.2**, Java sudah memiliki class seperti `Vector`, `Hashtable`, dan `Stack`. Class lama ini disebut **legacy collection** dan untuk kode baru umumnya sudah digantikan:


## Vector

`Vector` class adalah implementasi dari interface `List`. Cara kerja `Vector` mirip dengan `ArrayList`, yang membedakan adalah semua method di Vector menggunakan kata kunci  synchronized yang artinya setiap method-nya aman dipanggil dari beberapa thread. Rangkaian beberapa pemanggilan tetap perlu disinkronkan sendiri. Namun problemnya adalah, karena semua method menggunakan kata kunci synchronized, secara otomatis impact nya ke-performance yang menjadi lambat dibandingkan menggunakan `ArrayList`. Lalu bagaimana jika kita ingin membuat List yang bisa digunakan di proses paralel? Di versi Java baru, sudah disediakan yang lebih canggih untuk itu, oleh karena itu penggunakan Vector sudah jarang sekali ditemui sekarang.

Contoh `Vector`:

```java
// Vector
List<String> list = new Vector<String>();
list.add("Aco");
list.add("Dini");
list.add("Mike");

for (var name : list) {
	System.out.println(name);
}
```

## HashTable

`HashTable` adalah implementasi dari `Map` yang mirip dengan `HashMap`. Sama seperti `Vector`, semua method di `HashTable` memiliki kata kunci synchronized, sehingga performanya lebih lambat dibandingkan `HashMap`, dan karena di versi Java baru sudah ada juga `ConcurrentHashMap`, sehingga penggunaan `HashTable` sudah jarang sekali ditemui.

Contoh:

```java
// HashTable
Map<String, String> map = new Hashtable<String, String>();
map.put("ph", "Philiphina");
map.put("vn", "Vietnam");
map.put("my", "Malaysia");

for (var m : map.keySet()) {
	System.out.println(m);
}
```

## Stack

`Stack` adalah implementasi struktur data tumpukan LIFO (Last In First Out). Namun fitur yang lebih komplit dan konsisten sudah disediakan di `Deque`, jadi tidak ada alasan lagi menggunakan class `Stack`.

Contoh:
 
```java
// Stack
Stack<String> stack = new Stack<String>();
stack.push("Dandi");
stack.push("Sultan");
stack.push("Fahmi");

// pop() pada stack kosong melempar EmptyStackException,
// jadi periksa dulu dengan isEmpty()
while (!stack.isEmpty()) {
	System.out.println(stack.pop());
}
```

## Pengganti Stack: `ArrayDeque`

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        Deque<String> stack = new ArrayDeque<>();
        stack.push("Dandi");
        stack.push("Sultan");
        stack.push("Fahmi");

        while (!stack.isEmpty()) {
            System.out.println(stack.pop());
        }
    }
}
```

📌 Output:

```text
Fahmi
Sultan
Dandi
```

`Hashtable` tidak menerima key atau value `null`.

## Latihan

1. Ubah contoh `Vector` agar memakai `ArrayList`.
2. Ubah contoh `Hashtable` agar memakai `HashMap`.

## Ringkasan

Untuk kode baru, gunakan `ArrayList`, `HashMap` atau `ConcurrentHashMap`, serta `ArrayDeque` sesuai kebutuhan.
