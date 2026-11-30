---
sidebar_position: 6
title: 'Assertions: Boolean dan Referensi Objek'
---

## 📌 Method yang Dibahas

| Method | Lulus jika |
| --- | --- |
| `assertTrue(kondisi)` | Kondisi bernilai `true` |
| `assertFalse(kondisi)` | Kondisi bernilai `false` |
| `assertSame(a, b)` | `a` dan `b` merujuk ke **objek yang sama** |
| `assertNotSame(a, b)` | `a` dan `b` merujuk ke objek yang berbeda |

## 1️⃣ Kode yang Diuji

Tambahkan field dan method berikut ke `TokoUtils` (jangan lupa `import java.util.List;`):

```java
private final String[] ukuran = {"S", "M", "L"};
private final List<String> kategori = List.of("Buku", "Alat Tulis", "Elektronik");

public boolean stokCukup(int stok, int diminta) {
    return stok >= diminta;
}

public String[] getUkuran() {
    return ukuran.clone(); // kembalikan salinan
}

public List<String> getKategori() {
    return kategori;
}
```

## 2️⃣ Test `true` dan `false`

```java
@Test
void stokCukup() {
    assertTrue(toko.stokCukup(10, 10), "Stok pas harus dianggap cukup");
    assertFalse(toko.stokCukup(9, 10), "Stok kurang harus ditolak");
}
```

Perhatikan data yang dipilih: `10, 10` dan `9, 10` berada tepat di **batas** aturan. Jika seseorang tidak sengaja mengubah `>=` menjadi `>`, test ini akan gagal. Jika hanya diuji dengan `10, 5`, kesalahan tersebut tidak akan ketahuan.

## 3️⃣ Test Referensi Objek

```java
@Test
void referensiObjek() {
    assertSame(toko.getKategori(), toko.getKategori(), "Harus objek yang sama");
    assertNotSame(toko.getUkuran(), toko.getUkuran(), "Array harus berupa salinan baru");
}
```

* `getKategori()` selalu mengembalikan objek `List` yang sama. Ini aman karena `List.of()` tidak bisa diubah.
* `getUkuran()` mengembalikan salinan, sehingga kode luar tidak bisa mengubah isi array asli.

## ⚖️ `assertSame` vs `assertEquals`

| | `assertEquals` | `assertSame` |
| --- | --- | --- |
| **Cara membandingkan** | `equals()` | `==` (referensi) |
| **Pertanyaan** | Apakah isinya sama? | Apakah ini objek yang persis sama? |

:::warning
Hindari memakai `assertSame` untuk membandingkan isi `String` atau angka. Hasilnya bergantung pada cara Java menyimpan objek tersebut di memori. Gunakan `assertEquals`.
:::
