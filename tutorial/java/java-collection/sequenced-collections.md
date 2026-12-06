---
sidebar_position: 19
title: 'Sequenced Collections (Java 21)'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu mengakses elemen pertama dan terakhir serta membalik urutan dengan cara yang seragam.
:::

## Pengertian

Sebelum Java 21, cara mengambil elemen pertama dan terakhir berbeda-beda. Contohnya, `list.get(0)`, `deque.getFirst()`, dan `sortedSet.first()`.

**Java 21** menambahkan tiga interface untuk collection yang memiliki urutan jelas:

| Interface | Contoh yang termasuk |
| --- | --- |
| `SequencedCollection` | `List`, `Deque` |
| `SequencedSet` | `LinkedHashSet`, `SortedSet` |
| `SequencedMap` | `LinkedHashMap`, `SortedMap` |

`HashSet` dan `HashMap` tidak termasuk, karena urutannya tidak dijamin.

## `SequencedCollection`

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> data = new ArrayList<>(List.of("B", "C"));

        data.addFirst("A");
        data.addLast("D");

        System.out.println(data);
        System.out.println(data.getFirst());
        System.out.println(data.getLast());
        System.out.println(data.reversed());

        System.out.println(data.removeFirst());
        System.out.println(data);
    }
}
```

📌 Output:

```text
[A, B, C, D]
A
D
[D, C, B, A]
A
[B, C, D]
```

`getFirst()` dan `getLast()` pada collection kosong akan melempar `NoSuchElementException`.

## `reversed()` Adalah Tampilan

`reversed()` **tidak menyalin** data. Perubahan pada collection asli terlihat pada tampilan terbaliknya.

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> asli = new ArrayList<>(List.of(1, 2, 3));
        List<Integer> terbalik = asli.reversed();

        asli.add(4);

        System.out.println(terbalik);
    }
}
```

📌 Output:

```text
[4, 3, 2, 1]
```

## `SequencedSet` dan `SequencedMap`

```java
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;

public class Main {
    public static void main(String[] args) {
        var kota = new LinkedHashSet<String>();
        kota.add("Palu");
        kota.add("Solo");
        kota.addFirst("Ambon");
        kota.addFirst("Solo"); // sudah ada: dipindahkan ke depan

        System.out.println(kota);
        System.out.println(kota.reversed());

        var negara = new LinkedHashMap<String, String>();
        negara.put("id", "Indonesia");
        negara.put("jp", "Japan");
        negara.putFirst("my", "Malaysia");

        System.out.println(negara);
        System.out.println(negara.firstEntry().getKey());
        System.out.println(negara.lastEntry().getValue());
        System.out.println(negara.reversed());
    }
}
```

📌 Output:

```text
[Solo, Ambon, Palu]
[Palu, Ambon, Solo]
{my=Malaysia, id=Indonesia, jp=Japan}
my
Japan
{jp=Japan, id=Indonesia, my=Malaysia}
```

:::note
`SortedSet` dan `SortedMap` termasuk keluarga *sequenced*, tetapi posisi elemennya ditentukan oleh pengurutan. Karena itu, operasi seperti `addFirst` atau `putFirst` tidak didukung pada keduanya.
:::

## Latihan

1. Buat riwayat halaman memakai `LinkedHashSet`, dengan halaman yang baru dibuka dipindahkan ke urutan terakhir.
2. Cetak isi sebuah `List` dari belakang memakai `reversed()`.

## Ringkasan

Sejak Java 21, collection berurutan memiliki method seragam seperti `getFirst`, `getLast`, dan `reversed`. Ingat bahwa `reversed()` adalah tampilan.
