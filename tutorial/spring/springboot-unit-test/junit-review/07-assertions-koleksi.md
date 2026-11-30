---
sidebar_position: 7
title: 'Assertions: Array, Iterable, dan Lines'
---

## 📌 Method yang Dibahas

| Method | Kegunaan |
| --- | --- |
| `assertArrayEquals` | Membandingkan isi dua array, elemen demi elemen |
| `assertIterableEquals` | Membandingkan isi dua `Iterable` secara berurutan |
| `assertLinesMatch` | Mencocokkan dua `List<String>`, mendukung regex |

## 1️⃣ `assertArrayEquals`

```java
@Test
void isiArray() {
    assertArrayEquals(new String[] {"S", "M", "L"}, toko.getUkuran());
}
```

Jangan memakai `assertEquals` untuk array, karena `equals()` pada array hanya membandingkan referensi. Coba ubah `"L"` menjadi `"XL"`: pesan kegagalan akan menunjukkan **index** elemen yang berbeda.

## 2️⃣ `assertIterableEquals`

`Iterable` adalah tipe yang elemennya bisa diulang dengan `for-each`, misalnya `ArrayList`, `LinkedList`, dan `TreeSet`.

```java
@Test
void isiIterable() {
    assertIterableEquals(List.of("Buku", "Alat Tulis", "Elektronik"), toko.getKategori());
}
```

:::warning
**Urutan diperhitungkan.** Untuk koleksi yang tidak menjamin urutan seperti `HashSet`, gunakan `assertEquals` antar `Set`.
:::

## 3️⃣ `assertLinesMatch`

Method ini berguna ketika sebagian teks **berubah-ubah**, misalnya nomor transaksi atau waktu. Tambahkan method berikut ke `TokoUtils`:

```java
public List<String> buatStruk(int total) {
    return List.of("TimposuMart", "No: " + System.currentTimeMillis(), "Total: " + total);
}
```

Setiap baris pada daftar harapan boleh berupa teks biasa atau **regex**:

```java
@Test
void barisStruk() {
    List<String> harapan = List.of("TimposuMart", "No: \\d+", "Total: 15000");

    assertLinesMatch(harapan, toko.buatStruk(15000));
}
```

Tersedia juga penanda *fast-forward* (`>> keterangan >>`) untuk melewati baris yang tidak ingin diperiksa:

```java
@Test
void barisStrukDenganFastForward() {
    List<String> harapan = List.of("TimposuMart", ">> baris lain >>", "Total: 15000");

    assertLinesMatch(harapan, toko.buatStruk(15000));
}
```
