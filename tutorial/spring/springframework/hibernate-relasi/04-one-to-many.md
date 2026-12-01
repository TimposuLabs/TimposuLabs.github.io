---
sidebar_position: 4
title: 'One-to-Many Dua Arah'
---

Satu instruktur punya **banyak** kursus, dan setiap kursus punya **paling banyak satu** instruktur.

Aturan bisnisnya: menghapus instruktur **tidak** menghapus kursus, dan sebaliknya.

## 📘 Kursus: Sisi Pemilik

```java title="entity/Kursus.java"
package com.timposulabs.relasi.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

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
}
```

## 👤 Instruktur: Sisi Inverse

```java title="entity/Instruktur.java"
package com.timposulabs.relasi.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "instruktur")
public class Instruktur {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String nama;

    private String email;

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "detail_id")
    private DetailInstruktur detail;

    @OneToMany(mappedBy = "instruktur", cascade = {
        CascadeType.PERSIST, CascadeType.MERGE, CascadeType.REFRESH, CascadeType.DETACH})
    @OrderBy("id")
    private List<Kursus> kursus = new ArrayList<>();

    protected Instruktur() {
    }

    public Instruktur(String nama, String email) {
        this.nama = nama;
        this.email = email;
    }

    public Integer getId() {
        return id;
    }

    public String getNama() {
        return nama;
    }

    public DetailInstruktur getDetail() {
        return detail;
    }

    public void setDetail(DetailInstruktur detail) {
        this.detail = detail;
        if (detail != null) {
            detail.setInstruktur(this);
        }
    }

    public List<Kursus> getKursus() {
        return kursus;
    }

    public void tambahKursus(Kursus kursusBaru) {
        kursus.add(kursusBaru);
        kursusBaru.setInstruktur(this);
    }
}
```

* `REMOVE` **sengaja tidak dipilih**, sesuai aturan bisnis.
* `tambahKursus` mengatur **kedua sisi** sekaligus.
* `@OrderBy("id")` membuat urutan daftar konsisten.

Tambahkan `.addAnnotatedClass(Kursus.class)` pada `HibernateUtil`, beserta `import`-nya.

## ▶️ Percobaan

```java title="Aplikasi.java"
package com.timposulabs.relasi;

import com.timposulabs.relasi.entity.Instruktur;
import com.timposulabs.relasi.entity.Kursus;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.exception.ConstraintViolationException;

public class Aplikasi {

    public static void main(String[] args) {
        try (SessionFactory factory = HibernateUtil.buatSessionFactory()) {
            DataLatihan.kosongkan(factory);

            Instruktur sari = new Instruktur("Sari", "sari@example.com");
            sari.tambahKursus(new Kursus("Java Dasar"));
            sari.tambahKursus(new Kursus("SQL Dasar"));
            factory.inTransaction(session -> session.persist(sari));
            System.out.println("Disimpan : "
                    + DataLatihan.ringkas(factory, "instruktur", "kursus"));

            factory.inTransaction(session -> session
                    .find(Instruktur.class, sari.getId())
                    .getKursus()
                    .forEach(k -> System.out.println("- " + k.getJudul())));

            // Hanya mengisi list, lupa mengatur sisi pemilik
            factory.inTransaction(session -> session
                    .find(Instruktur.class, sari.getId())
                    .getKursus()
                    .add(new Kursus("Git Dasar")));
            System.out.println("Kursus tanpa instruktur : " + factory.fromTransaction(session ->
                    session.createSelectionQuery(
                            "select count(k) from Kursus k where k.instruktur is null", Long.class)
                            .getSingleResult()));

            // Menghapus satu kursus tidak menghapus instrukturnya
            factory.inTransaction(session -> session.remove(cariKursus(session, "SQL Dasar")));
            System.out.println("Hapus kursus : "
                    + DataLatihan.ringkas(factory, "instruktur", "kursus"));

            try {
                factory.inTransaction(session ->
                        session.remove(session.find(Instruktur.class, sari.getId())));
            } catch (ConstraintViolationException e) {
                System.out.println("Instruktur belum bisa dihapus: masih ditunjuk kursus");
            }

            factory.inTransaction(session -> {
                Instruktur instruktur = session.find(Instruktur.class, sari.getId());
                instruktur.getKursus().forEach(k -> k.setInstruktur(null));
                session.remove(instruktur);
            });
            System.out.println("Hapus instruktur : "
                    + DataLatihan.ringkas(factory, "instruktur", "kursus"));
        }
    }

    private static Kursus cariKursus(Session session, String judul) {
        return session
                .createSelectionQuery("from Kursus k where k.judul = :judul", Kursus.class)
                .setParameter("judul", judul)
                .getSingleResult();
    }
}
```

```text title="Output tanpa baris SQL"
Disimpan : instruktur=1, kursus=2
- Java Dasar
- SQL Dasar
Kursus tanpa instruktur : 1
Hapus kursus : instruktur=1, kursus=2
Instruktur belum bisa dihapus: masih ditunjuk kursus
Hapus instruktur : instruktur=0, kursus=2
```

Database juga mencetak error pada log untuk penghapusan yang gagal. Itu bagian dari percobaan.

## 🧠 Pelajaran

1. **Sisi pemilik yang menentukan.** Kursus "Git Dasar" hanya dimasukkan ke list, sehingga tersimpan dengan `instruktur_id` kosong. Gunakan method seperti `tambahKursus`.
2. **Foreign key melindungi data.** Instruktur yang masih ditunjuk kursus tidak bisa dihapus. Lepaskan dulu hubungannya.
3. **Tanpa cascade `REMOVE`**, kursus tetap ada setelah instrukturnya dihapus.

:::note
Judul kursus diberi `UNIQUE` pada skema. Menyimpan judul yang sama menghasilkan `ConstraintViolationException` dengan pesan `Duplicate entry`.
:::
