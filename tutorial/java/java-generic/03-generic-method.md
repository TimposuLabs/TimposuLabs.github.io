---
sidebar_position: 4
title: 'Java Generic Method'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membuat generic method, termasuk yang mengembalikan nilai bertipe generic dan yang memiliki batas tipe.
:::

Selain class, generic juga dapat digunakan pada method. Method seperti ini disebut **generic method**, yaitu method yang **memiliki type parameter sendiri**.

## Sintaks

Type parameter ditulis di antara modifier dan tipe return.

```java
static <T> void printArray(T[] theArray) { ... }
//     (1)  (2)             (3)
```

1. `<T>` **mendeklarasikan** type parameter milik method.
2. `void` adalah tipe return.
3. `T[]` **memakai** type parameter tersebut.

Tanpa `<T>` pada posisi pertama, compiler akan menganggap `T` sebagai nama class yang harus sudah ada.

Generic method dapat berada di class biasa maupun class generic. Static method tidak dapat memakai type parameter milik class, sehingga static method yang membutuhkan generic harus mendeklarasikannya sendiri.

## Contoh Dasar

```java
public class DemoMethodGeneric {
	
	static <T> void printArray(T[] theArray) {
		for (var i : theArray) {
			System.out.println("value: " + i);
		}
	}
	
	static <X, Y> String sayHello(X names, Y city) {
		return "Nama saya: " + names + ", Kota saya di: " + city;
	}

	
	public static void main(String[] args) {
		String[] theArrayNames = {"Ucup", "Ade", "Recky", "Restu"};
		Integer[] theArrayAge = {27, 23, 25, 26};
		Double[] theArraySalary = {200000.33, 190000.55, 300000.11, 4500.50};
				
		printArray(theArrayNames);
		printArray(theArrayAge);
		printArray(theArraySalary);
		
		System.out.println();
		System.out.println(sayHello("Ade", "Pasuruan"));
		System.out.println(sayHello("Recky", "Palembang"));
	}
	
}
```

Output:

```
value: Ucup
value: Ade
value: Recky
value: Restu
value: 27
value: 23
value: 25
value: 26
value: 200000.33
value: 190000.55
value: 300000.11
value: 4500.5

Nama saya: Ade, Kota saya di: Pasuruan
Nama saya: Recky, Kota saya di: Palembang
```

Satu method `printArray` dapat menerima array `String`, `Integer`, maupun `Double`. Array primitif seperti `int[]` tidak diterima, karena type argument harus berupa tipe referensi.

Pada `sayHello`, tipe `X` dan `Y` hanya dipakai untuk menerima nilai apa pun. Untuk kasus sesederhana ini, parameter bertipe `Object` juga cukup. Generic method paling terasa manfaatnya saat **tipe parameter berhubungan** satu sama lain atau dengan tipe return.

## Mengembalikan Nilai Generic

Tipe return dapat mengikuti tipe argumen, sehingga hasilnya tidak perlu di-casting.

```java
import java.util.List;

public class Main {
    static <T> T pertama(List<T> data) {
        return data.get(0);
    }

    static <T> T atauBawaan(T nilai, T bawaan) {
        return nilai != null ? nilai : bawaan;
    }

    public static void main(String[] args) {
        String nama = pertama(List.of("Ucup", "Ade"));
        Integer umur = pertama(List.of(27, 23));
        String kota = atauBawaan(null, "Kendari");

        System.out.println(nama.toUpperCase());
        System.out.println(umur + 1);
        System.out.println(kota);
    }
}
```

📌 Output:

```text
UCUP
28
Kendari
```

## Inferensi Tipe

Biasanya compiler **menyimpulkan** type argument dari konteks. Kita juga dapat menuliskannya secara eksplisit di depan nama method.

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    static <T> List<T> duaKali(T nilai) {
        List<T> hasil = new ArrayList<>();
        hasil.add(nilai);
        hasil.add(nilai);
        return hasil;
    }

    public static void main(String[] args) {
        List<String> otomatis = duaKali("Hai");        // T disimpulkan: String
        List<Number> eksplisit = Main.<Number>duaKali(5); // T ditentukan: Number

        System.out.println(otomatis);
        System.out.println(eksplisit);
    }
}
```

📌 Output:

```text
[Hai, Hai]
[5, 5]
```

## Generic Method dengan Batas

Method seperti `compareTo` hanya dapat dipanggil jika compiler tahu bahwa `T` memilikinya. Untuk itu, type parameter diberi **batas**.

```java
public class Main {
    static <T extends Comparable<T>> T terbesar(T[] data) {
        T hasil = data[0];
        for (T item : data) {
            if (item.compareTo(hasil) > 0) {
                hasil = item;
            }
        }
        return hasil;
    }

    public static void main(String[] args) {
        System.out.println(terbesar(new Integer[] {27, 23, 31, 26}));
        System.out.println(terbesar(new String[] {"Ucup", "Ade", "Restu"}));
    }
}
```

📌 Output:

```text
31
Ucup
```

Contoh ini menganggap array berisi minimal satu elemen. Pembahasan lengkap tentang batas ada di materi [Bounded Type](./08-generic-bounded-type.md).

## Kesalahan Umum

* Lupa menulis `<T>` sebelum tipe return.
* Menambahkan type parameter yang tidak diperlukan.
* Memberikan array primitif ke parameter `T[]`.

## Latihan

1. Buat generic method `tukar(T[] data, int i, int j)`.
2. Buat generic method `terkecil` untuk array bertipe `Comparable`.

## Ringkasan

Generic method mendeklarasikan type parameter sebelum tipe return. Compiler umumnya dapat menyimpulkan tipenya, dan batas diperlukan untuk memanggil method tertentu pada `T`.
