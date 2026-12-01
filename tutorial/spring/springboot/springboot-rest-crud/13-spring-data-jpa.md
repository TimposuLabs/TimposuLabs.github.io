---
sidebar_position: 13
title: 'Spring Data JPA'
---

`ProdukDAOImpl` berisi kode yang polanya akan **berulang** untuk entity lain. Bedanya hanya tipe entity dan tipe ID.

**Spring Data JPA** menyediakan implementasi CRUD tersebut. Kita cukup menulis *interface*.

## 1️⃣ Repository

`dao/ProdukRepository.java`:

```java
package com.timposulabs.restcrud.dao;

import com.timposulabs.restcrud.entity.Produk;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProdukRepository extends JpaRepository<Produk, Integer> {
}
```

`Produk` adalah tipe entity, dan `Integer` adalah tipe ID. Kita mendapatkan `findAll`, `findById`, `save`, `deleteById`, serta dukungan *pagination* dan *sorting*, **tanpa menulis class implementasi**.

Dependency-nya sudah ada, yaitu `spring-boot-starter-data-jpa`.

## 2️⃣ Ubah Service

**Hapus** `ProdukDAO.java` dan `ProdukDAOImpl.java`, lalu ubah `ProdukServiceImpl`:

```java
package com.timposulabs.restcrud.service;

import com.timposulabs.restcrud.dao.ProdukRepository;
import com.timposulabs.restcrud.entity.Produk;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
public class ProdukServiceImpl implements ProdukService {

    private final ProdukRepository repository;

    public ProdukServiceImpl(ProdukRepository repository) {
        this.repository = repository;
    }

    @Override
    public List<Produk> findAll() {
        return repository.findAll(Sort.by("id"));
    }

    @Override
    public Produk findById(int id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Produk save(Produk produk) {
        return repository.save(produk);
    }

    @Override
    public void deleteById(int id) {
        repository.deleteById(id);
    }
}
```

**Controller tidak berubah.** Ini manfaat memisahkan lapisan. Semua skenario uji `GET`, `POST`, `PUT`, `PATCH`, dan `DELETE` menghasilkan status yang sama seperti versi DAO.

## 📦 `Optional`

`findById` mengembalikan `Optional<Produk>`, yaitu wadah yang bisa berisi nilai atau kosong. Di atas kita memakai `orElse(null)` agar kontrak service tetap sama. Cara lain yang sering dipakai:

```java
return repository.findById(id)
        .orElseThrow(() -> new DataTidakDitemukanException("Produk tidak ditemukan: " + id));
```

## 🔁 `@Transactional`

Method bawaan seperti `save` dan `deleteById` sudah transaksional. Karena itu anotasinya dihapus dari service pada contoh ini.

:::warning
Jika satu method service melakukan **beberapa operasi tulis** yang harus berhasil atau gagal bersama, tetap beri `@Transactional` di method service tersebut.
:::

## ⚖️ `EntityManager` atau `JpaRepository`?

| | `EntityManager` | `JpaRepository` |
| --- | --- | --- |
| Kendali | Rinci | Abstraksi tingkat tinggi |
| Kode CRUD | Ditulis sendiri | Sudah tersedia |
| Query tambahan | JPQL atau native SQL | Nama method, atau `@Query` |

Keduanya bisa dipakai dalam satu project.

:::tip
Spring Data bisa membuat query dari **nama method**. Contohnya, `List<Produk> findByKategori(String kategori);` cukup ditulis di interface.
:::
