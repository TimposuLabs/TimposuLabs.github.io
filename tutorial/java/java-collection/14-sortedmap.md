---
sidebar_position: 16
title: 'Java SortedMap'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menjaga key `Map` tetap terurut.
:::

`SortedMap` adalah interface turunan `Map` yang menjaga **key** tetap terurut, sesuai `Comparable` milik key atau `Comparator`. Implementasi yang umum adalah `TreeMap`.

Contoh:

```java
import java.util.Comparator;
import java.util.SortedMap;
import java.util.TreeMap;

public class DemoSortedMap {
	
	public static void main(String[] args) {
		
		// membuat comparator
		Comparator<String> comparator = new Comparator<String>() {
			
			@Override
			public int compare(String o1, String o2) {
				// membuat compare descending
				return o2.compareTo(o1);
			}
		};
		
		SortedMap<String, String> countrys = new TreeMap<String, String>(comparator);
		countrys.put("th", "Thailand");
		countrys.put("cn", "China");
		countrys.put("my", "Malaysia");
		countrys.put("vn", "Vietnam");
		
		for (var key : countrys.keySet()) {
			System.out.println(key);
		}
	}
	
}
```

📌 Output:

```text
vn
th
my
cn
```

 
 ## Immutable SortedMap

 ```java
// Immutable SortedMap
SortedMap<String, String> immutableSortedMap = Collections.unmodifiableSortedMap(countrys);

// immutableSortedMap.put("rs", "Russia"); // Error

// Membuat empty SortedMap
SortedMap<String, String> emptySortedMap = Collections.emptySortedMap();
 ```

## Latihan

1. Gunakan `firstKey`, `lastKey`, `headMap`, dan `tailMap`.
2. Ganti comparator contoh dengan `Comparator.reverseOrder()`.

## Ringkasan

`SortedMap` mengurutkan berdasarkan key, dan dua key yang hasil perbandingannya `0` dianggap sama.
