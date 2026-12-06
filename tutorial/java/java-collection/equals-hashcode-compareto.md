---
sidebar_position: 7
title: 'equals, hashCode, dan compareTo'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menjelaskan bagaimana `HashSet`, `HashMap`, `TreeSet`, dan `TreeMap` menentukan bahwa dua data itu sama.
:::

Dasar `equals()` dan `hashCode()` dibahas pada materi [Class Object](/java/java-oop/class-object-java). Di sini kita melihat dampaknya pada collection.

## Dua Cara Menentukan Kesamaan

| Collection | Penentu kesamaan |
| --- | --- |
| `ArrayList`, `LinkedList` (`contains`, `remove(Object)`) | `equals()` |
| `HashSet`, `HashMap`, `LinkedHashSet`, `LinkedHashMap` | `hashCode()` lalu `equals()` |
| `TreeSet`, `TreeMap` | `compareTo()` atau `Comparator`; hasil `0` dianggap sama |

## Tanpa `equals` dan `hashCode`

Secara bawaan, dua object berbeda dianggap tidak sama walaupun isinya sama.

```java
import java.util.HashSet;
import java.util.Set;

public class Main {
    static class TanpaOverride {
        final String nim;

        TanpaOverride(String nim) {
            this.nim = nim;
        }
    }

    record Mahasiswa(String nim) {} // equals dan hashCode dibuat otomatis

    public static void main(String[] args) {
        Set<TanpaOverride> a = new HashSet<>();
        a.add(new TanpaOverride("001"));
        a.add(new TanpaOverride("001"));
        System.out.println(a.size());
        System.out.println(a.contains(new TanpaOverride("001")));

        Set<Mahasiswa> b = new HashSet<>();
        b.add(new Mahasiswa("001"));
        b.add(new Mahasiswa("001"));
        System.out.println(b.size());
        System.out.println(b.contains(new Mahasiswa("001")));
    }
}
```

📌 Output:

```text
2
false
1
true
```

Aturan terpentingnya: **jika dua object sama menurut `equals()`, nilai `hashCode()` keduanya harus sama.** Karena itu, keduanya selalu di-*override* bersama.

## Jangan Mengubah Key

Jika field yang dipakai `hashCode()` berubah **setelah** object masuk ke `HashSet`, object tersebut dapat tidak ditemukan lagi.

```java
import java.util.HashSet;
import java.util.Objects;
import java.util.Set;

public class Main {
    static class Akun {
        String username;

        Akun(String username) {
            this.username = username;
        }

        @Override
        public boolean equals(Object o) {
            return o instanceof Akun lain && Objects.equals(username, lain.username);
        }

        @Override
        public int hashCode() {
            return Objects.hashCode(username);
        }
    }

    public static void main(String[] args) {
        Set<Akun> data = new HashSet<>();
        Akun akun = new Akun("budi");
        data.add(akun);

        System.out.println(data.contains(akun));
        akun.username = "santi";
        System.out.println(data.contains(akun));
        System.out.println(data.size());
    }
}
```

📌 Output:

```text
true
false
1
```

Object-nya masih ada di dalam set, tetapi pencarian memakai nilai hash yang baru. Gunakan field yang **tidak berubah** sebagai dasar kesamaan, misalnya dengan `record`.

## `TreeSet` Memakai `compareTo`

`TreeSet` **tidak** memakai `equals()` untuk menentukan duplikat. Jika comparator menghasilkan `0`, data kedua dianggap duplikat.

```java
import java.util.Comparator;
import java.util.Set;
import java.util.TreeSet;

public class Main {
    record Siswa(int nis, String nama) {}

    public static void main(String[] args) {
        Set<Siswa> hanyaNama = new TreeSet<>(Comparator.comparing(Siswa::nama));
        hanyaNama.add(new Siswa(1, "Ade"));
        hanyaNama.add(new Siswa(2, "Ade"));
        System.out.println(hanyaNama);

        Set<Siswa> namaLaluNis = new TreeSet<>(
                Comparator.comparing(Siswa::nama).thenComparingInt(Siswa::nis));
        namaLaluNis.add(new Siswa(1, "Ade"));
        namaLaluNis.add(new Siswa(2, "Ade"));
        System.out.println(namaLaluNis);
    }
}
```

📌 Output:

```text
[Siswa[nis=1, nama=Ade]]
[Siswa[nis=1, nama=Ade], Siswa[nis=2, nama=Ade]]
```

Pada contoh pertama, siswa dengan NIS 2 **tidak tersimpan**, tanpa pesan error. Tambahkan pembanding lanjutan dengan `thenComparing` sampai hasil `0` benar-benar berarti data yang sama.

Penjelasan `Comparable` dan `Comparator` ada di [Java Comparable](/blog/java-comparable-interface) dan [Java Comparator](/blog/java-comparator-interface).

## Latihan

1. Buat class `Buku` yang dianggap sama berdasarkan ISBN, lalu uji dengan `HashSet`.
2. Buat `TreeSet` produk yang diurutkan berdasarkan harga tanpa menghilangkan produk berharga sama.

## Ringkasan

Collection berbasis hash memakai `hashCode()` dan `equals()`. Collection terurut memakai hasil perbandingan. Usahakan keduanya selaras, dan jangan mengubah key setelah disimpan.
