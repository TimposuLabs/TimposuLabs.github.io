---
sidebar_position: 8
title: 'DAO dan Service Layer'
---

## 1️⃣ DAO

`dao/ProdukDAO.java`:

```java
package com.timposulabs.restcrud.dao;

import com.timposulabs.restcrud.entity.Produk;
import java.util.List;

public interface ProdukDAO {

    List<Produk> findAll();

    Produk findById(int id);

    Produk save(Produk produk);

    void deleteById(int id);
}
```

`dao/ProdukDAOImpl.java`:

```java
package com.timposulabs.restcrud.dao;

import com.timposulabs.restcrud.entity.Produk;
import jakarta.persistence.EntityManager;
import java.util.List;
import org.springframework.stereotype.Repository;

@Repository
public class ProdukDAOImpl implements ProdukDAO {

    private final EntityManager entityManager;

    public ProdukDAOImpl(EntityManager entityManager) {
        this.entityManager = entityManager;
    }

    @Override
    public List<Produk> findAll() {
        return entityManager
                .createQuery("SELECT p FROM Produk p ORDER BY p.id", Produk.class)
                .getResultList();
    }

    @Override
    public Produk findById(int id) {
        return entityManager.find(Produk.class, id);
    }

    @Override
    public Produk save(Produk produk) {
        return entityManager.merge(produk);
    }

    @Override
    public void deleteById(int id) {
        Produk produk = entityManager.find(Produk.class, id);
        if (produk != null) {
            entityManager.remove(produk);
        }
    }
}
```

### Bagaimana `merge` Menyimpan Data?

| Kondisi objek | Hasil |
| --- | --- |
| `id` bernilai `null` | **Data baru** dibuat |
| `id` data yang sudah ada | Data tersebut **diperbarui** |

`merge` mengembalikan objek yang dikelola JPA. Untuk data baru, **ID hasil database ada pada objek kembalian**, jadi kembalikan objek itu, bukan yang dikirim. Lihat juga [Update Data](/spring/springboot/springboot-jpa-hibernate/update-data).

:::note
Entity kita memakai `Integer`, sehingga "data baru" ditandai dengan `null`. Jika ID bertipe primitif `int`, penandanya `0`.
:::

## 2️⃣ Service Layer

**Service** berada di antara controller dan DAO. Tugasnya:

* Tempat **logika bisnis**.
* Menggabungkan data dari beberapa DAO atau sumber lain.
* Menentukan **batas transaksi**.

Karena itu DAO di atas **tidak** memakai `@Transactional`. Anotasi tersebut diletakkan di service.

`service/ProdukService.java`:

```java
package com.timposulabs.restcrud.service;

import com.timposulabs.restcrud.entity.Produk;
import java.util.List;

public interface ProdukService {

    List<Produk> findAll();

    Produk findById(int id);

    Produk save(Produk produk);

    void deleteById(int id);
}
```

`service/ProdukServiceImpl.java`:

```java
package com.timposulabs.restcrud.service;

import com.timposulabs.restcrud.dao.ProdukDAO;
import com.timposulabs.restcrud.entity.Produk;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProdukServiceImpl implements ProdukService {

    private final ProdukDAO produkDAO;

    public ProdukServiceImpl(ProdukDAO produkDAO) {
        this.produkDAO = produkDAO;
    }

    @Override
    public List<Produk> findAll() {
        return produkDAO.findAll();
    }

    @Override
    public Produk findById(int id) {
        return produkDAO.findById(id);
    }

    @Override
    @Transactional
    public Produk save(Produk produk) {
        return produkDAO.save(produk);
    }

    @Override
    @Transactional
    public void deleteById(int id) {
        produkDAO.deleteById(id);
    }
}
```

`@Service` adalah turunan `@Component`, sehingga class ditemukan lewat component scanning.

Sekarang service hanya meneruskan panggilan. Itu wajar. Lapisan ini memberi tempat yang jelas ketika logika bisnis bertambah.
