---
sidebar_position: 6
title: 'Immutable List'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membedakan tampilan read-only dan list yang tidak dapat diubah.
:::

Secara default, `ArrayList` dan `LinkedList` bersifat **mutable** atau dapat diubah. Java juga menyediakan list yang **tidak dapat diubah**. Ada dua hal yang perlu dibedakan:

* **Tampilan read-only** (*unmodifiable view*), misalnya `Collections.unmodifiableList(list)`. List tidak dapat diubah **melalui tampilan tersebut**, tetapi perubahan pada list sumbernya tetap terlihat.
* **List yang tidak dapat diubah**, misalnya `List.of(...)` atau `List.copyOf(list)`.

Pada keduanya, yang dilindungi adalah **susunan elemen list**, bukan isi object elemennya. Contoh, pada list berisi object `Country`, field di dalam object tersebut masih dapat diubah.

List yang tidak dapat diubah berguna saat kita ingin mencegah elemennya diubah di tempat lain, karena perubahan yang tidak disengaja dapat menyebabkan bug.

Contoh List Mutable:

```java
import java.util.ArrayList;
import java.util.List;

public class DemoImmutableList {
	
	static class Country{
		
		private String country;
		
		private List<String> cityOfCountry = new ArrayList<String>();
		
		public Country(String country) {
			this.country = country;
		}

		public List<String> getCityOfCountry() {
			return cityOfCountry;
		}

		public void addCityOfCountry(String city) {
			this.cityOfCountry.add(city);
		}

		public String getCountry() {
			return country;
		}				
	}
	
	public static void main(String[] args) {
		
		Country indonesia = new Country("Indonesia");
		indonesia.addCityOfCountry("Banjarmasin");		
		indonesia.addCityOfCountry("Ternate");		
		indonesia.addCityOfCountry("Padang");		
		
		// mengubah data cityOfCountry yang idealnya tidak boleh diubah disini
		changeCity(indonesia.getCityOfCountry());
		
		System.out.println("Country: " + indonesia.getCountry());
		System.out.println("City:  ");
		
		for (var city : indonesia.getCityOfCountry()) {
			System.out.println(city);
		}
	}
	
	// method ini akan menambahkan elemen baru pada List cityOfCountry (mutable)
	// yang idealnya list pada cityOfCountry tidak boleh diubah disini 
	private static void changeCity(List<String> cities) {
		cities.add("Kampung Rambutan"); // Bukan city
	}

}
```

Sekilas tidak ada yang salah, tetapi terdapat kesalahan penambahan data elemen `Kampung Rambutan` pada method `changeCity(List<String> cities)` yang idealnya tidak terjadi. Karena sebaiknya cities tidak dapat di tambahkan di method tersebut.
Output program di atas sebagai berikut:

```
Country: Indonesia
City:  
Banjarmasin
Ternate
Padang
Kampung Rambutan
```

Agar pemanggil tidak dapat mengubah list, method getter dapat mengembalikan tampilan read-only dengan `Collections.unmodifiableList()`.

Contoh:

```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class DemoImmutableList {
	
	static class Country{
		
		private String country;
		
		private List<String> cityOfCountry = new ArrayList<String>();
		
		public Country(String country) {
			this.country = country;
		}

		public List<String> getCityOfCountry() {
//			return cityOfCountry;
			return Collections.unmodifiableList(cityOfCountry); // mengembalikan tampilan read-only
		}

		public void addCityOfCountry(String city) {
			this.cityOfCountry.add(city);
		}

		public String getCountry() {
			return country;
		}				
	}
	
	public static void main(String[] args) {
		
		Country indonesia = new Country("Indonesia");
		indonesia.addCityOfCountry("Banjarmasin");		
		indonesia.addCityOfCountry("Ternate");		
		indonesia.addCityOfCountry("Padang");		
		
		// method ini akan menimbulkan error karena tampilan ini tidak dapat diubah
		changeCity(indonesia.getCityOfCountry());
		
		System.out.println("Country: " + indonesia.getCountry());
		System.out.println("City:  ");
		
		for (var city : indonesia.getCityOfCountry()) {
			System.out.println(city);
		}
	}
	
	// method ini akan menambahkan elemen baru pada List cityOfCountry (mutable)
	// yang idealnya list pada cityOfCountry tidak boleh diubah disini 
	private static void changeCity(List<String> cities) {
		cities.add("Kampung Rambutan"); // Bukan city
	}

}
```

Jika program dijalankan akan menimbulkan exception `UnsupportedOperationException` karena kita mencoba mengubah list melalui tampilan read-only:

```
Exception in thread "main" java.lang.UnsupportedOperationException
	at java.base/java.util.Collections$UnmodifiableCollection.add(Collections.java:1091)
	at com.timposulabs.belajar.collections.DemoImmutableList.changeCity(DemoImmutableList.java:54)
	at com.timposulabs.belajar.collections.DemoImmutableList.main(DemoImmutableList.java:41)
```

Selain itu ada beberapa method immutable List yang bisa digunakan

| Method | Keterangan |
|---|---|
| `Collections.unmodifiableList(list)` | Tampilan read-only dari list; ikut berubah jika list sumber diubah |
| `Collections.singletonList(item)` | List tidak dapat diubah ukurannya, berisi 1 elemen |
| `Collections.emptyList()` | List kosong yang tidak dapat diubah |
| `List.of(...)` | List tidak dapat diubah dengan nol atau lebih elemen; menolak `null` |
| `List.copyOf(list)` | Salinan yang tidak dapat diubah; menolak `null` |


Contoh:

```java
// Contoh Lain immutable

// hanya bisa memasukkan 1 elemen
List<String> onlyOne = Collections.singletonList("Ucup");
// membuat List kosong
List<String> emptyElement = Collections.emptyList();

List<String> names = new ArrayList<String>();
names.add("Desi");
names.add("Yudi");
names.add("Junaedi");

// membuat tampilan read-only
List<String> immutableNames = Collections.unmodifiableList(names);

// Membuat List immutable multi element
List<String> elementNames = List.of("Aprizal", "Arafah", "Andini", "Agy");

// ERROR: karena element immutable
elementNames.add("Brian");
```

## Tampilan Read-only vs Salinan

```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> sumber = new ArrayList<>(List.of("Desi", "Yudi"));

        List<String> tampilan = Collections.unmodifiableList(sumber);
        List<String> salinan = List.copyOf(sumber);

        sumber.add("Junaedi");

        System.out.println("Tampilan: " + tampilan);
        System.out.println("Salinan : " + salinan);

        try {
            tampilan.add("Brian");
        } catch (UnsupportedOperationException e) {
            System.out.println("Tampilan tidak dapat diubah langsung");
        }
    }
}
```

📌 Output:

```text
Tampilan: [Desi, Yudi, Junaedi]
Salinan : [Desi, Yudi]
Tampilan tidak dapat diubah langsung
```

Gunakan **`List.copyOf`** saat data tidak boleh terpengaruh perubahan pada sumbernya. Ingat, salinan ini bersifat *shallow*: object elemennya tetap sama.

## Latihan

1. Ubah getter `getCityOfCountry` agar memakai `List.copyOf`. Apa perbedaan perilakunya?
2. Coba `List.of` dengan nilai `null`.

## Ringkasan

`unmodifiableList` membuat tampilan read-only, sedangkan `List.copyOf` membuat salinan yang tidak dapat diubah. Keduanya tidak membekukan isi object elemen.
