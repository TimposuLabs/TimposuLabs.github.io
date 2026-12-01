---
sidebar_position: 9
title: 'Mengubah Data'
---

## ✨ Dirty Checking

Entity yang diambil di dalam session berstatus **managed**. Cukup ubah lewat setter. Saat commit, Hibernate mendeteksi perubahannya.

```java title="Aplikasi.java"
package com.timposulabs.hibernate;

import com.timposulabs.hibernate.entity.Peserta;
import org.hibernate.SessionFactory;

public class Aplikasi {

    public static void main(String[] args) {
        try (SessionFactory factory = HibernateUtil.buatSessionFactory()) {
            factory.inTransaction(session -> {
                Peserta peserta = session.find(Peserta.class, 1);
                peserta.setEmail("ani.baru@example.com");
            });

            Peserta hasil = factory.fromTransaction(
                    session -> session.find(Peserta.class, 1));
            System.out.println(hasil);
        }
    }
}
```

```text title="Output"
Hibernate: select p1_0.id,p1_0.email,p1_0.nama_belakang,p1_0.nama_depan from peserta p1_0 where p1_0.id=?
Hibernate: update peserta set email=?,nama_belakang=?,nama_depan=? where id=?
Hibernate: select p1_0.id,p1_0.email,p1_0.nama_belakang,p1_0.nama_depan from peserta p1_0 where p1_0.id=?
Peserta{id=1, nama=Ani Wijaya, email=ani.baru@example.com}
```

Hasil `fromTransaction` disimpan dulu ke variabel bertipe `Peserta`. Pada percobaan, memasukkannya **langsung** ke `System.out.println(...)` gagal di-compile dengan pesan `reference to println is ambiguous`.

Tidak ada pemanggilan "simpan", tetapi `update` tetap dijalankan. Pada percobaan, membaca entity **tanpa mengubahnya** tidak menghasilkan `update`.

:::warning
Karena perubahan pada entity managed ikut tersimpan, **jangan mengubah entity hanya untuk keperluan tampilan** di dalam transaksi.
:::

## 📤 Object yang Sudah Lepas: merge()

Setelah session ditutup, object menjadi **detached**. Mengubahnya tidak berdampak ke database. Gunakan `merge()` di session baru:

```java
Peserta lepas = factory.fromTransaction(s -> s.find(Peserta.class, 1));
lepas.setEmail("lain@example.com");

factory.inTransaction(session -> {
    Peserta dikelola = session.merge(lepas);
});
```

Pada percobaan, `merge()` mengembalikan **object lain** yang managed. Object `lepas` tetap detached. Perubahan selanjutnya harus dilakukan pada **hasil** `merge()`.

`merge()` menyalin keadaan object ke database, termasuk nilai yang mungkin sudah **usang**. Jangan langsung me-merge object yang dibentuk dari input pengguna tanpa memeriksa field-nya.

## 📚 Bulk Update

Untuk mengubah banyak baris sekaligus:

```java title="Aplikasi.java"
package com.timposulabs.hibernate;

import com.timposulabs.hibernate.entity.Peserta;
import org.hibernate.SessionFactory;

public class Aplikasi {

    public static void main(String[] args) {
        try (SessionFactory factory = HibernateUtil.buatSessionFactory()) {
            factory.inTransaction(session -> {
                Peserta dedi = session.find(Peserta.class, 4);

                int jumlah = session
                        .createMutationQuery(
                                "update Peserta p set p.email = :email where p.id = :id")
                        .setParameter("email", "dedi@example.com")
                        .setParameter("id", 4)
                        .executeUpdate();

                System.out.println("Baris berubah : " + jumlah);
                System.out.println("Object lama   : " + dedi.getEmail());

                session.refresh(dedi);
                System.out.println("Setelah refresh: " + dedi.getEmail());
            });
        }
    }
}
```

```text title="Output"
Hibernate: select p1_0.id,p1_0.email,p1_0.nama_belakang,p1_0.nama_depan from peserta p1_0 where p1_0.id=?
Hibernate: update peserta p1_0 set email=? where p1_0.id=?
Baris berubah : 1
Object lama   : dedi@contoh.org
Hibernate: select p1_0.id,p1_0.email,p1_0.nama_belakang,p1_0.nama_depan from peserta p1_0 where p1_0.id=?
Setelah refresh: dedi@example.com
```

Bulk update berjalan **langsung di database**. Object yang sudah dimuat **tidak ikut diperbarui** sampai di-`refresh`.

:::danger
Bulk update **tanpa `where`** mengubah **semua baris**. Periksa kondisinya dan jumlah baris yang berubah. Coba dulu di database latihan.
:::
