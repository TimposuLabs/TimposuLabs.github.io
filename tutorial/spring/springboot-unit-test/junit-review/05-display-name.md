---
sidebar_position: 5
title: 'Nama Tampilan Test'
---

Secara default, hasil test menampilkan nama method. Developer bisa memahaminya, tetapi laporan yang dibaca QA atau project manager akan lebih jelas jika memakai kalimat biasa.

## 1️⃣ `@DisplayName`

Nama tampilan boleh berisi spasi, karakter khusus, bahkan emoji:

```java
@Test
@DisplayName("Total belanja = harga x jumlah")
void hitungTotal() {
    assertEquals(15000, toko.hitungTotal(5000, 3));
}
```

## 2️⃣ Display Name Generator

Menulis `@DisplayName` satu per satu bisa melelahkan. JUnit dapat membuat nama tampilan secara otomatis lewat anotasi `@DisplayNameGeneration` di level class.

| Generator | Hasil untuk method `stok_pas_dianggap_cukup()` |
| --- | --- |
| `Standard` (default) | `stok_pas_dianggap_cukup()` |
| `Simple` | `stok_pas_dianggap_cukup` (tanda kurung kosong dihilangkan) |
| `ReplaceUnderscores` | `stok pas dianggap cukup` |
| `IndicativeSentences` | Menggabungkan nama class dan nama method menjadi satu kalimat |

Contoh:

```java
@DisplayNameGeneration(DisplayNameGenerator.ReplaceUnderscores.class)
class NamaOtomatisTest {

    @Test
    void stok_pas_dianggap_cukup() {
        assertTrue(new TokoUtils().stokCukup(1, 1));
    }
}
```

:::info
Method `stokCukup` ditambahkan pada materi [berikutnya](/spring/springboot-unit-test/junit-review/assertions-boolean-referensi).
:::

* `@DisplayName` pada sebuah method **lebih diprioritaskan** daripada generator.
* Tidak suka *underscore*? Anda dapat membuat generator sendiri dengan mengimplementasikan interface `DisplayNameGenerator`, misalnya untuk memecah nama *camelCase*.

:::tip
**Latihan**: ganti generator pada contoh di atas dengan `Simple` dan `IndicativeSentences`, lalu bandingkan hasilnya di IDE.
:::
