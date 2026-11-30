---
sidebar_position: 2
title: 'Data Uji dan Assertion Jumlah'
---

Test untuk fitur berikutnya membutuhkan transaksi yang **sudah ada** di database.

## 1️⃣ Tambahkan Data Contoh

Buat method bantu agar `INSERT` tidak ditulis berulang:

```java
private void tambahTransaksi(int anggotaId, String kategori, int jumlah) {
    jdbc.update("INSERT INTO transaksi (anggota_id, kategori, jumlah) VALUES (?, ?, ?)",
            anggotaId, kategori, jumlah);
}
```

Lalu tambahkan satu transaksi untuk tiap kategori:

```java
@BeforeEach
void siapkanData() {
    jdbc.update("INSERT INTO anggota (nama, email) VALUES (?, ?)",
            "Aco", "aco@example.com");
    tambahTransaksi(1, "BUKU", 50000);
    tambahTransaksi(1, "ALAT_TULIS", 15000);
    tambahTransaksi(1, "ELEKTRONIK", 200000);
}
```

Pembersihan di `@AfterEach` sudah mencakup tabel `transaksi`.

## 2️⃣ Perbarui Assertion

Setelah ada data contoh, test `catatTransaksiBaru` gagal karena jumlah transaksi `BUKU` sekarang **2**: satu dari `@BeforeEach`, dan satu yang dicatat oleh test.

```java
assertEquals(2, repository.findByAnggotaIdAndKategori(1, Kategori.BUKU).size());
```

## 🤔 Mengapa Memeriksa Jumlah?

| Assertion | Lulus walaupun `catat()` tidak menyimpan apa pun? |
| --- | --- |
| "Transaksi `BUKU` ada" | ✅ Ya, karena data contoh sudah ada |
| "Jumlah transaksi `BUKU` adalah 2" | ❌ Tidak |

:::warning
Begitu data contoh ditambahkan, assertion yang hanya memeriksa **keberadaan** data tidak lagi membuktikan apa pun. Periksa **jumlah** atau **isi** yang spesifik.
:::
