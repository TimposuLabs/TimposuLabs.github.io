---
sidebar_position: 6
title: 'Java Generic Invariant'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menjelaskan mengapa generic bersifat invariant.
:::

Secara default sifat generic adalah _invariant_ , yang artinya tidak boleh di subtitusi dengan subtype(class child) atau supertype(class parent) , misalnya saat kita membuat object `MyClass<String>`, maka tidak sama dengan `MyClass<Object>`, walaupun _String_ adalah turunan dari _Object_ , dan begitupun sebaliknya.

```java
void doInvariant(MyClass<Object> data) {

}
```

Contoh:

```java
public class DemoInvariant {
	
	static class MyClass<T> {
		
		private T value;
		
		public MyClass(T value) {
			this.value = value;
		}
		
		public T getValue() {
			return value;
		}
		
		public void setValue(T value) {
			this.value = value;
		}
		
	}

	public static void doInvariant(MyClass<Object> data) {
		System.out.println(data.getValue());
	}
	
	public static void main(String[] args) {
		MyClass<String> strData = new MyClass<>("Halo semua...");
//		doInvariant(strData); // ERROR
		System.out.println(strData.getValue());
		
		MyClass<Object> objData = new MyClass<>(3000);
//		MyClass<Integer> intData = objData; // ERROR
		doInvariant(objData);
	}
	
}
```

Output:

```
Halo semua...
3000
```

Jadi, dari program di atas, `MyClass<String>` **bukan subtipe** dari `MyClass<Object>`, walaupun `String` adalah subtipe dari `Object`. Hubungan pewarisan pada type argument tidak otomatis berlaku pada tipe generic-nya. Class generic sendiri tetap dapat memakai inheritance, seperti dibahas pada materi [Generic Interface](./generic-interface.md).

## Mengapa Generic Dibuat Invariant?

Bandingkan dengan **array**, yang bersifat *covariant*: `Integer[]` dapat dianggap sebagai `Object[]`.

```java
public class Main {
    public static void main(String[] args) {
        Object[] data = new Integer[1]; // lolos compile

        try {
            data[0] = "teks";           // gagal saat runtime
        } catch (ArrayStoreException e) {
            System.out.println("ArrayStoreException: " + e.getMessage());
        }
    }
}
```

📌 Output:

```text
ArrayStoreException: java.lang.String
```

Kesalahan pada array baru ketahuan **saat program berjalan**. Andaikan generic juga covariant, kode berikut akan memungkinkan sebuah `String` masuk ke daftar angka:

```java
List<Integer> angka = new ArrayList<>();
List<Object> objek = angka;  // ERROR: ditolak compiler
objek.add("teks");           // inilah yang dicegah
```

Karena invariant, kesalahan tersebut dicegah **saat compile**. Jika kita memang membutuhkan fleksibilitas, gunakan wildcard yang dibahas pada materi berikutnya.

## Latihan

1. Hilangkan komentar pada baris yang bertanda `ERROR` di contoh `DemoInvariant`, lalu baca pesan compiler-nya.
2. Jelaskan dengan kata-kata sendiri mengapa `List<Integer>` tidak boleh dianggap sebagai `List<Number>`.

## Ringkasan

Secara bawaan, generic bersifat invariant. Aturan ini mencegah data bertipe salah masuk ke dalam object generic.
