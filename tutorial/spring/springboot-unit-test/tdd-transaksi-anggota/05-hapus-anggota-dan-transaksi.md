---
sidebar_position: 5
title: 'Menghapus Anggota Beserta Transaksinya'
---

Saat ini menghapus anggota **tidak menghapus transaksinya**. Data tersebut menjadi *yatim* (*orphan*), karena pemiliknya sudah tidak ada.

## 🔴 Red

Tambahkan `LayananAnggota` ke `LayananTransaksiTest`:

```java
@Autowired
private LayananAnggota layananAnggota;
```

Lalu tambahkan test:

```java
@Test
void hapusAnggotaBesertaTransaksinya() {
    jdbc.update("INSERT INTO anggota (nama, email) VALUES (?, ?)",
            "Ade", "ade@example.com");
    tambahTransaksi(2, "BUKU", 30000);

    layananAnggota.hapus(1);

    assertTrue(repository.findByAnggotaId(1).isEmpty());
    assertEquals(1, repository.findByAnggotaId(2).size(),
            "Transaksi anggota lain harus tetap ada");
}
```

Test gagal karena transaksi anggota 1 masih ada.

## 👥 Mengapa Perlu Anggota Kedua?

Jika hanya ada satu anggota, implementasi berikut akan **lulus** walaupun sangat berbahaya:

```java
transaksiRepository.deleteAll(); // menghapus transaksi SEMUA anggota
```

Dengan anggota kedua, bug tersebut tertangkap:

```
Transaksi anggota lain harus tetap ada ==> expected: <1> but was: <0>
```

## 🟢 Green

Ubah `LayananAnggota` agar menerima `TransaksiRepository`, lalu hapus transaksi sebelum menghapus anggota:

```java
private final AnggotaRepository repository;
private final TransaksiRepository transaksiRepository;

public LayananAnggota(AnggotaRepository repository,
                      TransaksiRepository transaksiRepository) {
    this.repository = repository;
    this.transaksiRepository = transaksiRepository;
}

public void hapus(int id) {
    transaksiRepository.deleteByAnggotaId(id);
    repository.deleteById(id);
}
```

`LayananAnggota` sudah ber-anotasi `@Transactional`, sehingga kedua penghapusan berada dalam **satu transaksi**. Jika salah satunya melempar *runtime exception*, keduanya dibatalkan.

## ⚠️ Derived Delete Wajib Berada dalam Transaksi

Method hapus yang dibuat dari nama, seperti `deleteByAnggotaId`, harus dijalankan **di dalam transaksi**. Jika dipanggil tanpa transaksi dan ada data yang cocok:

```
No EntityManager with actual transaction available for current thread - cannot reliably process 'remove' call
```

:::warning
Jika **tidak ada** data yang cocok, error tersebut **tidak muncul**. Test dengan tabel kosong bisa lulus, lalu aplikasi gagal saat datanya ada. Karena itu, uji operasi hapus dengan data yang benar-benar tersedia.
:::
