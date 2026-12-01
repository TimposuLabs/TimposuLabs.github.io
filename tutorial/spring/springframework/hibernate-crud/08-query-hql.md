---
sidebar_position: 8
title: 'Query dengan HQL'
---

**HQL** (*Hibernate Query Language*) mirip SQL, tetapi memakai **nama entity dan property Java**, bukan nama tabel dan kolom.

| HQL | SQL |
| --- | --- |
| `Peserta` (nama entity) | `peserta` (tabel) |
| `namaBelakang` (property) | `nama_belakang` (kolom) |

## 🔎 Contoh

```java title="Aplikasi.java"
package com.timposulabs.hibernate;

import com.timposulabs.hibernate.entity.Peserta;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.SessionFactory;

public class Aplikasi {

    public static void main(String[] args) {
        try (SessionFactory factory = HibernateUtil.buatSessionFactory()) {
            factory.inTransaction(session -> {
                tampilkan("Semua", session
                        .createSelectionQuery("from Peserta p order by p.id", Peserta.class)
                        .getResultList());

                tampilkan("Nama belakang Wijaya", cariNamaBelakang(session, "Wijaya"));

                tampilkan("Wijaya atau Budi", session
                        .createSelectionQuery(
                                "from Peserta p where p.namaBelakang = :belakang "
                                        + "or p.namaDepan = :depan order by p.id",
                                Peserta.class)
                        .setParameter("belakang", "Wijaya")
                        .setParameter("depan", "Budi")
                        .getResultList());

                tampilkan("Email example.com", session
                        .createSelectionQuery(
                                "from Peserta p where p.email like :pola order by p.id",
                                Peserta.class)
                        .setParameter("pola", "%@example.com")
                        .getResultList());

                tampilkan("Input jahil",
                        cariNamaBelakang(session, "tidakada' or '1'='1"));
            });
        }
    }

    private static List<Peserta> cariNamaBelakang(Session session, String namaBelakang) {
        return session
                .createSelectionQuery(
                        "from Peserta p where p.namaBelakang = :nama order by p.id",
                        Peserta.class)
                .setParameter("nama", namaBelakang)
                .getResultList();
    }

    private static void tampilkan(String judul, List<Peserta> hasil) {
        System.out.println("== " + judul + " (" + hasil.size() + ")");
        hasil.forEach(System.out::println);
    }
}
```

Baris yang diawali `Hibernate:` dihilangkan dari output berikut agar mudah dibaca:

```text title="Output tanpa baris SQL"
== Semua (4)
Peserta{id=1, nama=Ani Wijaya, email=ani@example.com}
Peserta{id=2, nama=Budi Santoso, email=budi@example.com}
Peserta{id=3, nama=Citra Wijaya, email=citra@example.com}
Peserta{id=4, nama=Dedi Pratama, email=dedi@contoh.org}
== Nama belakang Wijaya (2)
Peserta{id=1, nama=Ani Wijaya, email=ani@example.com}
Peserta{id=3, nama=Citra Wijaya, email=citra@example.com}
== Wijaya atau Budi (3)
Peserta{id=1, nama=Ani Wijaya, email=ani@example.com}
Peserta{id=2, nama=Budi Santoso, email=budi@example.com}
Peserta{id=3, nama=Citra Wijaya, email=citra@example.com}
== Email example.com (3)
Peserta{id=1, nama=Ani Wijaya, email=ani@example.com}
Peserta{id=2, nama=Budi Santoso, email=budi@example.com}
Peserta{id=3, nama=Citra Wijaya, email=citra@example.com}
== Input jahil (0)
```

* `createSelectionQuery(hql, Peserta.class)` untuk membaca data, dengan hasil yang bertipe.
* `:nama` adalah **parameter bernama**, diisi lewat `setParameter`.

:::note
`createQuery(String)` tanpa tipe, yang banyak dipakai tutorial lama, ditandai **deprecated** di Hibernate 7.4.
:::

## 💉 SQL Injection

**Jangan menyambung input pengguna ke dalam teks query:**

```java
// BERBAHAYA
"from Peserta p where p.namaBelakang = '" + input + "'"
```

Pada percobaan dengan input `tidakada' or '1'='1`:

| Cara | Hasil |
| --- | --- |
| Disambung ke teks | **Semua baris** dikembalikan |
| Parameter bernama | `0` baris |

HQL **juga** bisa disusupi. Memakai ORM tidak otomatis aman. Selalu gunakan **parameter** untuk nilai.

## 💥 Kesalahan Umum

| Kesalahan | Pesan memuat |
| --- | --- |
| Memakai nama kolom, `p.nama_belakang` | `Could not resolve attribute` |
| Memakai nama tabel, `from peserta` | `Could not resolve root entity` |
