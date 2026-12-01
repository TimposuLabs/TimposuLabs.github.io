---
sidebar_position: 7
title: 'Password dengan BCrypt'
---

Menyimpan password sebagai teks biasa sangat berbahaya. Jika database bocor, semua password langsung terbaca.

## 🔒 Hashing, Bukan Enkripsi

**BCrypt** adalah fungsi **hashing** satu arah. Hasilnya **tidak dirancang untuk dikembalikan** ke password asli.

| | Enkripsi | Hashing |
| --- | --- | --- |
| Bisa dikembalikan | Ya, dengan kunci | Tidak |
| Cocok untuk password | Tidak | **Ya** |

Sifat BCrypt:

* **Salt** acak otomatis, sehingga password yang sama menghasilkan hash berbeda.
* **Cost** yang bisa diatur agar sengaja lambat, sehingga tebakan massal lebih mahal.

BCrypt bukan jaminan mutlak. Password yang lemah tetap bisa ditebak.

## ⚙️ Cara Login Diperiksa

1. Spring mengambil nilai password dari database.
2. Awalan `{bcrypt}` menentukan algoritma yang dipakai.
3. BCrypt menghitung hash dari password yang diketik, memakai **salt dan cost dari hash tersimpan**.
4. Kedua hash dibandingkan. Jika cocok, login berhasil.

Hash di database **tidak pernah didekripsi**.

## 1️⃣ Membuat Hash

Buat class sementara `BuatHash.java` di package `com.timposulabs.restcrud`, lalu jalankan method `main`-nya dari IDE:

```java
package com.timposulabs.restcrud;

import org.springframework.security.crypto.factory.PasswordEncoderFactories;
import org.springframework.security.crypto.password.PasswordEncoder;

public class BuatHash {

    public static void main(String[] args) {
        PasswordEncoder encoder = PasswordEncoderFactories.createDelegatingPasswordEncoder();
        for (int i = 0; i < 3; i++) {
            String hash = encoder.encode("latihan123");
            System.out.println(hash + "  panjang=" + hash.length()
                    + " cocok=" + encoder.matches("latihan123", hash));
        }
    }
}
```

Contoh hasil:

```
{bcrypt}$2a$10$YbFNTLlBraK1jvWYirHlMOZAyd64blZkfOyty.vKzIVYy92stdmKi  panjang=68 cocok=true
{bcrypt}$2a$10$7pbcp7OLa5AziGUhDdepUuWXI2AtEbJKXuV02eMBCSVyJsDQz04Ta  panjang=68 cocok=true
{bcrypt}$2a$10$X3G0XAusdIU6ZQX3uYec2.fyEs6rE3TzjD6yO1PthgO0ElvNA3QBi  panjang=68 cocok=true
```

Password sama, tetapi ketiga hash **berbeda**. Hasil Anda juga akan berbeda. Hapus class tersebut setelah selesai.

:::warning
Hindari memasukkan password sungguhan ke situs pembuat hash di internet. Anda tidak tahu bagaimana situs tersebut memperlakukan data yang dimasukkan.
:::

## 📏 Panjang Kolom

Nilai di atas panjangnya **68 karakter**: `{bcrypt}` 8 karakter dan hash 60 karakter. Kolom yang terlalu pendek gagal diisi:

```
ERROR 1406 (22001): Data too long for column 'pw' at row 1
```

Pesan tersebut diperoleh dari percobaan dengan kolom `CHAR(60)` pada mode ketat MySQL. Tanpa mode ketat, data bisa terpotong. `VARCHAR(100)` memberi ruang jika algoritmanya diganti.

## 2️⃣ Perbarui Data

Ganti hash di bawah dengan hasil Anda, atau pakai contoh ini untuk latihan (password: `latihan123`):

```sql
USE toko;

UPDATE users SET password = '{bcrypt}$2a$10$YbFNTLlBraK1jvWYirHlMOZAyd64blZkfOyty.vKzIVYy92stdmKi' WHERE username = 'aco';
UPDATE users SET password = '{bcrypt}$2a$10$7pbcp7OLa5AziGUhDdepUuWXI2AtEbJKXuV02eMBCSVyJsDQz04Ta' WHERE username = 'ade';
UPDATE users SET password = '{bcrypt}$2a$10$X3G0XAusdIU6ZQX3uYec2.fyEs6rE3TzjD6yO1PthgO0ElvNA3QBi' WHERE username = 'ucup';
```

## 3️⃣ Kode Java Tidak Berubah

Ini manfaat awalan `{id}`: Spring memilih algoritma yang tepat. Jalankan uji yang sama:

| Percobaan | Hasil |
| --- | --- |
| Hak akses `aco`, `ade`, `ucup` dengan `latihan123` | Sama seperti sebelumnya |
| Password salah | `401` |

:::info
Hash contoh ini sudah dipublikasikan. **Jangan dipakai** di luar latihan.
:::
