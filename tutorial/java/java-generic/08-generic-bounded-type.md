---
sidebar_position: 11
title: 'Java Generic Bounded Type'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membatasi type parameter dengan satu atau beberapa bound.
:::

Dalam kasus tertentu, kadang kita ingin membatasi type data apa saja yang boleh digunakan dalam generic parameter type. Kita bisa menambahkan constraint di generic parameter type, dengan mendefinisikan type data yang diperbolehkan, maka secara otomatis type data yang digunakan adalah type data yang telah didefinisikan atau class turunannya. Secara default constraint type yang digunakan dalam generic parameter type adalah Object, sehingga semua type data bisa digunakan.

```java
class NumberData<T extends Number> {
		
}
```

Dari contoh di atas pada parameter type yang boleh dimasukan pada class NumberData adalah type data `Number` atau class turunannya.

Contoh:

```java
public class DemoBoundedTypeParameter {

	static class NumberData<T extends Number> {
		
		private T data;
		
		public NumberData(T data) {
			this.data = data;
		}

		public T getData() {
			return data;
		}

		public void setData(T data) {
			this.data = data;
		}		
	}
	
	public static void main(String[] args) {
		
		NumberData<Number> numberData = new NumberData<Number>(2025);
		NumberData<Integer> intData = new NumberData<Integer>(2);
		NumberData<Long> longData = new NumberData<Long>(1L);
//		NumberData<String> strData = new NumberData<String>("Halo Bro!!!"); // ERROR: karena String bukan turunan class Number
		
		System.out.println(numberData.getData());
		System.out.println(intData.getData());
		System.out.println(longData.getData());
	}
}
```

Output:

```
2025
2
1
```

Kelebihan dengan menggunakan metode di Bounded Type adalah kita dapat mengakses method yang ada pada class yang dimasukan pada generic parameter type. Contoh di atas kita menggunakan parameter dengan type data `Number`, maka semua method pada class `Number` bisa di akses.

```java
static class NumberData<T extends Number> {
		
	private T data;
	
	public NumberData(T data) {
		this.data = data;
	}

	public T getData() {
		return data;
	}

	public void setData(T data) {
		this.data = data;
	}
	
	public void getDataIntValue() {
		System.out.println("Nilai Integer adalah: " + data.intValue()); // Mengakses method intValue() dari class Number 
	}		
}
```

## Multiple Bounds

Satu type parameter dapat memiliki beberapa batas dengan menggunakan key `&`. Ini berguna apabila tipe yang diterima harus memenuhi beberapa syarat sekaligus. __Tetapi__ batas kedua dan seterusnya hanya boleh bertipe interface, karena di dalam Java sebuah class tidak dapat memiliki parent lebih dari 1 class. Jika ada batas berupa class, class tersebut harus ditulis **pertama**.

Contoh:

```java
public class DemoMultipleBoundedType {

	static interface Mamalia {
		void sayHello(String message);
	}
	
	static abstract class Animal {
		
	}
	
	static class Crocodile extends Animal {
		
	}
	
	static class Cat extends Animal implements Mamalia {

		@Override
		public void sayHello(String message) {
			System.out.println(message);
		}		
	}
	
	static class Dog extends Animal implements Mamalia {

		@Override
		public void sayHello(String message) {
			System.out.println(message);			
		}
		
	}
	
	// mendeklarasikan multiple bounded type: extends Animal & implements Mamalia	
	static class MyData<T extends Animal & Mamalia> {
		
		private T data;

		public MyData(T data) {			
			this.data = data;
		}

		public T getData() {
			data.sayHello("Hello from : " + data.getClass().getSimpleName()); // memanggil method sayHello() pada interface Mamalia
			return data;
		}

		public void setData(T data) {
			this.data = data;
		}		
		
	}
	
	public static void main(String[] args) {
		MyData<Cat> cat = new MyData<>(new Cat());
		MyData<Dog> dog = new MyData<>(new Dog());
//		MyData<Crocodile> croco = new MyData<>(new Crocodile()); // ERROR: Crocodile tidak implements Mamalia 

		cat.getData();
		dog.getData();
	}	
}
```

Output:

```
Hello from : Cat
Hello from : Dog
```

## Recursive Bound

Batas sebuah type parameter dapat merujuk pada **dirinya sendiri**. Pola yang umum adalah:

```java
<T extends Comparable<? super T>>
```

Artinya, `T` harus dapat dibandingkan dengan `T` **atau dengan supertipenya**. Bagian `? super T` mengikuti prinsip [PECS](./pecs.md), karena `Comparable` menerima nilai untuk dibandingkan.

Pada contoh berikut, `Mobil` tidak mengimplementasikan `Comparable<Mobil>`, tetapi mewarisi `Comparable<Kendaraan>`.

```java
import java.util.List;

public class Main {
    static class Kendaraan implements Comparable<Kendaraan> {
        final String nama;
        final int harga;

        Kendaraan(String nama, int harga) {
            this.nama = nama;
            this.harga = harga;
        }

        @Override
        public int compareTo(Kendaraan lain) {
            return Integer.compare(harga, lain.harga);
        }
    }

    static class Mobil extends Kendaraan {
        Mobil(String nama, int harga) {
            super(nama, harga);
        }
    }

    static <T extends Comparable<? super T>> T termahal(List<T> data) {
        T hasil = data.get(0);
        for (T item : data) {
            if (item.compareTo(hasil) > 0) {
                hasil = item;
            }
        }
        return hasil;
    }

    public static void main(String[] args) {
        List<Mobil> mobil = List.of(new Mobil("A", 150), new Mobil("B", 300), new Mobil("C", 200));

        Mobil hasil = termahal(mobil);
        System.out.println(hasil.nama);
    }
}
```

📌 Output:

```text
B
```

Jika batasnya hanya `<T extends Comparable<T>>`, pemanggilan `termahal(mobil)` di atas akan ditolak compiler.

## Latihan

1. Tambahkan method `rataRata` pada `NumberData` yang menerima `NumberData<?>` lain.
2. Buat generic method yang hanya menerima tipe turunan `Number` **dan** `Comparable`.

## Ringkasan

Bounded type membatasi tipe yang diterima sekaligus membuka akses ke method milik batasnya. Beberapa batas digabung dengan `&`, dan class harus ditulis paling depan.
