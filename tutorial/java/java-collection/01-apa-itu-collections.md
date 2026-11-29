---
sidebar_position: 1
title: 'Apa itu Java Collection?'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menjelaskan kegunaan Java Collections Framework dan interface utamanya.
:::

## Pengertian

**Java Collections Framework** adalah kumpulan **interface** dan **class** bawaan Java untuk menyimpan serta mengolah sekumpulan data. Framework ini tersedia sejak Java 1.2, dan sebagian besar berada di package `java.util`.

## Mengapa Tidak Cukup dengan Array?

| Array | Collection |
| --- | --- |
| Ukurannya tetap setelah dibuat | Umumnya dapat bertambah dan berkurang |
| Operasi seperti cari dan hapus harus dibantu kode lain | Menyediakan banyak operasi siap pakai |
| Satu bentuk struktur | Tersedia `List`, `Set`, `Queue`, `Map`, dan lainnya |
| Dapat menyimpan tipe primitif | Menyimpan object; primitif memakai wrapper class |

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        String[] array = {"Ucup", "Ade"};
        System.out.println(Arrays.toString(array));

        List<String> list = new ArrayList<>(List.of("Ucup", "Ade"));
        list.add("Restu");
        list.remove("Ade");
        System.out.println(list);
        System.out.println(list.contains("Restu"));
    }
}
```

📌 Output:

```text
[Ucup, Ade]
[Ucup, Restu]
true
```

## Interface Utama

| Interface | Sifat utama |
| --- | --- |
| `List` | Berurutan, berindeks, boleh duplikat |
| `Set` | Tidak boleh duplikat |
| `Queue` | Antrian pemrosesan |
| `Deque` | Dapat diakses dari dua ujung |
| `Map` | Pasangan key-value |

`List`, `Set`, dan `Queue` adalah turunan interface `Collection`, sedangkan `Deque` adalah turunan `Queue`. **`Map` bukan turunan `Collection`**, tetapi tetap bagian dari Collections Framework.

## Struktur

Berikut struktur dari Java Collection:

![](/img/java/java-collection.png)

_source: https://miro.medium.com/v2/resize:fit:1400/1*2hgLstie4gxpXUUzgAkGgg.png_

## Latihan

1. Sebutkan satu contoh data untuk `List`, `Set`, dan `Map`.
2. Ubah contoh di atas agar `list` berisi angka.

## Ringkasan

Collections Framework menyediakan struktur data siap pakai. Pilih interface berdasarkan sifat data yang dibutuhkan.
