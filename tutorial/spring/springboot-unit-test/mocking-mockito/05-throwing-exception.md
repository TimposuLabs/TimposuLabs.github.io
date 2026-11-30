---
sidebar_position: 5
title: 'Melempar Exception dari Mock'
---

Bagaimana perilaku aplikasi jika DAO bermasalah? Kondisi seperti koneksi terputus sulit dibuat dengan database asli, tetapi mudah disimulasikan dengan mock.

Tambahkan test berikut ke `LayananStokSpringTest`.

## 1️⃣ `thenThrow`

```java
@Test
void daoBermasalah() {
    when(stokDao.ambilStok("BK-01"))
            .thenThrow(new RuntimeException("Koneksi terputus"));

    RuntimeException error = assertThrows(RuntimeException.class,
            () -> layananStok.tersedia("BK-01", 1));

    assertEquals("Koneksi terputus", error.getMessage());
    verify(stokDao, times(1)).ambilStok("BK-01");
}
```

## 2️⃣ Pemanggilan Berurutan

Stub bisa **dirangkai** agar jawabannya berbeda pada setiap pemanggilan. Cocok untuk mensimulasikan *"gagal sekali, lalu berhasil"*:

```java
@Test
void gagalLaluBerhasil() {
    when(stokDao.cariNama("BK-01"))
            .thenThrow(new RuntimeException("Timeout"))
            .thenReturn("Buku Java");

    assertThrows(RuntimeException.class,
            () -> layananStok.namaProduk("BK-01"));

    assertEquals("Buku Java", layananStok.namaProduk("BK-01"));
    assertEquals("Buku Java", layananStok.namaProduk("BK-01"));

    verify(stokDao, times(3)).cariNama("BK-01");
}
```

* Pemanggilan ke-1 melempar exception.
* Pemanggilan ke-2 dan seterusnya mengembalikan `Buku Java`. **Jawaban terakhir dipakai terus**.

## 3️⃣ Method `void`: `doThrow`

Pola `when(...).thenThrow(...)` tidak bisa dipakai pada method `void`, karena `when()` membutuhkan nilai kembalian. Gunakan `doThrow`:

```java
@Test
void gagalMenyimpan() {
    when(stokDao.ambilStok("BK-01")).thenReturn(10);
    doThrow(new IllegalStateException("Gagal menyimpan"))
            .when(stokDao).simpanStok(anyString(), eq(9));

    assertThrows(IllegalStateException.class,
            () -> layananStok.kurangiStok("BK-01", 1));
}
```

:::tip
Mockito menolak `thenThrow` dengan *checked exception* yang tidak dideklarasikan oleh method tersebut. Gunakan exception yang memang bisa dilempar oleh method aslinya.
:::

## 📦 Import Tambahan

```java
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.times;
```

## ✅ Jalankan Semua Test

```bash
mvn clean test
```

```
Tests run: 19, Failures: 0, Errors: 0, Skipped: 0
```

Angka tersebut terdiri dari 9 test dari seri Spring Boot Testing Support, 5 test pada `LayananStokTest`, dan 5 test pada `LayananStokSpringTest`.

## 🎉 Rangkuman

| Kebutuhan | Cara |
| --- | --- |
| Mock tanpa Spring | `@Mock` + `@InjectMocks` + `MockitoExtension` |
| Mock di Application Context | `@MockitoBean` |
| Menentukan jawaban | `when(...).thenReturn(...)` |
| Melempar exception | `thenThrow(...)`, atau `doThrow(...)` untuk `void` |
| Memeriksa pemanggilan | `verify(...)` dengan `times()` atau `never()` |
