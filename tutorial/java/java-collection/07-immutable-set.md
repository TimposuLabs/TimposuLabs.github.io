---
sidebar_position: 9
title: 'Immutable Set'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membuat set yang tidak dapat diubah dan memahami perbedaannya dengan tampilan read-only.
:::

Sama seperti `List`, secara default `Set` bersifat mutable. Set yang tidak dapat diubah berguna saat kita ingin mencegah elemennya diubah di tempat lain.

:::info
__Baca Selengkapnya Contohnya Pada__: [Immutable List](/java/java-collection/immutable-list)
:::

Beberapa method Immutable Collections yang bisa digunakan:

| Method | Keterangan |
|---|---|
| `Collections.unmodifiableSet(set)` | Tampilan read-only dari set; ikut berubah jika set sumber diubah |
| `Collections.singleton(item)` | Set yang tidak dapat diubah, berisi 1 elemen |
| `Collections.emptySet()` | Set kosong yang tidak dapat diubah |
| `Set.of(...)` | Set tidak dapat diubah; menolak `null` dan argumen duplikat |
| `Set.copyOf(collection)` | Salinan yang tidak dapat diubah; duplikat disatukan, `null` ditolak |

Contoh:

```java
import java.util.Collections;
import java.util.HashSet;
import java.util.Set;

public class DemoImmutableSet {
	
	public static void main(String[] args) {
		
		Set<String> namesEmpty = Collections.emptySet(); // membuat element Set kosong
		Set<String> namesSingle = Collections.singleton("Ucup"); // hanya bisa memasukkan 1 elemen
		
		Set<String> names = new HashSet<String>();
		names.add("Ucup");
		names.add("Ade");
		names.add("Gandi");
		
		Set<String> namesImmutable = Collections.unmodifiableSet(names); // membuat tampilan read-only
		
		Set<String> namesElements = Set.of("Ucup", "Budi", "Angga");  
		
//		 namesSingle.add("Ojo");	// Error
//		 namesImmutable.remove("Ade"); // Error
//		namesElements.add("Recky"); // Error
	}

}
```

## `Set.of` dan `Set.copyOf`

```java
import java.util.List;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        try {
            Set.of("Ade", "Ade");
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }

        Set<String> unik = Set.copyOf(List.of("Ade", "Ade"));
        System.out.println(unik);
    }
}
```

📌 Output:

```text
duplicate element: Ade
[Ade]
```

Urutan iterasi pada `Set.of` dan `Set.copyOf` tidak dijamin.

## Latihan

1. Tambahkan data ke `names` setelah membuat `namesImmutable`, lalu cetak `namesImmutable`.
2. Coba `Set.of` dengan nilai `null`.

## Ringkasan

Sama seperti list, `unmodifiableSet` adalah tampilan, sedangkan `Set.copyOf` membuat salinan yang tidak dapat diubah.
