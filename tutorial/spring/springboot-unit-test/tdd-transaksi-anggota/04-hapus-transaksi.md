---
sidebar_position: 4
title: 'Menghapus Transaksi'
---

## 📌 Yang Diharapkan

`hapus(transaksiId)` menghapus satu transaksi, lalu mengembalikan **ID anggota** pemiliknya. Nantinya ID tersebut berguna untuk menampilkan kembali halaman anggota. Jika transaksi tidak ditemukan, hasilnya kosong.

Kita memakai `Optional<Integer>`, bukan angka khusus seperti `0`. Dengan `Optional`, pemanggil **dipaksa** memikirkan kemungkinan data tidak ditemukan.

## 🔴 Red

```java
@Test
void hapusTransaksi() {
    assertTrue(repository.findById(1).isPresent(), "Data awal harus ada");

    assertEquals(Optional.of(1), layananTransaksi.hapus(1));

    assertTrue(repository.findById(1).isEmpty());
    assertEquals(2, repository.count(), "Transaksi lain tidak boleh ikut terhapus");
}

@Test
void hapusTransaksiYangTidakAda() {
    assertEquals(Optional.empty(), layananTransaksi.hapus(0));

    assertEquals(3, repository.count());
}
```

Tambahkan `import java.util.Optional;` pada test.

## 🟢 Green

```java
public Optional<Integer> hapus(int transaksiId) {
    Optional<Transaksi> transaksi = transaksiRepository.findById(transaksiId);
    transaksi.ifPresent(transaksiRepository::delete);
    return transaksi.map(Transaksi::getAnggotaId);
}
```

Kedua test lulus ✅.

:::tip
Perhatikan pemeriksaan `count()`. Tanpanya, implementasi yang keliru, misalnya menghapus **semua** transaksi, tetap bisa lulus.
:::
