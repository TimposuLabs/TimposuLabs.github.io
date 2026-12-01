---
sidebar_position: 5
title: 'Menyimpan Data'
---

Mulai bab ini, anggap tabel `peserta` masih **kosong**, sehingga angka ID mulai dari 1. Angka di komputer Anda bisa berbeda.

## 💾 persist()

```java title="Aplikasi.java"
package com.timposulabs.hibernate;

import com.timposulabs.hibernate.entity.Peserta;
import org.hibernate.SessionFactory;

public class Aplikasi {

    public static void main(String[] args) {
        try (SessionFactory factory = HibernateUtil.buatSessionFactory()) {
            Peserta peserta = new Peserta("Ani", "Wijaya", "ani@example.com");
            System.out.println("Sebelum disimpan, id = " + peserta.getId());

            factory.inTransaction(session -> {
                session.persist(peserta);
                System.out.println("Setelah persist, id = " + peserta.getId());
            });

            System.out.println("Tersimpan");
        }
    }
}
```

```text title="Output"
Sebelum disimpan, id = null
Hibernate: insert into peserta (email,nama_belakang,nama_depan) values (?,?,?)
Setelah persist, id = 1
Tersimpan
```

Anda tidak menulis SQL `insert`. Dengan strategi `IDENTITY`, `insert` dijalankan saat `persist()` agar `id` dari database bisa diketahui.

## 🔁 Transaksi

`inTransaction` membuka session, memulai transaksi, menjalankan kode Anda, lalu **commit**. Jika kode melempar exception, transaksi **dibatalkan** (*rollback*).

Bentuk manualnya, yang banyak ditemui pada kode lama:

```java
try (Session session = factory.openSession()) {
    Transaction transaksi = session.beginTransaction();
    try {
        session.persist(peserta);
        transaksi.commit();
    } catch (RuntimeException e) {
        transaksi.rollback();
        throw e;
    }
}
```

Import-nya `org.hibernate.Session` dan `org.hibernate.Transaction`.

Jika kode di dalam transaksi menghasilkan nilai, gunakan **`fromTransaction`**.

:::danger persist() tanpa transaksi
Pada percobaan, memanggil `persist()` pada session **tanpa transaksi** tidak menyimpan apa pun, dan **tidak ada error**. Jumlah baris tetap sama. Pastikan setiap perubahan data berada di dalam transaksi.
:::

## 🕳️ Rollback dan Nomor ID

Pada percobaan, `insert` yang dibatalkan tidak menambah data, tetapi **nomor ID-nya tidak dipakai ulang**. Penyimpanan berikutnya melompati satu angka. Jangan menganggap ID selalu berurutan tanpa celah.

## ⚠️ persist() Hanya untuk Object Baru

Memanggil `persist()` pada object yang sudah memiliki ID dari database menghasilkan `Detached entity passed to persist`. Untuk object seperti itu, lihat [mengubah data](/spring/springframework/hibernate-crud/mengubah-data).
