---
sidebar_position: 3
title: 'Stubbing dan Verify'
---

Tambahkan test berikut ke `LayananStokTest`.

## 1️⃣ Stubbing dengan `when` ... `thenReturn`

```java
@Test
void stokTersedia() {
    // Setup
    when(stokDao.ambilStok("BK-01")).thenReturn(10);

    // Execute dan Assert
    assertTrue(layananStok.tersedia("BK-01", 10));

    // Verify
    verify(stokDao).ambilStok("BK-01");
}
```

Baris pertama berarti: *"jika `ambilStok("BK-01")` dipanggil, kembalikan `10`."* Kode asli `StokDao` tidak dijalankan, sehingga `UnsupportedOperationException` tidak muncul.

`verify(stokDao).ambilStok("BK-01")` memastikan method tersebut dipanggil **tepat satu kali** dengan argumen `"BK-01"`.

## 2️⃣ Menghitung Jumlah Pemanggilan

```java
@Test
void stokDiperiksaSetiapKaliDiminta() {
    when(stokDao.ambilStok("BK-01")).thenReturn(5);

    assertTrue(layananStok.tersedia("BK-01", 1));
    assertFalse(layananStok.tersedia("BK-01", 6));

    verify(stokDao, times(2)).ambilStok("BK-01");
}
```

Jika jumlahnya tidak sesuai, misalnya ditulis `times(3)` padahal hanya dipanggil sekali, test gagal:

```
org.mockito.exceptions.verification.TooFewActualInvocations:
...
Wanted 3 times:
...
But was 1 time:
```

## 3️⃣ Mensimulasikan Data Tidak Ditemukan

```java
@Test
void produkTidakDikenal() {
    when(stokDao.cariNama("XX-99")).thenReturn(null);

    assertEquals("Tidak dikenal", layananStok.namaProduk("XX-99"));
}
```

## 4️⃣ Memeriksa Argumen

Method `kurangiStok` tidak mengembalikan apa-apa. Cara memastikan hasilnya benar adalah memeriksa **argumen** yang dikirim ke DAO:

```java
@Test
void kurangiStokMenyimpanSisa() {
    when(stokDao.ambilStok("BK-01")).thenReturn(10);

    layananStok.kurangiStok("BK-01", 3);

    verify(stokDao).simpanStok("BK-01", 7);
}
```

## 5️⃣ Memastikan Method **Tidak** Dipanggil

```java
@Test
void stokKurangTidakDisimpan() {
    when(stokDao.ambilStok("BK-01")).thenReturn(2);

    assertThrows(IllegalStateException.class,
            () -> layananStok.kurangiStok("BK-01", 3));

    verify(stokDao, never()).simpanStok(anyString(), anyInt());
}
```

`anyString()` dan `anyInt()` disebut **argument matcher**, artinya cocok dengan argumen apa pun.

:::warning
Jika satu argumen memakai matcher, **semua argumen** pada pemanggilan tersebut harus memakai matcher. Untuk nilai tertentu, bungkus dengan `eq()`, misalnya `simpanStok(anyString(), eq(7))`.
:::

## 📦 Import

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;
```

## 🚨 `UnnecessaryStubbingException`

`MockitoExtension` bersifat ketat. Jika Anda menulis `when(...)` yang **tidak pernah dipakai**, test gagal dengan pesan:

```
org.mockito.exceptions.misusing.UnnecessaryStubbingException:
Unnecessary stubbings detected.
```

Ini membantu menemukan setup yang tidak perlu atau alur kode yang berbeda dari perkiraan. Solusi utamanya adalah **menghapus stub tersebut**.
