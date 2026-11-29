---
sidebar_position: 9
title: 'Java Generic Wildcard'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai wildcard `?` dan memahami batasannya.
:::

Java generic _wildcard_ digunakan dalam kondisi dimana kita tidak peduli generic parameter type pada object yang digunakan. Misalnya kita ingin melakukan getter tanpa peduli type parameter yang digunakan. 
* Wildcard dapat digunakan dengan key `?`.
* Melalui `MyClass<?>`, kita tidak dapat memasukkan nilai selain `null`, karena compiler tidak tahu tipe aslinya.
* Hasil getter hanya terjamin bertipe `Object`.

```java
void getData(MyClass<?> data) {
		
}
```

Contoh:

```java
public class DemoWildcard {
	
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
	
	// mendefinisikan method dengan wildcard
	static void getData(MyClass<?> data) {
		System.out.println(data.getValue());
		
//		data.setValue(new MyClass<String>("Hello")); // ERROR: tipe asli di dalam data tidak diketahui
	}
	
	public static void main(String[] args) {
		MyClass<String> str = new MyClass<String>("Ucup");
		MyClass<Integer> intr = new MyClass<Integer>(2025);
		
		getData(str);
		getData(intr);
	}
}
```

Output:

```
Ucup
2025
```

## Wildcard atau Type Parameter?

| Kebutuhan | Pilihan |
| --- | --- |
| Tipe tidak perlu dirujuk lagi | Wildcard: `void cetak(List<?> data)` |
| Tipe harus sama antara beberapa parameter atau dengan return | Type parameter: `<T> T pertama(List<T> data)` |

`List<?>` juga **berbeda** dari `List<Object>`. `List<?>` dapat menerima `List<String>`, sedangkan `List<Object>` tidak.

Walaupun tidak dapat memasukkan nilai baru, method yang tidak bergantung pada tipe elemen tetap dapat dipanggil, misalnya `size()`, `remove`, dan `clear()`.

## Latihan

1. Buat method `hitungNull(List<?> data)`.
2. Mengapa `data.add("x")` ditolak, tetapi `data.clear()` diperbolehkan?

## Ringkasan

`?` berarti tipe yang **tidak diketahui**. Nilainya dapat dibaca sebagai `Object`, dan nilai baru selain `null` tidak dapat dimasukkan.
