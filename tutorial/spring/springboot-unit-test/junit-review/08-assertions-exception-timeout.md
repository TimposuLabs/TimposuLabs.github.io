---
sidebar_position: 8
title: 'Assertions: Exception dan Timeout'
---

## 📌 Method yang Dibahas

| Method | Lulus jika |
| --- | --- |
| `assertThrows` | Kode melempar exception dengan tipe yang diharapkan (atau turunannya) |
| `assertDoesNotThrow` | Kode tidak melempar exception |
| `assertTimeoutPreemptively` | Kode selesai sebelum batas waktu |

Kode yang diuji diberikan sebagai **lambda**, agar JUnit yang menjalankannya dan bisa menangkap apa yang terjadi.

## 1️⃣ Kode yang Diuji

Tambahkan ke `TokoUtils`:

```java
public void validasiJumlah(int jumlah) {
    if (jumlah <= 0) {
        throw new IllegalArgumentException("Jumlah harus lebih dari 0");
    }
}

public String prosesPembayaran() throws InterruptedException {
    Thread.sleep(500); // simulasi proses yang lambat
    return "LUNAS";
}
```

## 2️⃣ Test Exception

```java
@Test
void jumlahTidakValid() {
    IllegalArgumentException error = assertThrows(
            IllegalArgumentException.class,
            () -> toko.validasiJumlah(0));

    assertEquals("Jumlah harus lebih dari 0", error.getMessage());
}

@Test
void jumlahValid() {
    assertDoesNotThrow(() -> toko.validasiJumlah(1));
}
```

`assertThrows` **mengembalikan exception** yang tertangkap, sehingga pesannya juga bisa diperiksa.

:::tip
Gunakan tipe exception yang **spesifik**. `assertThrows(Exception.class, ...)` akan lulus untuk exception apa pun, termasuk `NullPointerException` akibat bug. Jika tipe harus persis sama (subclass tidak diterima), gunakan `assertThrowsExactly`.
:::

## 3️⃣ Test Timeout

Tambahkan `import java.time.Duration;`, lalu:

```java
@Test
void pembayaranTidakLambat() {
    String status = assertTimeoutPreemptively(
            Duration.ofSeconds(2),
            () -> toko.prosesPembayaran(),
            "Pembayaran harus selesai dalam 2 detik");

    assertEquals("LUNAS", status);
}
```

Coba ubah `Thread.sleep(500)` menjadi `Thread.sleep(3000)`. Test akan gagal karena melewati batas 2 detik.

## ⚖️ `assertTimeout` vs `assertTimeoutPreemptively`

| | `assertTimeout` | `assertTimeoutPreemptively` |
| --- | --- | --- |
| **Thread** | Sama dengan thread test | Thread terpisah |
| **Saat batas waktu terlewati** | Menunggu kode selesai, lalu gagal | Langsung gagal dan mencoba menghentikan eksekusi |

:::warning
Karena `assertTimeoutPreemptively` berjalan di thread lain, kode yang bergantung pada `ThreadLocal` bisa berperilaku berbeda. Contohnya transaksi pada test Spring: perubahan database di thread tersebut **tidak ikut di-rollback** oleh transaksi test.
:::

:::info
Batas waktu yang terlalu ketat membuat test **flaky** (kadang lulus, kadang gagal), terutama di server CI yang lebih lambat. Beri kelonggaran yang wajar.
:::
