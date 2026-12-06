---
sidebar_position: 29
title: 'Memilih Collection'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memilih collection berdasarkan kebutuhan program.
:::

## Pertanyaan Panduan

1. Apakah datanya berupa **pasangan key-value**? Pilih keluarga `Map`.
2. Apakah data **tidak boleh duplikat**? Pilih `Set`.
3. Apakah data diproses berdasarkan **giliran** atau **prioritas**? Pilih `Queue` atau `Deque`.
4. Selain itu, jika perlu urutan dan indeks, pilih `List`.
5. Apakah urutan penting? Urutan **pemasukan** atau urutan **nilai**?

| Kebutuhan | Pilihan umum |
| --- | --- |
| Daftar berindeks | `ArrayList` |
| Data unik, urutan tidak penting | `HashSet` |
| Data unik, urutan pemasukan | `LinkedHashSet` |
| Data unik, selalu terurut | `TreeSet` |
| Key-value, urutan tidak penting | `HashMap` |
| Key-value, urutan pemasukan | `LinkedHashMap` |
| Key-value, key terurut | `TreeMap` |
| Antrian FIFO atau tumpukan LIFO | `ArrayDeque` |
| Antrian berprioritas | `PriorityQueue` |
| Key atau elemen berupa enum | `EnumMap`, `EnumSet` |
| Dipakai banyak thread | [Concurrent Collection](./concurrent-collection.md) |

## Perbandingan Kompleksitas

Nilai berikut adalah **kompleksitas waktu** yang umum, bukan hasil pengukuran kecepatan.

| Struktur | Akses indeks | Cari | Tambah | Hapus |
| --- | --- | --- | --- | --- |
| `ArrayList` | O(1) | O(n) | O(1) *amortized* di akhir; O(n) di tengah | O(n); O(1) di akhir |
| `LinkedList` | O(n) | O(n) | O(1) di ujung | O(1) di ujung; O(n) jika harus mencari |
| `HashSet`, `HashMap` | Tidak ada | O(1) rata-rata | O(1) rata-rata | O(1) rata-rata |
| `TreeSet`, `TreeMap` | Tidak ada | O(log n) | O(log n) | O(log n) |
| `ArrayDeque` | Tidak ada | O(n) | O(1) *amortized* di ujung | O(1) di ujung |
| `PriorityQueue` | Tidak ada | O(n) | O(log n) | O(log n) untuk elemen terdepan |

Kinerja `HashSet` dan `HashMap` bergantung pada kualitas `hashCode()`.

:::tip
Mulailah dengan pilihan paling umum, yaitu `ArrayList`, `HashSet`, `HashMap`, atau `ArrayDeque`. Ganti jika ada kebutuhan yang jelas. Gunakan tipe interface pada deklarasi, misalnya `List<String> data = new ArrayList<>();`.
:::

## Contoh: Satu Data, Beberapa Pilihan

```java
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        List<String> pesanan = List.of("kopi", "teh", "kopi", "jus", "kopi");

        List<String> semua = new ArrayList<>(pesanan);
        Set<String> unik = new LinkedHashSet<>(pesanan);
        Set<String> terurut = new TreeSet<>(pesanan);

        Map<String, Integer> jumlah = new HashMap<>();
        for (String menu : pesanan) {
            jumlah.merge(menu, 1, Integer::sum);
        }

        System.out.println(semua);
        System.out.println(unik);
        System.out.println(terurut);
        System.out.println(jumlah.get("kopi"));
    }
}
```

📌 Output:

```text
[kopi, teh, kopi, jus, kopi]
[kopi, teh, jus]
[jus, kopi, teh]
3
```

## Latihan

Tentukan collection untuk: antrian tiket, daftar tag unik yang tampil sesuai abjad, nilai siswa berdasarkan NIS, dan fitur *undo*. Jelaskan alasannya.

## Ringkasan

Pilih berdasarkan **bentuk data**, kebutuhan **keunikan** dan **urutan**, operasi yang paling sering dipakai, serta kebutuhan multi-thread.
