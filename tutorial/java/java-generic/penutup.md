---
sidebar_position: 13
title: 'Penutup'
---

Generics merupakan fitur yang sangat berguna dalam pemrograman Java yang memungkinkan kita membuat kode yang dapat digeneralisasi dan dapat bekerja dengan berbagai jenis tipe data. Dengan menggunakan generics, kita dapat meningkatkan keamanan tipe dan reusable code dalam pengembangan perangkat lunak.

## Ringkasan Konsep

| Konsep | Inti |
| --- | --- |
| Generic class, method, interface | Tipe ditentukan melalui type parameter |
| Type erasure | `T` diganti batas pertamanya, atau `Object` jika tanpa batas |
| Invariant | `List<Integer>` bukan subtipe `List<Number>` |
| `? extends T` | Baca sebagai `T` |
| `? super T` | Masukkan `T`; hasil baca hanya terjamin `Object` |
| `?` | Tipe tidak diketahui |
| PECS | Producer Extends, Consumer Super |
| Bounded type | Membatasi tipe dan membuka method milik batasnya |
| Raw type | Hindari; sebagian pemeriksaan tipe hilang |

## Cek Pemahaman

Coba jawab tanpa melihat materi:

1. Mengapa `Box<String>` tidak dapat diberikan ke parameter `Box<Object>`?
2. Apakah nilai dari `Box<? super String>` dapat langsung disimpan ke variabel `String`?
3. Parameter mana yang memakai `extends` pada method `salin(sumber, tujuan)`?
4. Mengapa `new T()` tidak diperbolehkan?
5. Apa arti peringatan *unchecked*?

## Lihat juga

* [Java Comparable Interface](/blog/java-comparable-interface)
* [Java Comparator Interface](/blog/java-comparator-interface)
* [Java Collection](/java/java-collection)
* [Dokumentasi Oracle: Generics](https://docs.oracle.com/javase/tutorial/java/generics/index.html)
