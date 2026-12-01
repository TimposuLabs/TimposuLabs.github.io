---
sidebar_position: 7
title: 'Many-to-Many'
---

Satu kursus diikuti **banyak** peserta, dan satu peserta mengikuti **banyak** kursus. Hubungannya disimpan di **tabel penghubung** `kursus_peserta`.

Aturan bisnis: menghapus kursus **tidak** menghapus peserta, dan sebaliknya.

## 🧑‍🎓 Peserta: Sisi Inverse

```java title="entity/Peserta.java"
package com.timposulabs.relasi.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.Table;
import java.util.LinkedHashSet;
import java.util.Set;

@Entity
@Table(name = "peserta")
public class Peserta {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String nama;

    private String email;

    @ManyToMany(mappedBy = "peserta")
    private Set<Kursus> kursus = new LinkedHashSet<>();

    protected Peserta() {
    }

    public Peserta(String nama) {
        this.nama = nama;
        this.email = nama.toLowerCase() + "@example.com";
    }

    public Integer getId() {
        return id;
    }

    public String getNama() {
        return nama;
    }

    public Set<Kursus> getKursus() {
        return kursus;
    }
}
```

## 📘 Kursus: Sisi Pemilik

Tambahkan pada `Kursus`:

```java
@ManyToMany(cascade = {CascadeType.PERSIST, CascadeType.MERGE})
@JoinTable(
        name = "kursus_peserta",
        joinColumns = @JoinColumn(name = "kursus_id"),
        inverseJoinColumns = @JoinColumn(name = "peserta_id"))
private Set<Peserta> peserta = new LinkedHashSet<>();

public void tambahPeserta(Peserta baru) {
    peserta.add(baru);
    baru.getKursus().add(this);
}

public void keluarkanPeserta(Peserta lama) {
    peserta.remove(lama);
    lama.getKursus().remove(this);
}
```

```java
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import java.util.LinkedHashSet;
import java.util.Set;
```

* `joinColumns`: kolom yang menunjuk **entity ini** (kursus).
* `inverseJoinColumns`: kolom yang menunjuk **entity di seberang** (peserta).

:::danger Hanya satu pemilik
Sebagian tutorial menulis `@JoinTable` pada **kedua** class. Akibatnya ada dua pemilik untuk tabel yang sama. Tulis `@JoinTable` di satu sisi, dan pakai **`mappedBy`** di sisi lain.
:::

Tambahkan `.addAnnotatedClass(Peserta.class)` pada `HibernateUtil`.

## ▶️ Percobaan

```java title="Aplikasi.java"
package com.timposulabs.relasi;

import com.timposulabs.relasi.entity.Kursus;
import com.timposulabs.relasi.entity.Peserta;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.exception.ConstraintViolationException;
import java.util.List;

public class Aplikasi {

    public static void main(String[] args) {
        try (SessionFactory factory = HibernateUtil.buatSessionFactory()) {
            DataLatihan.kosongkan(factory);

            Kursus docker = new Kursus("Docker Dasar");
            docker.tambahPeserta(new Peserta("Ani"));
            docker.tambahPeserta(new Peserta("Budi"));
            docker.tambahPeserta(new Peserta("Citra"));
            Kursus linux = new Kursus("Linux Dasar");
            factory.inTransaction(session -> {
                session.persist(docker);
                session.persist(linux);
            });
            ringkas("Disimpan", factory);

            // Hanya mengubah sisi inverse
            factory.inTransaction(session -> cariPeserta(session, "Ani")
                    .getKursus()
                    .add(session.find(Kursus.class, linux.getId())));
            ringkas("Sisi inverse saja", factory);

            // Lewat method yang mengatur kedua sisi
            factory.inTransaction(session -> session.find(Kursus.class, linux.getId())
                    .tambahPeserta(cariPeserta(session, "Ani")));
            ringkas("Lewat tambahPeserta", factory);

            factory.inTransaction(session -> System.out.println("Kursus Ani : "
                    + cariPeserta(session, "Ani").getKursus().stream()
                            .map(Kursus::getJudul).sorted().toList()));

            factory.inTransaction(session -> session.find(Kursus.class, docker.getId())
                    .keluarkanPeserta(cariPeserta(session, "Budi")));
            ringkas("Budi keluar", factory);

            factory.inTransaction(session ->
                    session.remove(session.find(Kursus.class, docker.getId())));
            ringkas("Docker dihapus", factory);

            try {
                factory.inTransaction(session -> session.remove(cariPeserta(session, "Ani")));
            } catch (ConstraintViolationException e) {
                System.out.println("Ani belum bisa dihapus: masih terdaftar di kursus");
            }

            factory.inTransaction(session -> {
                Peserta ani = cariPeserta(session, "Ani");
                for (Kursus kursus : List.copyOf(ani.getKursus())) {
                    kursus.keluarkanPeserta(ani);
                }
                session.remove(ani);
            });
            ringkas("Ani dihapus", factory);
        }
    }

    private static Peserta cariPeserta(Session session, String nama) {
        return session
                .createSelectionQuery("from Peserta p where p.nama = :nama", Peserta.class)
                .setParameter("nama", nama)
                .getSingleResult();
    }

    private static void ringkas(String judul, SessionFactory factory) {
        System.out.println(judul + " : "
                + DataLatihan.ringkas(factory, "kursus", "peserta", "kursus_peserta"));
    }
}
```

```text title="Output tanpa baris SQL"
Disimpan : kursus=2, peserta=3, kursus_peserta=3
Sisi inverse saja : kursus=2, peserta=3, kursus_peserta=3
Lewat tambahPeserta : kursus=2, peserta=3, kursus_peserta=4
Kursus Ani : [Docker Dasar, Linux Dasar]
Budi keluar : kursus=2, peserta=3, kursus_peserta=3
Docker dihapus : kursus=1, peserta=3, kursus_peserta=1
Ani belum bisa dihapus: masih terdaftar di kursus
Ani dihapus : kursus=1, peserta=2, kursus_peserta=0
```

## 🧠 Pelajaran

| Kejadian | Penjelasan |
| --- | --- |
| Mengubah sisi inverse saja tidak tersimpan | Hanya sisi pemilik yang menentukan isi tabel penghubung |
| Menghapus kursus (pemilik) | Baris di tabel penghubung ikut dibersihkan, peserta tetap ada |
| Menghapus peserta (inverse) yang masih terdaftar gagal | Lepaskan dulu lewat sisi pemilik |

## 📦 Pakai Set, Bukan List

Pada percobaan, mengeluarkan **satu** anggota dari relasi many-to-many:

| Tipe koleksi di sisi pemilik | SQL |
| --- | --- |
| `Set` | Satu `delete ... where kursus_id=? and peserta_id=?` |
| `List` | `delete` **semua** baris kursus itu, lalu `insert` ulang yang tersisa |

Karena itu contoh ini memakai `Set`. Class di sini memakai `equals` dan `hashCode` bawaan Java, yang membandingkan **identitas object**. Jika object entity dari session berbeda dicampur dalam satu `Set`, Anda perlu merancang `equals` dan `hashCode` dengan hati-hati.

:::danger Jangan cascade REMOVE
Pada many-to-many, **hindari `CascadeType.REMOVE` dan `ALL`**. Menghapus satu kursus akan ikut menghapus pesertanya, yang mungkin masih mengikuti kursus lain.
:::
