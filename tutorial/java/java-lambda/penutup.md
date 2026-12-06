---
sidebar_position: 12
title: 'Penutup Java Lambda'
---

## Ringkasan Konsep

| Konsep | Inti |
| --- | --- |
| Lambda | Cara ringkas membuat implementasi functional interface |
| Functional interface | Interface dengan tepat satu method abstract; `@FunctionalInterface` opsional |
| Variable capture | Variabel lokal harus *effectively final* |
| `this` | Menunjuk object di sekitar lambda |
| `java.util.function` | `Consumer`, `Function`, `Predicate`, `Supplier`, dan variasinya |
| Komposisi | `andThen`, `compose`, `and`, `or`, `negate`, `thenComparing` |
| Method reference | Static, instance dari object, instance dari tipe, dan constructor |
| Lazy | `Supplier` menunda eksekusi, tetapi tidak menyimpan hasil |
| `Optional` | Membantu menangani nilai kosong, bukan jaminan bebas error |
| Exception | Interface bawaan umumnya tidak mengizinkan checked exception |

## Cek Pemahaman

Coba jawab tanpa melihat materi:

1. Apa syarat sebuah interface dapat diimplementasikan dengan lambda?
2. Mengapa variabel lokal yang diubah tidak dapat dipakai di dalam lambda?
3. Apa perbedaan `this` pada lambda dan anonymous class?
4. Sebutkan empat jenis method reference.
5. Apa perbedaan `orElse` dan `orElseGet`?
6. Mengapa `Function` tidak dapat langsung memakai method yang melempar `IOException`?

## Belajar Apa Selanjutnya?

| Materi | Manfaat |
| --- | --- |
| [Java Stream](/java/java-stream) | Memproses kumpulan data dengan rangkaian operasi berbasis lambda |
| [Java Collection](/java/java-collection) | Memahami struktur data tempat lambda sering dipakai |
| [Java Unit Test](/java/java-unit-test) | Menguji perilaku program |

## Referensi

* [dev.java: Lambda Expressions](https://dev.java/learn/lambdas/)
* [Java SE 21: Package java.util.function](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/package-summary.html)
