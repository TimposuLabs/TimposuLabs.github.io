---
sidebar_position: 2
title: 'Inject SQL dan Refactor Test'
---

## 1️⃣ Inject dengan `@Value`

Tambahkan field berikut ke `LayananAnggotaTest`:

```java
@Value("${sql.anggota.tambah}")
private String sqlAnggotaTambah;

@Value("${sql.anggota.hapus}")
private String sqlAnggotaHapus;

@Value("${sql.anggota.reset-id}")
private String sqlAnggotaResetId;
```

Import:

```java
import org.springframework.beans.factory.annotation.Value;
```

## 2️⃣ Refactor `@BeforeEach` dan `@AfterEach`

```java
@BeforeEach
void siapkanData() {
    jdbc.execute(sqlAnggotaTambah);
}

@AfterEach
void bersihkanData() {
    jdbc.execute(sqlAnggotaHapus);
    jdbc.execute(sqlAnggotaResetId);
}
```

Lakukan perubahan yang sama pada `AnggotaControllerTest`.

## 3️⃣ `LayananTransaksiTest`

Tambahkan field untuk semua property yang dipakai (`@Value` seperti di atas), lalu ubah kedua method:

```java
@BeforeEach
void siapkanData() {
    jdbc.execute(sqlAnggotaTambah);
    jdbc.execute(sqlTransaksiTambahBuku);
    jdbc.execute(sqlTransaksiTambahAlatTulis);
    jdbc.execute(sqlTransaksiTambahElektronik);
}

@AfterEach
void bersihkanData() {
    jdbc.execute(sqlTransaksiHapus);
    jdbc.execute(sqlAnggotaHapus);
    jdbc.execute(sqlTransaksiResetId);
    jdbc.execute(sqlAnggotaResetId);
}
```

| Field | Property |
| --- | --- |
| `sqlTransaksiTambahBuku` | `sql.transaksi.tambah-buku` |
| `sqlTransaksiTambahAlatTulis` | `sql.transaksi.tambah-alat-tulis` |
| `sqlTransaksiTambahElektronik` | `sql.transaksi.tambah-elektronik` |
| `sqlTransaksiHapus` | `sql.transaksi.hapus` |
| `sqlTransaksiResetId` | `sql.transaksi.reset-id` |

:::info
Method `tambahTransaksi(...)` tetap dipertahankan. Method tersebut dipakai untuk data yang **khusus** bagi satu test, yaitu data anggota kedua.
:::

## ✅ Jalankan Semua Test

Ini adalah **refactor**: perilaku test tidak berubah, jadi jumlah test yang lulus harus tetap sama.

```bash
mvn clean test
```

```
Tests run: 50, Failures: 0, Errors: 0, Skipped: 0
```

## 🚨 Jika Nama Property Salah

Karena nama property ditulis sebagai teks, salah ketik baru ketahuan **saat test dijalankan**. Semua test pada class tersebut gagal dengan pesan:

```
Could not resolve placeholder 'sql.anggota.tambah' in value "${sql.anggota.tambah}"
```

Bandingkan nama pada `@Value` dengan nama di file properties, huruf demi huruf. Periksa juga apakah class test sudah memuat file tersebut lewat `@TestPropertySource`.

:::note
Cara ini menghilangkan SQL dari kode Java, tetapi deklarasi `@Value` masih berulang di setiap class test. Materi berikutnya menunjukkan alternatifnya.
:::
