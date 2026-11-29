---
sidebar_position: 8
title: 'Java Generic Contravariant'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai `? super` untuk menulis data ke tipe yang menampung supertipe.
:::

_Contravariant_ adalah kebalikan dari _covariant_: hubungan subtipenya **berlawanan arah**. Walaupun `Integer` adalah subtipe `Number`, `MyClass<Number>` dapat dipakai di tempat yang meminta `MyClass<? super Integer>`.

Gunakan `<? super BatasBawah>`. Contoh, `MyClass<? super Integer>` dapat menerima `MyClass<Integer>`, `MyClass<Number>`, atau `MyClass<Object>`.

Aturan menulis dan membacanya:

* **Menulis aman** untuk nilai bertipe batas bawah atau subtipenya. Pada `? super String`, kita dapat memasukkan `String`.
* **Membaca hanya terjamin sebagai `Object`.** Isi aslinya bisa saja bukan `String`, misalnya saat object-nya `MyClass<Object>`.

```java
void baca(MyClass<? super String> data) {
	Object aman = data.getValue();   // boleh
	String salah = data.getValue();  // ERROR: incompatible types
}
```

Contoh pemakaiannya:

```java
void doContravariant(MyClass<? super String> data) {
	
}
```

Contoh:

```java
public class DemoContravariant {
	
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
	
	static void doContravariant(MyClass<? super String> data) {
		System.out.println(data.getValue());
		data.setValue("Happy with Java");
	}
	
	public static void main(String[] args) {
		MyClass<Object> myClass = new MyClass<Object>("Hallo Bro!!!!");
		MyClass<? super String> strData = myClass;
		
		System.out.println(strData.getValue());
		myClass.setValue("Demo Contravariant");
		doContravariant(myClass);
		System.out.println(myClass.getValue());
	}

}
```

Output:

```
Hallo Bro!!!!
Demo Contravariant
Happy with Java
```

Perhatikan bahwa `println` pada contoh di atas berhasil membaca nilai karena method tersebut dapat menerima `Object`.

## Latihan

1. Buat method `isiAngka(List<? super Integer> tujuan)` yang menambahkan angka 1 sampai 5.
2. Panggil method tersebut dengan `List<Integer>`, `List<Number>`, dan `List<Object>`.

## Ringkasan

Gunakan `? super` saat parameter terutama dipakai untuk **menulis** nilai. Hasil bacanya hanya terjamin bertipe `Object`.
