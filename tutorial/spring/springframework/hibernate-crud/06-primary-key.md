---
sidebar_position: 6
title: 'Primary Key'
---

**Primary key** adalah nilai unik yang mengenali satu baris. Nilainya tidak boleh `null`.

## ⚙️ Strategi Pembuatan ID

| `GenerationType` | Cara |
| --- | --- |
| `IDENTITY` | Kolom identitas database, misalnya `AUTO_INCREMENT` di MySQL |
| `SEQUENCE` | Memakai *sequence*, tersedia pada sebagian database |
| `TABLE` | Memakai tabel khusus sebagai penghitung |
| `UUID` | Membuat UUID |
| `AUTO` | Hibernate memilih sendiri |

Untuk tabel kita yang memakai `AUTO_INCREMENT`, tulis `IDENTITY` secara eksplisit. Pemilihan oleh `AUTO` bergantung pada database dan tipe ID.

:::note
Hindari membuat pembuat ID sendiri kecuali benar-benar perlu. Ia harus tetap unik saat banyak thread, bahkan beberapa server, bekerja bersamaan.
:::

## ➕ Simpan Beberapa Sekaligus

```java title="Aplikasi.java"
package com.timposulabs.hibernate;

import com.timposulabs.hibernate.entity.Peserta;
import java.util.List;
import org.hibernate.SessionFactory;

public class Aplikasi {

    public static void main(String[] args) {
        try (SessionFactory factory = HibernateUtil.buatSessionFactory()) {
            List<Peserta> baru = List.of(
                    new Peserta("Budi", "Santoso", "budi@example.com"),
                    new Peserta("Citra", "Wijaya", "citra@example.com"),
                    new Peserta("Dedi", "Pratama", "dedi@contoh.org"));

            factory.inTransaction(session -> baru.forEach(session::persist));

            baru.forEach(System.out::println);
        }
    }
}
```

```text title="Output"
Hibernate: insert into peserta (email,nama_belakang,nama_depan) values (?,?,?)
Hibernate: insert into peserta (email,nama_belakang,nama_depan) values (?,?,?)
Hibernate: insert into peserta (email,nama_belakang,nama_depan) values (?,?,?)
Peserta{id=2, nama=Budi Santoso, email=budi@example.com}
Peserta{id=3, nama=Citra Wijaya, email=citra@example.com}
Peserta{id=4, nama=Dedi Pratama, email=dedi@contoh.org}
```

Ketiganya berada dalam **satu transaksi**: semua tersimpan, atau semuanya dibatalkan.

## 🔢 Mengatur Nilai Awal

Perintah berikut adalah SQL MySQL, **bukan** bagian dari Hibernate:

```sql
ALTER TABLE peserta AUTO_INCREMENT = 1000;
```

:::danger Menghapus semua data
`TRUNCATE TABLE peserta;` menghapus **seluruh isi tabel** dan mengulang penghitung ID. Perintah ini hanya untuk database latihan. **Jangan jalankan sekarang**, karena bab berikutnya memakai data yang sudah dibuat.
:::
