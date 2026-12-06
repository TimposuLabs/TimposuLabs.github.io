---
sidebar_position: 3
title: 'Iterasi dan Modifikasi'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu mengubah isi collection dengan aman saat melakukan iterasi.
:::

## Masalah: Mengubah Saat Iterasi

*for-each* bekerja memakai `Iterator`. Jika collection diubah **langsung** (misalnya dengan `list.remove`) saat iterasi berlangsung, iterator pada banyak collection, seperti `ArrayList` dan `HashMap`, akan melempar `ConcurrentModificationException`.

```java
import java.util.ArrayList;
import java.util.ConcurrentModificationException;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> angka = new ArrayList<>(List.of(1, 2, 3, 4));

        try {
            for (Integer n : angka) {
                if (n % 2 == 1) {
                    angka.remove(n);
                }
            }
        } catch (ConcurrentModificationException e) {
            System.out.println("ConcurrentModificationException");
        }
    }
}
```

📌 Output:

```text
ConcurrentModificationException
```

Exception ini dapat terjadi walaupun program hanya memiliki **satu thread**. Pemeriksaannya disebut *fail-fast* dan bersifat *best-effort*, yaitu membantu menemukan bug, tetapi tidak dijamin selalu muncul. Jangan menulis logika yang bergantung padanya.

## Cara 1: `Iterator.remove()`

```java
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> angka = new ArrayList<>(List.of(1, 2, 3, 4, 5));

        Iterator<Integer> iterator = angka.iterator();
        while (iterator.hasNext()) {
            if (iterator.next() % 2 == 1) {
                iterator.remove();
            }
        }

        System.out.println(angka);
    }
}
```

📌 Output:

```text
[2, 4]
```

Panggil `next()` lebih dulu. Setiap `next()` hanya boleh diikuti paling banyak **satu** `remove()`.

## Cara 2: `removeIf`

Untuk menghapus berdasarkan syarat, `removeIf` adalah cara yang paling ringkas.

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> angka = new ArrayList<>(List.of(1, 2, 3, 4, 5));

        angka.removeIf(n -> n % 2 == 1);

        System.out.println(angka);
    }
}
```

📌 Output:

```text
[2, 4]
```

## `ListIterator`

`ListIterator` khusus untuk `List`. Iterator ini dapat bergerak maju dan mundur, mengganti elemen dengan `set`, serta menambah elemen dengan `add`.

```java
import java.util.ArrayList;
import java.util.List;
import java.util.ListIterator;

public class Main {
    public static void main(String[] args) {
        List<String> kota = new ArrayList<>(List.of("solo", "palu"));

        ListIterator<String> iterator = kota.listIterator();
        while (iterator.hasNext()) {
            String nama = iterator.next();
            iterator.set(nama.toUpperCase());
            if (nama.equals("solo")) {
                iterator.add("MEDAN");
            }
        }
        System.out.println(kota);

        while (iterator.hasPrevious()) {
            System.out.println(iterator.previousIndex() + " " + iterator.previous());
        }
    }
}
```

📌 Output:

```text
[SOLO, MEDAN, PALU]
2 PALU
1 MEDAN
0 SOLO
```

## Jebakan `remove` pada `List<Integer>`

`List` memiliki dua method `remove`: berdasarkan **indeks** dan berdasarkan **object**.

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> angka = new ArrayList<>(List.of(10, 20, 30));

        angka.remove(1);                    // indeks 1
        System.out.println(angka);

        angka.remove(Integer.valueOf(30));  // object bernilai 30
        System.out.println(angka);
    }
}
```

📌 Output:

```text
[10, 30]
[10]
```

## Latihan

1. Hapus semua nama yang lebih pendek dari empat huruf memakai `Iterator`, lalu ulangi dengan `removeIf`.
2. Gunakan `ListIterator` untuk menyisipkan `0` setelah setiap angka negatif.

## Ringkasan

Jangan mengubah susunan collection secara langsung di dalam *for-each*. Gunakan `removeIf`, `Iterator.remove()`, atau `ListIterator`.
