---
sidebar_position: 4
title: 'Memanggil Method Private'
---

## 1️⃣ Method Tanpa Parameter

Tambahkan ke `PelangganReflectionTest`:

```java
@Test
void memanggilMethodPrivate() {
    String label = ReflectionTestUtils.invokeMethod(pelanggan, "buatLabel");

    assertEquals("Aco #101", label);
}
```

Data `nama` dan `id` sudah disiapkan pada `@BeforeEach`. Hasil pemanggilan ditampung dulu ke variabel bertipe `String`, lalu diperiksa.

:::tip
Jangan hanya memanggil method-nya. **Periksa juga hasilnya**. Test yang sekadar memanggil tanpa assertion hanya membuktikan bahwa tidak ada exception.
:::

## 2️⃣ Method dengan Parameter

Argumen ditulis **berurutan** setelah nama method:

```java
@Test
void memanggilMethodPrivateDenganArgumen() {
    Integer poin = ReflectionTestUtils.invokeMethod(pelanggan, "hitungPoin", 150000, 2);

    assertEquals(30, poin);
}
```

Perhitungannya: `150000 / 10000 * 2 = 30`.

## 🚨 Jika Nama Method Salah

Misalnya ditulis `"buatLabell"`:

```
java.lang.IllegalStateException: Method not found: com.timposulabs.toko.Pelanggan.buatLabell()
```

## ✅ Jalankan Semua Test

```bash
mvn clean test
```

```
Tests run: 23, Failures: 0, Errors: 0, Skipped: 0
```

Hasil tersebut mencakup 19 test dari materi sebelumnya dan 4 test pada `PelangganReflectionTest`. Jika Anda menambahkan test `tanpaSpring` dari materi sebelumnya, jumlahnya menjadi 24.

## 🎉 Rangkuman

| Kebutuhan | Method |
| --- | --- |
| Mengisi field `private` | `ReflectionTestUtils.setField` |
| Membaca field `private` | `ReflectionTestUtils.getField` |
| Memanggil method `private` | `ReflectionTestUtils.invokeMethod` |

Gunakan seperlunya. Pilihan pertama tetaplah menguji perilaku melalui method `public`.
