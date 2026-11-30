---
sidebar_position: 2
title: '@Mock dan @InjectMocks'
---

Kita melanjutkan project `toko-testing` dari materi [Spring Boot Testing Support](/spring/springboot-unit-test/spring-boot-testing-support/project-dan-dependency). Tidak ada dependency tambahan, karena Mockito sudah dibawa oleh `spring-boot-starter-test`.

## 1️⃣ DAO

Buat `StokDao.java` di `src/main/java/com/timposulabs/toko`. Kita sengaja membuatnya **belum bisa dipakai**, seolah-olah database belum tersedia:

```java
package com.timposulabs.toko;

import org.springframework.stereotype.Repository;

@Repository
public class StokDao {

    public int ambilStok(String kode) {
        throw new UnsupportedOperationException("Database belum tersedia");
    }

    public String cariNama(String kode) {
        throw new UnsupportedOperationException("Database belum tersedia");
    }

    public void simpanStok(String kode, int jumlah) {
        throw new UnsupportedOperationException("Database belum tersedia");
    }
}
```

## 2️⃣ Service

`LayananStok.java`, class yang akan diuji:

```java
package com.timposulabs.toko;

import org.springframework.stereotype.Service;

@Service
public class LayananStok {

    private final StokDao stokDao;

    public LayananStok(StokDao stokDao) {
        this.stokDao = stokDao;
    }

    public boolean tersedia(String kode, int diminta) {
        return stokDao.ambilStok(kode) >= diminta;
    }

    public String namaProduk(String kode) {
        String nama = stokDao.cariNama(kode);
        return nama != null ? nama : "Tidak dikenal";
    }

    public void kurangiStok(String kode, int jumlah) {
        int stok = stokDao.ambilStok(kode);
        if (jumlah > stok) {
            throw new IllegalStateException("Stok tidak cukup");
        }
        stokDao.simpanStok(kode, stok - jumlah);
    }
}
```

## 3️⃣ Membuat Mock

Buat `src/test/java/com/timposulabs/toko/LayananStokTest.java`:

```java
package com.timposulabs.toko;

import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class LayananStokTest {

    @Mock
    private StokDao stokDao;

    @InjectMocks
    private LayananStok layananStok;
}
```

| Anotasi | Fungsi |
| --- | --- |
| `@ExtendWith(MockitoExtension.class)` | Mengaktifkan Mockito pada JUnit |
| `@Mock` | Membuat objek tiruan `StokDao` |
| `@InjectMocks` | Membuat `LayananStok` asli, lalu memasukkan mock ke dalamnya |

Test di atas **tidak memuat Spring sama sekali**, sehingga cepat. Untuk menguji logika sebuah service, cara ini biasanya sudah cukup.

## 🧪 Nilai Bawaan Mock

Jika sebuah method mock belum diatur, Mockito mengembalikan nilai bawaan:

| Tipe kembalian | Nilai bawaan |
| --- | --- |
| Angka (`int`, `long`, dll) | `0` |
| `boolean` | `false` |
| `String` dan objek biasa | `null` |
| `List`, `Set`, `Map` | Koleksi kosong |
| `void` | Tidak melakukan apa-apa |

## ⚠️ `@Mock` di dalam `@SpringBootTest`

Jika `@Mock` dipakai pada class `@SpringBootTest`, **tetap tambahkan** `@ExtendWith(MockitoExtension.class)`.

Pada Spring Boot **4.0.1**, tanpa anotasi tersebut field mock tidak dibuat, dan test gagal:

```
java.lang.NullPointerException: Cannot invoke "com.timposulabs.toko.StokDao.ambilStok(String)" because "this.stokDao" is null
```

:::info
Pada tutorial atau project lama (Spring Boot versi sebelumnya), Anda mungkin menemukan `@Mock` di dalam `@SpringBootTest` tanpa `MockitoExtension`. Jika kode seperti itu dipindahkan ke Spring Boot 4, tambahkan anotasi di atas.
:::

## ⚠️ Keterbatasan `@InjectMocks`

`@InjectMocks` hanya memasukkan dependensi yang dibuat dengan `@Mock` atau `@Spy`. Ia **tidak mengambil bean dari Spring**. Jika Anda perlu menggabungkan mock dengan bean asli, gunakan [`@MockitoBean`](/spring/springboot-unit-test/mocking-mockito/mockito-bean).
