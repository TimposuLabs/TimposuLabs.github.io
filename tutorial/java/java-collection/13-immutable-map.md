---
sidebar_position: 15
title: 'Immutable Map'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membuat map yang tidak dapat diubah.
:::

Sama seperti `List` dan `Set`, pada `Map` juga kita dapat membuatnya menjadi Immutable.

 | Method | Keterangan |
 |---|---|
 | `Collections.emptyMap()` | Map kosong yang tidak dapat diubah |
 | `Collections.unmodifiableMap(map)` | Tampilan read-only; ikut berubah jika map sumber diubah |
 | `Collections.singletonMap(key, value)` | Map yang tidak dapat diubah, berisi satu pasangan |
 | `Map.of(...)` | Map tidak dapat diubah, hingga 10 pasangan |
 | `Map.ofEntries(...)` | Map tidak dapat diubah dari sejumlah `Map.entry` |
 | `Map.copyOf(map)` | Salinan yang tidak dapat diubah |

Contoh:

```java
import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

public class DemoImmutableMap {

	public static void main(String[] args) {
		
		// Membuat Map Kosong
		Map<String, String> emptyMap = Collections.emptyMap();
		// Membuat Map dengan satu elemen
		Map<String, String> singelMap = Collections.singletonMap("name", "Ucup");
		
		// Membuat Map Mutable
		Map<String, String> mutableMap = new HashMap<String, String>();
		mutableMap.put("id", "Indonesia");
		mutableMap.put("jp", "Japan");
		
		// Membuat tampilan read-only dari map mutable
		Map<String, String> immutableMap = Collections.unmodifiableMap(mutableMap);
		
		// Menjadikan Map Immutable dengan banyak elemen
		Map<String, String> listImmutableMap = Map.of(
					"ec", "Ecuador",
					"de", "Germany",
					"vn", "Vietnam"					
				);
		
//		listImmutableMap.put("us", "United State"); // Error
	}

}
```

## `ofEntries` dan `copyOf`

```java
import java.util.Collections;
import java.util.HashMap;
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Map<String, String> sumber = new HashMap<>(Map.ofEntries(
                Map.entry("id", "Indonesia"),
                Map.entry("jp", "Japan")));

        Map<String, String> tampilan = Collections.unmodifiableMap(sumber);
        Map<String, String> salinan = Map.copyOf(sumber);

        sumber.put("vn", "Vietnam");

        System.out.println(new TreeMap<>(tampilan));
        System.out.println(new TreeMap<>(salinan));
    }
}
```

📌 Output:

```text
{id=Indonesia, jp=Japan, vn=Vietnam}
{id=Indonesia, jp=Japan}
```

`Map.of`, `Map.ofEntries`, dan `Map.copyOf` menolak key atau value `null`. `Map.of` dan `Map.ofEntries` juga menolak key duplikat. Urutan iterasinya tidak dijamin, karena itu contoh ini memakai `TreeMap` saat mencetak.

## Latihan

1. Buat map kode provinsi dengan `Map.ofEntries`.
2. Coba `Map.of` dengan dua key yang sama.

## Ringkasan

`unmodifiableMap` adalah tampilan read-only, sedangkan `Map.copyOf` membuat salinan yang tidak dapat diubah.
