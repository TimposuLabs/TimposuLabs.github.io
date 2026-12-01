---
sidebar_position: 5
title: 'Eager dan Lazy Loading'
---

Saat instruktur dibaca, apakah semua kursusnya ikut dibaca?

| Jenis | Kapan data relasi dibaca |
| --- | --- |
| **Eager** | Harus ikut tersedia saat entity dimuat |
| **Lazy** | Ditunda sampai dibutuhkan (menurut spesifikasi JPA, ini petunjuk bagi implementasi) |

## 📋 Bawaan JPA

| Anotasi | Bawaan |
| --- | --- |
| `@OneToOne` | Eager |
| `@ManyToOne` | Eager |
| `@OneToMany` | Lazy |
| `@ManyToMany` | Lazy |

Bawaan bisa diubah: `@ManyToOne(fetch = FetchType.LAZY)`, seperti pada `Kursus`.

:::tip
Mulailah dengan **lazy**, lalu minta data tambahan secara eksplisit pada query yang membutuhkannya. Relasi eager ikut dimuat **di mana pun** entity itu dipakai, walaupun tidak diperlukan.
:::

## ▶️ Percobaan

```java title="Aplikasi.java"
package com.timposulabs.relasi;

import com.timposulabs.relasi.entity.Instruktur;
import com.timposulabs.relasi.entity.Kursus;
import java.util.List;
import org.hibernate.Hibernate;
import org.hibernate.LazyInitializationException;
import org.hibernate.Session;
import org.hibernate.SessionFactory;

public class Aplikasi {

    public static void main(String[] args) {
        try (SessionFactory factory = HibernateUtil.buatSessionFactory()) {
            DataLatihan.kosongkan(factory);
            factory.inTransaction(session -> {
                for (String nama : List.of("Sari", "Tono", "Umi")) {
                    Instruktur instruktur = new Instruktur(nama, nama + "@example.com");
                    instruktur.tambahKursus(new Kursus(nama + " - Dasar"));
                    instruktur.tambahKursus(new Kursus(nama + " - Lanjut"));
                    session.persist(instruktur);
                }
            });

            System.out.println("== Akses setelah session ditutup");
            Instruktur lepas = factory.fromTransaction(session -> cari(session, "Sari"));
            System.out.println("Sudah dimuat? " + Hibernate.isInitialized(lepas.getKursus()));
            try {
                lepas.getKursus().size();
            } catch (LazyInitializationException e) {
                System.out.println("Gagal: " + e.getClass().getSimpleName());
            }

            System.out.println("== Dimuat selagi session terbuka");
            Instruktur dimuat = factory.fromTransaction(session -> {
                Instruktur instruktur = cari(session, "Sari");
                Hibernate.initialize(instruktur.getKursus());
                return instruktur;
            });
            System.out.println("Jumlah kursus: " + dimuat.getKursus().size());

            System.out.println("== Join fetch");
            Instruktur diambil = factory.fromTransaction(session -> session
                    .createSelectionQuery(
                            "select i from Instruktur i join fetch i.kursus where i.nama = :nama",
                            Instruktur.class)
                    .setParameter("nama", "Sari")
                    .getSingleResult());
            System.out.println("Jumlah kursus: " + diambil.getKursus().size());

            System.out.println("== Daftar, satu per satu");
            factory.inTransaction(session -> tampilkan(session
                    .createSelectionQuery("from Instruktur i order by i.id", Instruktur.class)
                    .getResultList()));

            System.out.println("== Daftar, sekali jalan");
            factory.inTransaction(session -> tampilkan(session
                    .createSelectionQuery(
                            "select i from Instruktur i left join fetch i.kursus order by i.id",
                            Instruktur.class)
                    .getResultList()));
        }
    }

    private static Instruktur cari(Session session, String nama) {
        return session
                .createSelectionQuery("from Instruktur i where i.nama = :nama", Instruktur.class)
                .setParameter("nama", nama)
                .getSingleResult();
    }

    private static void tampilkan(List<Instruktur> daftar) {
        daftar.forEach(i -> System.out.println(i.getNama() + ": " + i.getKursus().size()));
    }
}
```

```text title="Output tanpa baris SQL"
== Akses setelah session ditutup
Sudah dimuat? false
Gagal: LazyInitializationException
== Dimuat selagi session terbuka
Jumlah kursus: 2
== Join fetch
Jumlah kursus: 2
== Daftar, satu per satu
Sari: 2
Tono: 2
Umi: 2
== Daftar, sekali jalan
Sari: 2
Tono: 2
Umi: 2
```

## 💥 LazyInitializationException

Data lazy hanya bisa dimuat **selama session terbuka**. Solusinya, muat saat session masih ada:

1. Memanggil `Hibernate.initialize(...)`, atau mengakses isinya, di dalam session.
2. Memakai **`join fetch`**, yang mengambil data utama dan relasinya dalam satu query.

Pada solusi 2, hanya **satu** SQL `select` yang muncul.

## 🐌 Masalah N+1

Lihat SQL pada dua bagian terakhir:

| Bagian | Jumlah `select` pada percobaan |
| --- | --- |
| Satu per satu | **4**: satu untuk daftar instruktur, lalu satu per instruktur |
| Sekali jalan | **1** |

Dengan 3 instruktur hasilnya 4 query. Dengan pola yang sama, **1000 instruktur** berarti sekitar 1001 query. Inilah masalah **N+1**.

:::warning
Lazy loading mencegah data yang tidak perlu ikut dimuat, tetapi bisa memicu N+1 jika relasi diakses di dalam perulangan. **Perhatikan SQL yang dihasilkan.**
:::

`left join fetch` menyertakan instruktur yang belum punya kursus. `join fetch` biasa tidak menyertakannya. Menggabungkan `join fetch` koleksi dengan **pembagian halaman** (*pagination*) memerlukan penanganan khusus, yang tidak dibahas di sini.
