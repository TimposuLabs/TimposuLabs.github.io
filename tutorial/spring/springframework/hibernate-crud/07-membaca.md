---
sidebar_position: 7
title: 'Membaca Data'
---

## 🔍 find()

`find()` mengambil satu entity berdasarkan **primary key**.

```java title="Aplikasi.java"
package com.timposulabs.hibernate;

import com.timposulabs.hibernate.entity.Peserta;
import org.hibernate.SessionFactory;

public class Aplikasi {

    public static void main(String[] args) {
        try (SessionFactory factory = HibernateUtil.buatSessionFactory()) {
            factory.inTransaction(session -> {
                Peserta pertama = session.find(Peserta.class, 1);
                System.out.println(pertama);

                Peserta lagi = session.find(Peserta.class, 1);
                System.out.println("Object sama? " + (pertama == lagi));

                System.out.println(session.find(Peserta.class, 999));
            });
        }
    }
}
```

```text title="Output"
Hibernate: select p1_0.id,p1_0.email,p1_0.nama_belakang,p1_0.nama_depan from peserta p1_0 where p1_0.id=?
Peserta{id=1, nama=Ani Wijaya, email=ani@example.com}
Object sama? true
Hibernate: select p1_0.id,p1_0.email,p1_0.nama_belakang,p1_0.nama_depan from peserta p1_0 where p1_0.id=?
null
```

## 🧠 Persistence Context

Perhatikan: `find()` kedua untuk ID `1` **tidak menjalankan SQL**, dan mengembalikan object yang sama.

Session menyimpan entity yang sedang dikelolanya di **persistence context**. Cakupannya **satu session**. Session baru akan membaca lagi.

## ❓ Data Tidak Ada

`find()` mengembalikan **`null`**. Selalu periksa sebelum memakai hasilnya.

:::note
Tutorial lama memakai `session.get()`. Di Hibernate 7.4, `get()` ditandai **deprecated**. Gunakan `find()`.
:::

## 🔗 getReference()

`getReference()` bisa memberikan **proxy** tanpa langsung membaca database. Pada percobaan dengan ID yang tidak ada, pemanggilannya berhasil, dan error `No row with the given identifier exists` baru muncul **saat datanya dibutuhkan**. Untuk membaca data secara biasa, gunakan `find()`.
