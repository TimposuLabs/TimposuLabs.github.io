---
sidebar_position: 3
title: 'Assertions: Equals dan Null'
---

**Assertion** adalah pernyataan yang memeriksa apakah hasil sesuai harapan. Jika tidak sesuai, test gagal. Method assertion tersedia di class `org.junit.jupiter.api.Assertions`.

## 📌 Method yang Dibahas

| Method | Lulus jika |
| --- | --- |
| `assertEquals(expected, actual)` | Kedua nilai sama |
| `assertNotEquals(unexpected, actual)` | Kedua nilai berbeda |
| `assertNull(actual)` | Nilai adalah `null` |
| `assertNotNull(actual)` | Nilai bukan `null` |

Semua method di atas menerima **pesan opsional** sebagai parameter terakhir. Pesan tersebut muncul saat test gagal.

:::warning
Perhatikan urutan parameter: **nilai harapan dulu, baru hasil aktual**. Jika terbalik, test tetap bisa lulus, tetapi pesan kegagalannya menyesatkan.
:::

## 1️⃣ Kode yang Diuji

Tambahkan method berikut ke `TokoUtils`:

```java
public String cariProduk(String kode) {
    return "BK-01".equals(kode) ? "Buku Java" : null;
}
```

## 2️⃣ Static Import

Tanpa *static import*, nama class harus selalu ditulis, misalnya `Assertions.assertEquals(...)`. Dengan *static import*, cukup tulis nama method-nya:

```java
import static org.junit.jupiter.api.Assertions.*;
```

## 3️⃣ Test

Execute dan assert boleh digabung dalam satu baris agar lebih ringkas:

```java
@Test
void hitungTotal() {
    TokoUtils toko = new TokoUtils();

    assertEquals(15000, toko.hitungTotal(5000, 3), "5000 x 3 harus 15000");
    assertNotEquals(5003, toko.hitungTotal(5000, 3), "Harga dan jumlah tidak boleh dijumlahkan");
}

@Test
void cariProduk() {
    TokoUtils toko = new TokoUtils();

    assertNotNull(toko.cariProduk("BK-01"), "Kode terdaftar harus ditemukan");
    assertNull(toko.cariProduk("XX-99"), "Kode tak terdaftar harus null");
}
```

## 💡 Bonus: `assertAll`

Secara normal, test berhenti pada assertion pertama yang gagal. Dengan `assertAll`, **semua** assertion tetap dijalankan dan seluruh kegagalan dilaporkan sekaligus:

```java
@Test
void beberapaPerhitunganTotal() {
    TokoUtils toko = new TokoUtils();

    assertAll("hitungTotal",
            () -> assertEquals(0, toko.hitungTotal(5000, 0)),
            () -> assertEquals(5000, toko.hitungTotal(5000, 1)),
            () -> assertEquals(10000, toko.hitungTotal(5000, 2)));
}
```

:::info
Daftar lengkap assertion ada di [JUnit User Guide](https://docs.junit.org/current/user-guide/).
:::
