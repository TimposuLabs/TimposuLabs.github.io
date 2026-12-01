---
sidebar_position: 3
title: 'One-to-One Dua Arah'
---

Bagaimana jika kita punya detail, lalu ingin tahu **pemiliknya**? Tambahkan referensi balik. **Skema tabel tidak berubah.**

## 🔄 Sisi Inverse

```java title="entity/DetailInstruktur.java"
package com.timposulabs.relasi.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToOne;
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

    @OneToOne(mappedBy = "detail", cascade = {CascadeType.PERSIST, CascadeType.MERGE})
    private Instruktur instruktur;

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

    public Instruktur getInstruktur() {
        return instruktur;
    }

    void setInstruktur(Instruktur instruktur) {
        this.instruktur = instruktur;
    }
}
```

`mappedBy = "detail"` artinya: hubungan ini **sudah diatur** oleh property `detail` di class `Instruktur`.

Pada `Instruktur`, ganti `setDetail` agar **kedua sisi** di memori selaras:

```java
public void setDetail(DetailInstruktur detail) {
    this.detail = detail;
    if (detail != null) {
        detail.setInstruktur(this);
    }
}
```

## ▶️ Dari Detail ke Instruktur, lalu Menghapus Detail

```java title="Aplikasi.java"
package com.timposulabs.relasi;

import com.timposulabs.relasi.entity.DetailInstruktur;
import com.timposulabs.relasi.entity.Instruktur;
import org.hibernate.Session;
import org.hibernate.SessionFactory;

public class Aplikasi {

    public static void main(String[] args) {
        try (SessionFactory factory = HibernateUtil.buatSessionFactory()) {
            DataLatihan.kosongkan(factory);

            Instruktur rina = new Instruktur("Rina", "rina@example.com");
            rina.setDetail(new DetailInstruktur("youtube.com/@rina", "berkebun"));
            factory.inTransaction(session -> session.persist(rina));

            factory.inTransaction(session -> System.out.println(
                    "Pemilik hobi berkebun : " + cariDetail(session).getInstruktur().getNama()));

            // Percobaan 1: hapus detail TANPA melepas hubungan
            factory.inTransaction(session -> session.remove(cariDetail(session)));
            System.out.println("Tanpa dilepas : "
                    + DataLatihan.ringkas(factory, "instruktur", "detail_instruktur"));

            // Percobaan 2: lepaskan hubungan, baru hapus
            factory.inTransaction(session -> {
                DetailInstruktur detail = cariDetail(session);
                detail.getInstruktur().setDetail(null);
                session.remove(detail);
            });
            System.out.println("Setelah dilepas : "
                    + DataLatihan.ringkas(factory, "instruktur", "detail_instruktur"));
        }
    }

    private static DetailInstruktur cariDetail(Session session) {
        return session
                .createSelectionQuery(
                        "from DetailInstruktur d where d.hobi = :hobi", DetailInstruktur.class)
                .setParameter("hobi", "berkebun")
                .getSingleResult();
    }
}
```

```text title="Output tanpa baris SQL"
Pemilik hobi berkebun : Rina
Tanpa dilepas : instruktur=1, detail_instruktur=1
Setelah dilepas : instruktur=1, detail_instruktur=0
```

## 🔇 Penghapusan yang Diam-Diam Batal

Percobaan 1 **tidak menghasilkan error, tetapi tidak ada yang terhapus**, dan tidak ada SQL `delete`.

Penyebabnya: `Instruktur` yang dimuat masih menunjuk detail tersebut, dengan cascade `ALL` (termasuk `PERSIST`). Saat commit, cascade itu membuat penghapusan **dibatalkan**.

**Lepaskan dulu hubungannya** dari sisi pemilik, baru hapus. Setelah itu terlihat dua SQL: `update instruktur` lalu `delete from detail_instruktur`.

:::tip
Karena kegagalannya tanpa suara, **periksa hasil di database** atau tulis test untuk operasi hapus.
:::

## 🧯 Mengapa Cascade Sisi Detail Tanpa REMOVE?

Sisi detail hanya diberi `PERSIST` dan `MERGE`. Dengan begitu, menghapus detail **tidak** ikut menghapus instruktur. Jika `REMOVE` ditambahkan di sini, menghapus profil akan menghapus orangnya juga.

:::note
Pada relasi dua arah, `toString()` yang mencetak kedua sisi akan saling memanggil tanpa henti. Jangan sertakan referensi balik di `toString()`. Hal serupa berlaku saat mengubah entity menjadi JSON.
:::
