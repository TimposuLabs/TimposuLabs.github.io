---
sidebar_position: 18
title: 'Java EntryMap'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membaca dan mengubah pasangan key-value melalui `Map.Entry`.
:::

Saat kita menyimpan data di Map, data disimpan dalam pair (key-value). Di Java collection, implementasi Pair di Map bernama `Entry`. `Entry` adalah interface sederhana yang berisikan method untuk mengambil key dan value.

Contoh:

```java
import java.util.HashMap;
import java.util.Map;
import java.util.Set;

public class DemoEntryMap {

	public static void main(String[] args) {
		
		Map<String, String> countrys = new HashMap<String, String>();
		countrys.put("th", "Thailand");
		countrys.put("cn", "China");
		countrys.put("my", "Malaysia");
		countrys.put("vn", "Vietnam");
		
		Set<Map.Entry<String, String>> entryCountrys = countrys.entrySet();
		
		for (var country : entryCountrys) {
			System.out.println(country.getKey() + " : " + country.getValue());
		}

	}

}
```

Output:

```text
th : Thailand
vn : Vietnam
cn : China
my : Malaysia
```

Urutan pada `HashMap` tidak dijamin.

## `setValue` dan `Map.entry`

`setValue` pada entry dari `entrySet()` mengubah value di map aslinya. Static method `Map.entry` membuat entry yang **tidak dapat diubah**.

```java
import java.util.LinkedHashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> harga = new LinkedHashMap<>();
        harga.put("pena", 3000);
        harga.put("buku", 12000);

        for (Map.Entry<String, Integer> entry : harga.entrySet()) {
            entry.setValue(entry.getValue() + 500);
        }
        System.out.println(harga);

        Map.Entry<String, Integer> tetap = Map.entry("tas", 90000);
        try {
            tetap.setValue(1);
        } catch (UnsupportedOperationException e) {
            System.out.println("Map.entry tidak dapat diubah");
        }
    }
}
```

📌 Output:

```text
{pena=3500, buku=12500}
Map.entry tidak dapat diubah
```

## Latihan

1. Cari key dengan value terbesar menggunakan `entrySet`.
2. Ubah semua nama negara menjadi huruf besar dengan `setValue`.

## Ringkasan

`Map.Entry` mewakili satu pasangan. Iterasi `entrySet()` memberi akses ke key dan value sekaligus.
