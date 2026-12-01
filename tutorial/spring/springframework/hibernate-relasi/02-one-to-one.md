---
sidebar_position: 2
title: 'One-to-One Satu Arah'
---

Setiap instruktur punya **satu** detail. Dari instruktur kita bisa membuka detailnya.

## 👤 Entity

```java title="entity/DetailInstruktur.java"
package com.timposulabs.relasi.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "detail_instruktur")
public class DetailInstruktur {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "kanal_video")
    private String kanalVideo;

    private String hobi;

    protected DetailInstruktur() {
    }

    public DetailInstruktur(String kanalVideo, String hobi) {
        this.kanalVideo = kanalVideo;
        this.hobi = hobi;
    }

    public Integer getId() {
        return id;
    }

    public String getHobi() {
        return hobi;
    }
}
```

```java title="entity/Instruktur.java"
package com.timposulabs.relasi.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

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
    }
}
```

* `@OneToOne` menyatakan jenis relasi.
* `@JoinColumn(name = "detail_id")` menunjuk kolom foreign key pada tabel `instruktur`.

## 🔧 HibernateUtil

```java title="HibernateUtil.java"
package com.timposulabs.relasi;

import com.timposulabs.relasi.entity.DetailInstruktur;
import com.timposulabs.relasi.entity.Instruktur;
import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;

public class HibernateUtil {

    public static SessionFactory buatSessionFactory() {
        return new Configuration()
                .configure()
                .setProperty("jakarta.persistence.jdbc.password", System.getenv("DB_PASSWORD"))
                .addAnnotatedClass(Instruktur.class)
                .addAnnotatedClass(DetailInstruktur.class)
                .buildSessionFactory();
    }
}
```

## ▶️ Simpan, Baca, Hapus

```java title="Aplikasi.java"
package com.timposulabs.relasi;

import com.timposulabs.relasi.entity.DetailInstruktur;
import com.timposulabs.relasi.entity.Instruktur;
import org.hibernate.SessionFactory;

public class Aplikasi {

    public static void main(String[] args) {
        try (SessionFactory factory = HibernateUtil.buatSessionFactory()) {
            DataLatihan.kosongkan(factory);

            Instruktur rina = new Instruktur("Rina", "rina@example.com");
            rina.setDetail(new DetailInstruktur("youtube.com/@rina", "berkebun"));

            factory.inTransaction(session -> session.persist(rina));
            System.out.println("Disimpan : "
                    + DataLatihan.ringkas(factory, "instruktur", "detail_instruktur"));

            factory.inTransaction(session -> {
                Instruktur dibaca = session.find(Instruktur.class, rina.getId());
                System.out.println("Dibaca   : " + dibaca.getNama()
                        + ", hobi " + dibaca.getDetail().getHobi());
            });

            factory.inTransaction(session ->
                    session.remove(session.find(Instruktur.class, rina.getId())));
            System.out.println("Dihapus  : "
                    + DataLatihan.ringkas(factory, "instruktur", "detail_instruktur"));
        }
    }
}
```

```text title="Output tanpa baris SQL"
Disimpan : instruktur=1, detail_instruktur=1
Dibaca   : Rina, hobi berkebun
Dihapus  : instruktur=0, detail_instruktur=0
```

Hanya `rina` yang di-`persist` dan di-`remove`, tetapi detailnya ikut tersimpan dan ikut terhapus. Itu hasil **cascade**.

## 🌊 Jenis Cascade

| `CascadeType` | Meneruskan operasi |
| --- | --- |
| `PERSIST` | `persist` |
| `MERGE` | `merge` |
| `REMOVE` | `remove` |
| `REFRESH` | `refresh` |
| `DETACH` | `detach` |
| `ALL` | Semua jenis di atas |

**Secara bawaan tidak ada cascade.** Beberapa jenis bisa dipilih: `cascade = {CascadeType.PERSIST, CascadeType.MERGE}`.

Tanpa cascade yang sesuai, menyimpan entity yang menunjuk object baru bisa gagal dengan `TransientPropertyValueException`.

:::warning
`REMOVE` (termasuk di dalam `ALL`) menghapus data lain secara otomatis. Pakai hanya jika data terkait memang **milik** entity itu dan tidak punya arti tanpanya.
:::
