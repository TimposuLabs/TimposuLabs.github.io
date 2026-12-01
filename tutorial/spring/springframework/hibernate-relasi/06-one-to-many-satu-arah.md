---
sidebar_position: 6
title: 'One-to-Many Satu Arah dan orphanRemoval'
---

Satu kursus punya banyak ulasan. Ulasan **tidak perlu** tahu kursusnya, dan **tidak punya arti** tanpa kursus.

## 💬 Ulasan

```java title="entity/Ulasan.java"
package com.timposulabs.relasi.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "ulasan")
public class Ulasan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String komentar;

    protected Ulasan() {
    }

    public Ulasan(String komentar) {
        this.komentar = komentar;
    }
}
```

## 📘 Tambahkan Koleksi pada Kursus

```java title="entity/Kursus.java"
package com.timposulabs.relasi.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "kursus")
public class Kursus {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String judul;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "instruktur_id")
    private Instruktur instruktur;

    @OneToMany(cascade = CascadeType.ALL)
    @JoinColumn(name = "kursus_id")
    @OrderBy("id")
    private List<Ulasan> ulasan = new ArrayList<>();

    protected Kursus() {
    }

    public Kursus(String judul) {
        this.judul = judul;
    }

    public Integer getId() {
        return id;
    }

    public String getJudul() {
        return judul;
    }

    public void setInstruktur(Instruktur instruktur) {
        this.instruktur = instruktur;
    }

    public List<Ulasan> getUlasan() {
        return ulasan;
    }

    public void tambahUlasan(Ulasan ulasanBaru) {
        ulasan.add(ulasanBaru);
    }
}
```

Karena tidak ada sisi balik, `@JoinColumn(name = "kursus_id")` menunjuk kolom foreign key **di tabel `ulasan`**.

Tambahkan `.addAnnotatedClass(Ulasan.class)` pada `HibernateUtil`.

## ▶️ Percobaan

```java title="Aplikasi.java"
package com.timposulabs.relasi;

import com.timposulabs.relasi.entity.Kursus;
import com.timposulabs.relasi.entity.Ulasan;
import org.hibernate.SessionFactory;

public class Aplikasi {

    public static void main(String[] args) {
        try (SessionFactory factory = HibernateUtil.buatSessionFactory()) {
            DataLatihan.kosongkan(factory);

            Kursus git = new Kursus("Git Dasar");
            git.tambahUlasan(new Ulasan("Penjelasannya jelas"));
            git.tambahUlasan(new Ulasan("Contohnya membantu"));
            factory.inTransaction(session -> session.persist(git));
            System.out.println("Disimpan : "
                    + DataLatihan.ringkas(factory, "kursus", "ulasan"));

            // Keluarkan satu ulasan dari daftar
            factory.inTransaction(session ->
                    session.find(Kursus.class, git.getId()).getUlasan().remove(0));
            System.out.println("Dikeluarkan : "
                    + DataLatihan.ringkas(factory, "kursus", "ulasan"));
            System.out.println("Ulasan tanpa kursus : " + factory.fromTransaction(session ->
                    session.createNativeQuery(
                            "select count(*) from ulasan where kursus_id is null", Long.class)
                            .getSingleResult()));

            factory.inTransaction(session ->
                    session.remove(session.find(Kursus.class, git.getId())));
            System.out.println("Kursus dihapus : "
                    + DataLatihan.ringkas(factory, "kursus", "ulasan"));
        }
    }
}
```

```text title="Output tanpa baris SQL"
Disimpan : kursus=1, ulasan=2
Dikeluarkan : kursus=1, ulasan=2
Ulasan tanpa kursus : 1
Kursus dihapus : kursus=0, ulasan=1
```

## 🔎 Yang Terlihat pada SQL

Saat menyimpan, Hibernate menjalankan `insert into ulasan (komentar)` **lalu** `update ulasan set kursus_id=?`. Pada relasi satu arah seperti ini, foreign key diisi lewat `update` tambahan. Relasi dua arah, dengan `@ManyToOne` sebagai pemilik, bisa mengisinya langsung saat `insert`.

## 👻 Ulasan Yatim

Mengeluarkan ulasan dari daftar hanya **mengosongkan `kursus_id`**. Barisnya tetap ada. Saat kursus dihapus, ulasan yang sudah lepas itu **tertinggal**, walaupun cascade `ALL`.

Cascade `REMOVE` hanya menjangkau data yang **masih terhubung**.

## 🧹 orphanRemoval

Ubah anotasinya:

```java
@OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
```

Jalankan lagi:

```text title="Output dengan orphanRemoval"
Disimpan : kursus=1, ulasan=2
Dikeluarkan : kursus=1, ulasan=1
Ulasan tanpa kursus : 0
Kursus dihapus : kursus=0, ulasan=0
```

Sekarang ulasan yang dikeluarkan dari daftar **dihapus** dari database.

| | Memicu penghapusan |
| --- | --- |
| `CascadeType.REMOVE` | Saat **induk dihapus** |
| `orphanRemoval = true` | Juga saat anak **dikeluarkan** dari relasi |

:::warning
Gunakan `orphanRemoval` hanya jika anak **sepenuhnya milik** satu induk. Dengan pengaturan ini, ubah isi koleksi yang sudah ada, dan **jangan mengganti object koleksinya** dengan list baru, karena Hibernate bisa menolak perubahan tersebut.
:::

Biarkan `orphanRemoval = true` aktif.
