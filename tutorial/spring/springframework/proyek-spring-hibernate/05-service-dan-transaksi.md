---
sidebar_position: 5
title: 'Service dan Transaksi'
---

## 🧑‍🔧 Service

Service berada di antara controller dan DAO.

```java title="service/PesertaService.java"
package com.timposulabs.pelatihan.service;

import com.timposulabs.pelatihan.entity.Peserta;
import java.util.List;

public interface PesertaService {

    List<Peserta> cariSemua();

    Peserta cariById(int id);

    void simpan(Peserta peserta);

    void hapus(int id);
}
```

```java title="service/PesertaServiceImpl.java"
package com.timposulabs.pelatihan.service;

import com.timposulabs.pelatihan.dao.PesertaDao;
import com.timposulabs.pelatihan.entity.Peserta;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PesertaServiceImpl implements PesertaService {

    private final PesertaDao pesertaDao;

    public PesertaServiceImpl(PesertaDao pesertaDao) {
        this.pesertaDao = pesertaDao;
    }

    @Override
    @Transactional(readOnly = true)
    public List<Peserta> cariSemua() {
        return pesertaDao.cariSemua();
    }

    @Override
    @Transactional(readOnly = true)
    public Peserta cariById(int id) {
        return pesertaDao.cariById(id);
    }

    @Override
    @Transactional
    public void simpan(Peserta peserta) {
        pesertaDao.simpan(peserta);
    }

    @Override
    @Transactional
    public void hapus(int id) {
        pesertaDao.hapus(id);
    }
}
```

## 🔁 @Transactional

Pada seri Hibernate CRUD, Anda memanggil `factory.inTransaction(...)` sendiri. Di Spring, cukup tambahkan `@Transactional`:

1. Sebelum method berjalan, Spring **memulai transaksi** dan membuka session.
2. Method berjalan. DAO memakai session itu lewat `getCurrentSession()`.
3. Jika method selesai normal, transaksi **commit**. Jika melempar `RuntimeException`, transaksi **rollback**.

`readOnly = true` memberi tahu bahwa method hanya membaca. Itu dokumentasi yang berguna, dan memungkinkan optimasi.

:::danger Tanpa @Transactional
Pada percobaan, memanggil method DAO **tanpa** transaksi aktif menghasilkan error:

```text
org.hibernate.HibernateException: Could not obtain transaction-synchronized Session for current thread
```

Jika Anda melihatnya, periksa dua hal: apakah method service bertanda `@Transactional`, dan apakah konfigurasi memiliki `@EnableTransactionManagement`.
:::

## ❓ Mengapa Begitu Banyak Lapisan?

Pertanyaan yang wajar untuk aplikasi sekecil ini. Service saat ini hanya meneruskan panggilan ke DAO. Manfaatnya terlihat saat aplikasi tumbuh:

| Tanpa service | Dengan service |
| --- | --- |
| Controller yang mengatur transaksi | Transaksi diatur di satu tempat |
| Satu controller memanggil beberapa DAO, masing-masing dengan transaksinya sendiri | Beberapa DAO berjalan dalam **satu** transaksi |
| Aturan bisnis tersebar di controller | Aturan bisnis berkumpul dan mudah diuji |

Sebagai gambaran, bayangkan pendaftaran peserta ke kursus yang harus menyimpan peserta **dan** mencatat pendaftarannya. Keduanya harus berhasil bersama, atau gagal bersama:

```java title="Ilustrasi"
@Transactional
public void daftarkan(Peserta peserta, int idKursus) {
    pesertaDao.simpan(peserta);
    pendaftaranDao.catat(peserta, idKursus);
}
```

Jika `catat` gagal, `simpan` ikut dibatalkan. Itu hanya mungkin jika keduanya berada dalam satu transaksi yang dimulai di service. Kode di atas hanya ilustrasi, bukan bagian dari proyek ini.

:::tip Kapan boleh lebih sederhana?
Untuk aplikasi kecil, banyak tim menggabungkan service dan DAO, atau memakai Spring Data seperti pada [seri Spring Boot](/spring/springboot). Pelajari pola berlapis ini karena sangat umum ditemui pada kode yang sudah ada.
:::
