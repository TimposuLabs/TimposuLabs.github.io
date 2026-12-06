---
sidebar_position: 30
title: 'Penutup Java Collection'
---

## Ringkasan Konsep

| Konsep | Inti |
| --- | --- |
| `Iterable` dan `Iterator` | Dasar *for-each* dan penghapusan yang aman |
| `List` | Berurutan, berindeks, boleh duplikat |
| `Set` | Elemen unik |
| `Queue` dan `Deque` | Antrian, prioritas, dan tumpukan |
| `Map` | Pasangan key-value; bukan turunan `Collection` |
| Kesamaan data | `equals` dan `hashCode`, atau hasil perbandingan |
| Unmodifiable dan salinan | `unmodifiableXxx` adalah tampilan; `copyOf` membuat salinan yang tidak dapat diubah |
| Sorted dan Navigable | Data terurut dengan operasi navigasi |
| Sequenced (Java 21) | `getFirst`, `getLast`, `reversed` |
| Concurrent | Collection untuk banyak thread |

## Cek Pemahaman

Coba jawab tanpa melihat materi:

1. Mengapa mengubah list di dalam *for-each* dapat memunculkan exception?
2. Apa perbedaan `Collections.unmodifiableList` dan `List.copyOf`?
3. Apa yang terjadi jika comparator `TreeSet` menghasilkan `0` untuk dua object berbeda?
4. Mengapa data harus terurut sebelum `binarySearch`?
5. Apakah mencetak `PriorityQueue` menampilkan data sesuai prioritas?
6. Pasangan method apa yang membuat `Deque` berperilaku sebagai stack?

## Belajar Apa Selanjutnya?

| Materi | Manfaat |
| --- | --- |
| [Java Lambda](/java/java-lambda) | Menulis perilaku untuk `removeIf`, `sort`, dan `forEach` secara ringkas |
| [Java Stream](/java/java-stream) | Mengolah data collection secara deklaratif |
| [Java Unit Test](/java/java-unit-test) | Memastikan kode bekerja sesuai harapan |

## Referensi

* [Java SE 21: Package java.util](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/package-summary.html)
* [JEP 431: Sequenced Collections](https://openjdk.org/jeps/431)
