---
sidebar_position: 3
title: 'Java Generic Class'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membuat class generic dengan satu atau beberapa type parameter, serta memahami type erasure.
:::

Pada materi kali ini kita akan membuat class generic yang bisa digunakan berkali-kali (reusable) dengan menambahkan parameter `<T>` pada deklarasi class, yang nantinya parameter `T` akan menjadi type data yang digunakan di dalam class tersebut.

Contoh class Generic:

```java
public class DemoClassGeneric<T> {
	
	private T value;
	
	public DemoClassGeneric(T value) {
		this.value = value;
	}
	
	public void setValue(T value) {
		this.value = value;
	}
	
	public T getValue() {
		return value;
	}

}
```

```java
public class DemoClassGenericMain {

	public static void main(String[] args) {
		DemoClassGeneric<String> genString = new DemoClassGeneric<String>("Halo bro!!!");
		System.out.println("value " + genString.getValue());
		
		DemoClassGeneric<Integer> genInt = new DemoClassGeneric<Integer>(2025);
		System.out.println("value " + genInt.getValue());
	}

}
```

Dengan menggunakan generic, maka kita dapat menggonta-ganti type data yang akan digunakan pada class generic yang sama, dan compiler akan memberikan error ketika value yang dimasukan tidak sesuai dengan type data yang digunakan. Seperti pada contoh di atas kita bisa memasukkan ke dalam constructor baik itu type String atau Integer.

Output:

```
value Halo bro!!!
value 2025
```

## Penamaan Type Parameter

Pada contoh di atas kita menggunakan parameter `T`, sebenarnya tidak ada aturan baku dalam menggunakan parameter, cuma dalam prakteknya penamaan parameter biasanya satu huruf besar.

Jenis nama tipe parameter yang sering digunakan :
* E  Element (biasanya digunakan untuk Collection Framework)
* K  Key
* N  Number
* T  Type
* V  Value
* S,U,V dst. 2nd, 3rd, 4th types.

## Multiple Parameter

Selain itu kita juga bisa menggunakan multiple parameter contohnya `class MyData<K, V>`.

Contoh:

```java
public class DemoMultipleParameter {

	static class MyData<K, V> {
		
		K firstData;
		
		V secondData;
		
		public MyData(K first, V second) {
			this.firstData = first;
			this.secondData = second;
		}
		
		public void getAllData() {
			System.out.println("The first data is: " + firstData);
			System.out.println("The second data is: " + secondData);
		}
		
	}

	public static void main(String[] args) {
	
		MyData<String, Integer> data = new MyData<>("Rani", 2005);
		data.getAllData();
		
		MyData<String, Boolean> data2 = new MyData<>("Perempuan", Boolean.TRUE);
		data2.getAllData();
	}

}
```

Pada contoh di atas kita menggunakan multiple parameter dalam Java Generic yaitu parameter dengan nama `<K, V>`, yang dapat di-reusable type datanya.

Output:

```
The first data is: Rani
The second data is: 2005
The first data is: Perempuan
The second data is: true
```

## Type Erasure

Dalam menggunakan generic type, ada proses yang bernama _Type Erasure_. Compiler memeriksa tipe generic **saat compile**, lalu menghapus type parameter dari kode hasil compile:

* type parameter diganti dengan **batas pertamanya** (*leftmost bound*);
* jika tidak memiliki batas, penggantinya adalah `Object`;
* compiler menyisipkan **casting** di tempat yang membutuhkannya.

| Kode sumber | Tipe field setelah erasure |
| --- | --- |
| `class Box<T> { T value; }` | `Object` |
| `class Box<T extends Number> { T value; }` | `Number` |

Akibatnya, saat runtime sebuah object tidak menyimpan type argument-nya. Object dari `DemoClassGeneric<String>` dan `DemoClassGeneric<Integer>` memiliki class yang sama. Informasi generic pada **deklarasi** class, field, dan method masih disimpan di file `.class` sebagai metadata.

Kita dapat membuktikannya:

```java
public class Main {
    static class Bebas<T> {
        T value;
    }

    static class Angka<T extends Number> {
        T value;
    }

    public static void main(String[] args) throws NoSuchFieldException {
        System.out.println(Bebas.class.getDeclaredField("value").getType().getSimpleName());
        System.out.println(Angka.class.getDeclaredField("value").getType().getSimpleName());
        System.out.println(new Angka<Integer>().getClass() == new Angka<Long>().getClass());
    }
}
```

📌 Output:

```text
Object
Number
true
```

![Type Erasure](/img/java/TypeErasureInGenerics.jpg "Type Erasure")

_source: https://ramj2ee.blogspot.com/2017/05/java-tutorial-generics-in-java-java_97.html_

Karena pemeriksaan tipe dilakukan oleh compiler, kita perlu berhati-hati jika melewati pemeriksaan tersebut, misalnya dengan memakai class generic **tanpa** type argument (disebut [raw type](./batasan-dan-raw-type.md)).

Contoh:

```java
DemoClassGeneric genString = new DemoClassGeneric("Halo bro!!!"); // Tidak mendefinisikan data type generic
		
DemoClassGeneric<Integer> genInt = (DemoClassGeneric<Integer>) genString;
Integer intData = genInt.getValue(); 
```

Pada contoh di atas kita tidak mendefinisikan data type generic seperti pada contoh sebelumnya `DemoClassGeneric<String> genString = new DemoClassGeneric<String>("Halo bro!!!");`. Saat di-compile tidak ada error, hanya **peringatan** (*unchecked warning*), tetapi ketika dijalankan, program akan error.

Output:

```
Exception in thread "main" java.lang.ClassCastException: class java.lang.String cannot be cast to class java.lang.Integer (java.lang.String and java.lang.Integer are in module java.base of loader 'bootstrap')
```

Jadi diperlukan kehati-hatian dalam menggunakan generic type, dan peringatan dari compiler sebaiknya tidak diabaikan.

## Latihan

1. Buat class `Kotak<T>` yang memiliki method `isEmpty()`.
2. Buat class `Pasangan<K, V>` dengan getter untuk kedua nilainya.

## Ringkasan

Class generic dibuat dengan type parameter seperti `<T>` atau `<K, V>`. Type argument diperiksa saat compile, lalu dihapus melalui type erasure.
