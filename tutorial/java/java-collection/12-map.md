---
sidebar_position: 14
title: 'Java Map'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menyimpan data key-value dan memilih implementasi `Map`.
:::

`Map` adalah struktur data bagian dari Collections Framework yang berisikan pemetaan antara __key__ dan __value__. `Map` bukan turunan interface `Collection`.
Key harus bersifat unik, tidak boleh duplikat, dan satu key cuma boleh mapping ke satu value. `Map` sebenarnya mirip dengan Array, cuma bedanya kalo di Array, key adalah index (integer), sedangkan di Map, key nya bebas kita tentukan sesuai keinginan kita `Map<K, V>`.

```java
Map<Integer, String> student = new HashMap<Integer, String>();
```

## Hashmap

`HashMap` adalah implementasi `Map` yang melakukan distribusi key menggunakan `hashCode()` function. Karena HashMap sangat bergantung dengan `hashCode()` method,
jadi pastikan kita harus membuat function hashCode seunik mungkin, karena jika terlalu banyak nilai `hashCode()` yang sama, maka pendistribusian key nya tidak akan optimal sehingga proses get data di `Map` akan semakin lambat. Di `HashMap` pengecekan data duplikat dilakukan dengan menggunakan method `equals()` nya.

```java
import java.util.HashMap;
import java.util.Map;

public class DemoHashMap {

	public static void main(String[] args) {
		
		Map<Integer, String> student = new HashMap<Integer, String>();
		student.put(1, "Thomas"); // method put dapat digunakan untuk insert dan update data
		student.put(2, "Didin");
		student.put(3, "Abdullah");
		student.put(4, "Rustam");
		
		System.out.println(student.get(2));
		System.out.println(student.get(4));
		System.out.println(student.get(3));
		System.out.println(student.get(1));
	}
}
```

📌 Output:

```text
Didin
Rustam
Abdullah
Thomas
```


## LinkedHashMap

 Pencarian dengan `get` **tetap menggunakan hash table**, sama seperti `HashMap`, dengan waktu rata-rata O(1). Linked list hanya dipakai untuk menjaga urutan iterasi. Konsekuensinya adalah tambahan memori dan sedikit pekerjaan untuk memelihara urutan.
 Gunakan `LinkedHashMap` jika urutan data `Map` penting.

 ```java
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Set;

public class DemoLinkedHashMap {

	public static void main(String[] args) {
		
		Map<String, String> countrys = new LinkedHashMap<>();
//		Map<String, String> countrys = new HashMap<>(); // Jika menggunakan HashMap data tidak berurut karna menggunakan hash
		
		countrys.put("id", "Indonesia");
		countrys.put("jp", "Japan");
		countrys.put("in", "India");
		countrys.put("zw", "Zimbabwe");
		
		Set<String> keys = countrys.keySet();
		
		for (String k : keys) {
			System.out.println(k);
		}
	}
}
```

📌 Output:

```text
id
jp
in
zw
```



## IdentityHashMap

`IdentityHashMap` mirip dengan `HashMap`. Yang membedakan adalah cara memeriksa kesamaan **key**: bukan dengan `equals()`, melainkan dengan operator `==` (*reference equality*). Value juga dibandingkan dengan `==`, misalnya pada `containsValue`. Class ini ditujukan untuk kebutuhan khusus, karena sengaja menyimpang dari kontrak umum `Map`.

Contoh:

```java
import java.util.HashMap;
import java.util.IdentityHashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        String key1 = "person";
        String key2 = new String("person"); // isi sama, object berbeda

        System.out.println(key1.equals(key2));
        System.out.println(key1 == key2);

        Map<String, String> hashMap = new HashMap<>();
        hashMap.put(key1, "Ucup");
        hashMap.put(key2, "Ade");

        Map<String, String> identityMap = new IdentityHashMap<>();
        identityMap.put(key1, "Ucup");
        identityMap.put(key2, "Ade");

        System.out.println("HashMap        : " + hashMap.size());
        System.out.println("IdentityHashMap: " + identityMap.size());
    }
}
```

📌 Output:

```text
true
false
HashMap        : 1
IdentityHashMap: 2
```

## WeakHashMap

`WeakHashMap` adalah implementasi `Map` mirip dengan `HashMap`. Yang membedakan adalah `WeakHashMap` menggunakan weak key, dimana jika tidak digunakan lagi maka secara otomatis data di `WeakHashMap` akan dihapus.
 Artinya, jika terjadi _garbage collection_ di Java, bisa dimungkinkan data di `WeakHashMap` akan dihapus.
 `WeakHashMap` cocok digunakan untuk menyimpan data cache di memory secara sementara.

```java
import java.util.Map;
import java.util.WeakHashMap;

public class DemoWeakHashMap {

	public static void main(String[] args) {
		
		Map<Integer, Integer> values = new WeakHashMap<Integer, Integer>();
		
		for (int i = 1; i <= 1_000_000; i ++) {
			values.put(i, i);
		}

		System.gc(); // menjalankan garbage collection java
		
		System.out.println(values.size()); // values tidak sampai 1.000.000 karena sebagian di hapus WeakHashMap
	}

}
```

📌 Contoh output (nilainya akan berbeda di komputer Anda):

```text
821641
```


:::note
`System.gc()` hanya **meminta** *garbage collection*, sehingga jumlah yang tersisa tidak dapat dipastikan. Dalam percobaan kami, hasilnya pernah **127** dan pernah sekitar **820.000**. Entry baru dapat dihapus jika key-nya tidak lagi dirujuk secara kuat dari tempat lain. `WeakHashMap` bukan cache serbaguna: waktu penghapusannya tidak dapat kita atur, dan value yang merujuk kembali ke key-nya akan mencegah entry dihapus.
:::


## EnumMap

`EnumMap` adalah implementasi `Map` dimana key nya adalah bertipe Enum. Karena data Enum sudah pasti unik dan tidak boleh ada yang sama, oleh karena itu cocok dijadikan key di `Map`. Algoritma pendistribusian key dioptimalkan untuk Enum,sehingga lebih optimal dibandingkan menggunakan `hashCode()` method.

```java
import java.util.EnumMap;
import java.util.Map;

public class DemoEnumMap {

	static enum Gender {
		MAN, WOMAN, NOT_DEFINED
	}
	
	public static void main(String[] args) {
		
		Map<Gender, String> persons = new EnumMap<Gender, String>(Gender.class);
		persons.put(Gender.MAN, "Ade");		
		persons.put(Gender.WOMAN, "Vivin");		
		persons.put(Gender.NOT_DEFINED, "Eben");
		
		for (var key : persons.keySet()) {
			System.out.println(persons.get(key));
		}
	}
}
```

📌 Output:

```text
Ade
Vivin
Eben
```

## Operasi yang Sering Dipakai

```java
import java.util.LinkedHashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> stok = new LinkedHashMap<>();
        stok.put("pena", 10);

        System.out.println(stok.get("buku"));
        System.out.println(stok.getOrDefault("buku", 0));
        System.out.println(stok.containsKey("pena"));

        stok.merge("pena", 5, Integer::sum);  // sudah ada: dijumlahkan
        stok.merge("buku", 3, Integer::sum);  // belum ada: disimpan
        System.out.println(stok);
    }
}
```

📌 Output:

```text
null
0
true
{pena=15, buku=3}
```

`get` mengembalikan `null` jika key tidak ada, atau jika value-nya memang `null`. Gunakan `containsKey` untuk membedakannya.

## Latihan

1. Hitung frekuensi huruf pada sebuah kata menggunakan `merge`.
2. Ganti `LinkedHashMap` dengan `TreeMap` pada contoh stok.

## Ringkasan

`Map` memetakan key unik ke value. `HashMap` untuk kebutuhan umum, `LinkedHashMap` untuk menjaga urutan, dan `EnumMap` untuk key enum.
