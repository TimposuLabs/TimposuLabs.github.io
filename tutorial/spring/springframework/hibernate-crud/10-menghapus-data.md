---
sidebar_position: 10
title: 'Menghapus Data'
---

Ada dua cara: menghapus **entity** dengan `remove()`, atau menghapus langsung dengan query.

```java title="Aplikasi.java"
package com.timposulabs.hibernate;

import com.timposulabs.hibernate.entity.Peserta;
import org.hibernate.SessionFactory;

public class Aplikasi {

    public static void main(String[] args) {
        try (SessionFactory factory = HibernateUtil.buatSessionFactory()) {
            // Cara 1: ambil, lalu hapus
            factory.inTransaction(session -> {
                Peserta peserta = session.find(Peserta.class, 4);
                if (peserta != null) {
                    session.remove(peserta);
                    System.out.println("Dihapus: " + peserta.getNamaDepan());
                }
            });

            // Cara 2: hapus langsung dengan query
            int jumlah = factory.fromTransaction(session -> session
                    .createMutationQuery("delete from Peserta p where p.namaBelakang = :nama")
                    .setParameter("nama", "Santoso")
                    .executeUpdate());
            System.out.println("Baris dihapus: " + jumlah);

            long sisa = factory.fromTransaction(session -> session
                    .createSelectionQuery("select count(p) from Peserta p", Long.class)
                    .getSingleResult());
            System.out.println("Sisa peserta : " + sisa);
        }
    }
}
```

```text title="Output"
Hibernate: select p1_0.id,p1_0.email,p1_0.nama_belakang,p1_0.nama_depan from peserta p1_0 where p1_0.id=?
Dihapus: Dedi
Hibernate: delete from peserta where id=?
Hibernate: delete p1_0 from peserta p1_0 where p1_0.nama_belakang=?
Baris dihapus: 1
Hibernate: select count(p1_0.id) from peserta p1_0
Sisa peserta : 2
```

Perhatikan urutannya: pesan "Dihapus" tercetak **sebelum** SQL `delete`. SQL-nya baru dikirim saat transaksi akan commit.

## ⚠️ Periksa null

Memanggil `remove()` dengan hasil `find()` yang `null` menghasilkan `IllegalArgumentException`.

## ⚖️ Pilih yang Mana?

| | `remove()` | Query `delete` |
| --- | --- | --- |
| Perlu membaca data dulu | Ya | Tidak |
| Aturan pada entity, seperti [cascade](/spring/springframework/hibernate-relasi/one-to-one), diterapkan Hibernate | Ya | Tidak |
| Cocok untuk | Satu atau sedikit entity | Banyak baris sekaligus |

:::danger Hati-hati
Query `delete` **tanpa `where`** mengosongkan tabel. Untuk data penting, pertimbangkan **soft delete** (menandai data sebagai nonaktif) dan pastikan ada backup.
:::
