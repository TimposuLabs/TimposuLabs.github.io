---
sidebar_position: 10
title: 'Code Coverage dengan IntelliJ'
---

## 📊 Apa itu Code Coverage?

**Code coverage** mengukur seberapa banyak kode (class, method, baris, atau cabang) yang **dijalankan** oleh test, dalam bentuk persentase.

:::warning
Coverage hanya menunjukkan kode yang **dijalankan**, bukan kode yang **diperiksa dengan benar**. Test tanpa assertion pun bisa menaikkan coverage. Jadikan angka ini sebagai salah satu petunjuk saja.
:::

Banyak tim menargetkan kisaran **70–80%**. Mengejar 100% sering kali tidak sebanding dengan usahanya, terutama pada aplikasi yang kompleks.

## 1️⃣ Tambahkan Method yang Belum Diuji

```java
public int hitungKembalian(int bayar, int total) {
    return bayar - total;
}
```

## 2️⃣ Run with Coverage

Klik kanan class `TokoUtilsTest`, lalu pilih **Run 'TokoUtilsTest' with Coverage**.

IntelliJ menampilkan persentase per package dan class. Buka `TokoUtils.java`, lalu perhatikan penanda warna di sisi kiri editor:

* **Hijau**: baris dijalankan oleh test.
* **Merah**: baris belum pernah dijalankan, pada contoh ini `hitungKembalian`.

## 3️⃣ Tambahkan Test

```java
@Test
void hitungKembalian() {
    assertEquals(5000, toko.hitungKembalian(20000, 15000));
}
```

Jalankan lagi dengan coverage. Penanda pada method tersebut berubah menjadi hijau.

## 4️⃣ Ekspor Laporan

* **Laporan coverage**: pada jendela *Coverage*, pilih opsi untuk membuat laporan HTML (*Generate Coverage Report*), lalu tentukan foldernya.
* **Hasil test**: pada jendela *Run*, pilih *Export Test Results*, lalu pilih format HTML.

Letak dan nama tombol bisa berbeda antar versi IntelliJ.

:::tip
Folder hasil ekspor adalah file sementara. Tambahkan ke `.gitignore` agar tidak ikut di-commit.
:::
