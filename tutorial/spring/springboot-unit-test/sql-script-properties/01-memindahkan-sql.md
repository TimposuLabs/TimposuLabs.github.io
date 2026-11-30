---
sidebar_position: 1
title: 'Memindahkan SQL ke Properties'
---

## 🤔 Masalahnya

SQL untuk data uji saat ini ditulis langsung di kode Java, dan **berulang** di tiga class test:

* `LayananAnggotaTest`
* `AnggotaControllerTest`
* `LayananTransaksiTest`

Jika nama kolom berubah, semua class tersebut harus diubah satu per satu.

## 📌 Rencananya

1. Memindahkan SQL ke file properties.
2. Meng-*inject* SQL ke class test dengan `@Value`.
3. Mengubah `@BeforeEach` dan `@AfterEach` agar memakai variabel tersebut.

## 🗂️ Disimpan di Mana?

SQL data uji kita simpan di `src/test/resources/application-integrasi.properties`, file yang sudah dipakai oleh class test.

:::warning
Jangan menaruh SQL data uji di `src/main/resources/application.properties`. File tersebut ikut masuk ke aplikasi, sedangkan perintah seperti `DELETE FROM anggota` hanya dibutuhkan saat testing.
:::

## 1️⃣ Tambahkan SQL

Tambahkan di bawah konfigurasi H2 yang sudah ada:

```properties
# SQL data uji: anggota
sql.anggota.tambah=INSERT INTO anggota (nama, email) \
    VALUES ('Aco', 'aco@example.com')
sql.anggota.hapus=DELETE FROM anggota
sql.anggota.reset-id=ALTER TABLE anggota ALTER COLUMN id RESTART WITH 1

# SQL data uji: transaksi
sql.transaksi.tambah-buku=INSERT INTO transaksi (anggota_id, kategori, jumlah) \
    VALUES (1, 'BUKU', 50000)
sql.transaksi.tambah-alat-tulis=INSERT INTO transaksi (anggota_id, kategori, jumlah) \
    VALUES (1, 'ALAT_TULIS', 15000)
sql.transaksi.tambah-elektronik=INSERT INTO transaksi (anggota_id, kategori, jumlah) \
    VALUES (1, 'ELEKTRONIK', 200000)
sql.transaksi.hapus=DELETE FROM transaksi
sql.transaksi.reset-id=ALTER TABLE transaksi ALTER COLUMN id RESTART WITH 1
```

Gunakan nama yang **konsisten**, misalnya `sql.<tabel>.<aksi>`, agar mudah dicari.

## ✂️ Menulis SQL Panjang

Tanda `\` di akhir baris menyambung nilai ke baris berikutnya. Hasilnya tetap **satu baris teks**.

:::warning
Spasi di awal baris lanjutan **dibuang**. Karena itu, letakkan spasi **sebelum** tanda `\`.
:::

Contoh yang salah:

```properties
sql.anggota.hapus=DELETE FROM\
    anggota
```

Kedua bagian akan menempel, lalu test gagal:

```
bad SQL grammar [DELETE FROManggota]
```

Pastikan juga tidak ada spasi **setelah** tanda `\`, karena nilainya tidak akan tersambung.
