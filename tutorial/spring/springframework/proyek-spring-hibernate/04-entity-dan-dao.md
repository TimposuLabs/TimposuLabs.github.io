---
sidebar_position: 4
title: 'Entity dan DAO'
---

## 🧩 Entity

Sama dengan seri Hibernate CRUD, dengan dua perbedaan kecil: constructor tanpa parameter dibuat `public`, dan ada `setId`. Keduanya dibutuhkan Spring MVC saat mengikat data formulir ke object.

```java title="entity/Peserta.java"
package com.timposulabs.pelatihan.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "peserta")
public class Peserta {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "nama_depan")
    private String namaDepan;

    @Column(name = "nama_belakang")
    private String namaBelakang;

    @Column(name = "email")
    private String email;

    public Peserta() {
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getNamaDepan() {
        return namaDepan;
    }

    public void setNamaDepan(String namaDepan) {
        this.namaDepan = namaDepan;
    }

    public String getNamaBelakang() {
        return namaBelakang;
    }

    public void setNamaBelakang(String namaBelakang) {
        this.namaBelakang = namaBelakang;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }
}
```

## 📦 DAO

**DAO** (*Data Access Object*) adalah satu-satunya tempat yang berbicara dengan Hibernate. Mulai dengan interface:

```java title="dao/PesertaDao.java"
package com.timposulabs.pelatihan.dao;

import com.timposulabs.pelatihan.entity.Peserta;
import java.util.List;

public interface PesertaDao {

    List<Peserta> cariSemua();

    Peserta cariById(int id);

    void simpan(Peserta peserta);

    void hapus(int id);
}
```

Lalu implementasinya:

```java title="dao/PesertaDaoImpl.java"
package com.timposulabs.pelatihan.dao;

import com.timposulabs.pelatihan.entity.Peserta;
import java.util.List;
import org.hibernate.SessionFactory;
import org.springframework.stereotype.Repository;

@Repository
public class PesertaDaoImpl implements PesertaDao {

    private final SessionFactory sessionFactory;

    public PesertaDaoImpl(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }

    @Override
    public List<Peserta> cariSemua() {
        return sessionFactory.getCurrentSession()
                .createSelectionQuery("from Peserta p order by p.namaBelakang, p.namaDepan", Peserta.class)
                .getResultList();
    }

    @Override
    public Peserta cariById(int id) {
        return sessionFactory.getCurrentSession().find(Peserta.class, id);
    }

    @Override
    public void simpan(Peserta peserta) {
        sessionFactory.getCurrentSession().merge(peserta);
    }

    @Override
    public void hapus(int id) {
        var session = sessionFactory.getCurrentSession();
        Peserta peserta = session.find(Peserta.class, id);
        if (peserta != null) {
            session.remove(peserta);
        }
    }
}
```

## 🔍 Yang Perlu Diperhatikan

| Hal | Penjelasan |
| --- | --- |
| `@Repository` | Menandai class sebagai bean DAO, dan menerjemahkan exception database ke exception Spring |
| Constructor injection | `SessionFactory` dari konfigurasi disuntikkan Spring, tanpa `@Autowired` karena hanya ada satu constructor |
| `getCurrentSession()` | Mengambil session yang terikat pada **transaksi yang sedang berjalan**. Spring yang membuka dan menutupnya |
| `find` | Mengambil satu baris berdasarkan kunci utama, atau `null` jika tidak ada |
| `merge` | Menyimpan object baru **atau** memperbarui yang sudah ada, tergantung ada tidaknya `id` |
| `remove` | Hanya bisa untuk object yang sedang dikelola, sehingga dicari dulu dengan `find` |

:::info Pengganti saveOrUpdate
Kursus lama memakai `session.saveOrUpdate(...)`. Method itu **tidak ada lagi** di Hibernate 7. Gantinya `merge`, yang bekerja serupa untuk kasus di proyek ini. Penyimpanan lewat `merge` untuk object tanpa `id` langsung menjalankan `insert`, sedangkan untuk object dengan `id` menjalankan `select` lalu `update`.
:::

Perhatikan bahwa DAO **tidak** memulai transaksi dan tidak membuka session sendiri. Tugas itu milik lapisan di atasnya.
