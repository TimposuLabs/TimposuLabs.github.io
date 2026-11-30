---
sidebar_position: 4
title: '@MockitoBean'
---

`@MockitoBean` adalah anotasi dari **Spring Test** untuk memakai Mockito di dalam Application Context.

## 📌 Yang Dilakukan `@MockitoBean`

1. Membuat mock Mockito.
2. Memasukkannya ke **Application Context**: jika bean dengan tipe tersebut sudah ada, ia **digantikan** oleh mock. Jika belum ada, mock **ditambahkan**.

Akibatnya, semua bean yang membutuhkan `StokDao` akan menerima versi mock, dan service cukup diambil dengan `@Autowired` seperti biasa.

:::info
Pada project lama Anda mungkin menemukan `@MockBean`. Anotasi tersebut sudah **dihapus di Spring Boot 4**, sehingga kode yang memakainya tidak bisa dikompilasi. Gunakan `@MockitoBean` dari package `org.springframework.test.context.bean.override.mockito`.
:::

## ⚖️ Perbandingan

| | `@Mock` + `@InjectMocks` | `@MockitoBean` + `@Autowired` |
| --- | --- | --- |
| **Asal** | Mockito | Spring Test |
| **Memuat Spring** | Tidak | Ya (`@SpringBootTest`) |
| **Dependensi bean asli** | Tidak diambil dari Spring | Ikut di-*inject* oleh Spring |
| **Kecepatan** | Lebih cepat | Lebih lambat |
| **Cocok untuk** | Menguji logika satu class | Menguji bean yang butuh Spring, dengan sebagian dependensi ditiru |

## 1️⃣ Test dengan `@MockitoBean`

Buat `LayananStokSpringTest.java`:

```java
package com.timposulabs.toko;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

@SpringBootTest
class LayananStokSpringTest {

    @MockitoBean
    private StokDao stokDao;

    @Autowired
    private LayananStok layananStok;

    @Test
    void stokTersedia() {
        when(stokDao.ambilStok("BK-01")).thenReturn(10);

        assertTrue(layananStok.tersedia("BK-01", 4));

        verify(stokDao).ambilStok("BK-01");
    }

    @Test
    void namaProduk() {
        when(stokDao.cariNama("BK-01")).thenReturn("Buku Java");

        assertEquals("Buku Java", layananStok.namaProduk("BK-01"));
    }
}
```

Perhatikan bahwa `@ExtendWith(MockitoExtension.class)` **tidak diperlukan** untuk `@MockitoBean`, karena ditangani oleh Spring.

## 2️⃣ Buktikan Mock-nya Bekerja

Hapus sementara field `stokDao` beserta test yang memakainya, lalu panggil `layananStok.tersedia("BK-01", 1)`. Karena yang dipakai adalah DAO asli, hasilnya:

```
java.lang.UnsupportedOperationException: Database belum tersedia
```

Kembalikan lagi kodenya setelah percobaan.

## ♻️ Reset Otomatis

Secara default, mock dari `@MockitoBean` **di-reset setelah setiap test**. Stub dan catatan pemanggilan dari satu test tidak terbawa ke test berikutnya, walaupun Application Context dipakai ulang.

:::tip
Mock yang berbeda membuat konfigurasi context berbeda, sehingga Spring bisa perlu memuat context tambahan. Jika banyak class test memakai kombinasi `@MockitoBean` yang berlainan, waktu test akan bertambah.
:::
