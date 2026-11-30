---
sidebar_position: 1
title: 'Transaksi: Entity dan Test Pertama'
---

Di seri ini kita menambahkan fitur **transaksi belanja anggota** dengan pendekatan [TDD](/spring/springboot-unit-test/test-driven-development/pengenalan-tdd): mencatat, menghapus, dan menampilkan ringkasan belanja.

Seri ini melanjutkan project `toko-testing` dari [Database Integration Testing](/spring/springboot-unit-test/database-integration-testing/konfigurasi-h2).

## 🔴 Red: Test Lebih Dulu

Buat `LayananTransaksiTest.java`:

```java
@SpringBootTest
@TestPropertySource(locations = "classpath:application-integrasi.properties")
class LayananTransaksiTest {

    @Autowired
    private LayananTransaksi layananTransaksi;

    @Autowired
    private TransaksiRepository repository;

    @Autowired
    private JdbcTemplate jdbc;

    @BeforeEach
    void siapkanData() {
        jdbc.update("INSERT INTO anggota (nama, email) VALUES (?, ?)",
                "Aco", "aco@example.com");
    }

    @AfterEach
    void bersihkanData() {
        jdbc.update("DELETE FROM transaksi");
        jdbc.update("DELETE FROM anggota");
        jdbc.execute("ALTER TABLE transaksi ALTER COLUMN id RESTART WITH 1");
        jdbc.execute("ALTER TABLE anggota ALTER COLUMN id RESTART WITH 1");
    }

    @Test
    void catatTransaksiBaru() {
        assertTrue(layananTransaksi.catat(1, "BUKU", 25000));

        assertEquals(1, repository.findByAnggotaIdAndKategori(1, Kategori.BUKU).size());
    }
}
```

Import untuk test di atas:

```java
package com.timposulabs.toko;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.TestPropertySource;
```

Untuk service, import yang diperlukan adalah `org.springframework.stereotype.Service` dan `org.springframework.transaction.annotation.Transactional`.

Class `LayananTransaksi`, `TransaksiRepository`, dan `Kategori` belum ada. Test inilah yang menentukan apa yang perlu dibuat.

## 1️⃣ Kategori dan Entity

`Kategori.java`:

```java
package com.timposulabs.toko;

public enum Kategori {
    BUKU, ALAT_TULIS, ELEKTRONIK
}
```

`Transaksi.java`:

```java
package com.timposulabs.toko;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "transaksi")
public class Transaksi {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "anggota_id", nullable = false)
    private Integer anggotaId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Kategori kategori;

    @Column(nullable = false)
    private int jumlah;

    protected Transaksi() {
    }

    public Transaksi(Integer anggotaId, Kategori kategori, int jumlah) {
        this.anggotaId = anggotaId;
        this.kategori = kategori;
        this.jumlah = jumlah;
    }

    public Integer getId() {
        return id;
    }

    public Integer getAnggotaId() {
        return anggotaId;
    }

    public Kategori getKategori() {
        return kategori;
    }

    public int getJumlah() {
        return jumlah;
    }
}
```

* `jumlah` adalah nilai belanja dalam rupiah.
* `EnumType.STRING` menyimpan **nama** kategori. Jika yang disimpan nomor urutnya (`ORDINAL`), menyisipkan kategori baru di tengah enum akan mengacaukan data lama.
* `anggotaId` disimpan sebagai angka biasa agar contohnya sederhana. Akibatnya database **tidak mencegah** transaksi milik anggota yang tidak ada. Pada aplikasi nyata, pertimbangkan *foreign key* dan relasi `@ManyToOne` (lihat seri [JPA/Hibernate](/spring/springboot/springboot-jpa-hibernate/one-to-many)).

:::info
Daripada membuat tabel terpisah untuk setiap kategori, kita memakai **satu tabel dengan kolom `kategori`**. Menambah kategori baru tidak memerlukan entity dan repository baru.
:::

## 2️⃣ Repository

```java
package com.timposulabs.toko;

import java.util.List;
import org.springframework.data.repository.CrudRepository;

public interface TransaksiRepository extends CrudRepository<Transaksi, Integer> {

    List<Transaksi> findByAnggotaId(Integer anggotaId);

    List<Transaksi> findByAnggotaIdAndKategori(Integer anggotaId, Kategori kategori);

    void deleteByAnggotaId(Integer anggotaId);
}
```

## 3️⃣ Service Kosong

Buat service dengan isi seadanya agar kode bisa dikompilasi:

```java
@Service
@Transactional
public class LayananTransaksi {

    public boolean catat(int anggotaId, String kategori, int jumlah) {
        return false;
    }
}
```

Jalankan test. Hasilnya gagal:

```
expected: <true> but was: <false>
```

## 🟢 Green

```java
@Service
@Transactional
public class LayananTransaksi {

    private final AnggotaRepository anggotaRepository;
    private final TransaksiRepository transaksiRepository;

    public LayananTransaksi(AnggotaRepository anggotaRepository,
                            TransaksiRepository transaksiRepository) {
        this.anggotaRepository = anggotaRepository;
        this.transaksiRepository = transaksiRepository;
    }

    public boolean catat(int anggotaId, String kategori, int jumlah) {
        if (!anggotaRepository.existsById(anggotaId)) {
            return false;
        }
        transaksiRepository.save(
                new Transaksi(anggotaId, Kategori.valueOf(kategori), jumlah));
        return true;
    }
}
```

Test lulus ✅. Validasi akan ditambahkan setelah ada test yang memintanya.

## ⚠️ Jebakan: Prototype Bean di Dalam Service

Untuk membuat data baru, kita memakai `new Transaksi(...)`, **bukan** meng-*inject* bean ber-scope prototype ke dalam service.

Service ber-scope singleton hanya di-*inject* **satu kali**. Jika sebuah prototype bean di-*inject* sebagai field, service akan **terus memakai objek yang sama**:

```java
@Component
class Pemakai {
    @Autowired
    private Pelanggan pelanggan; // prototype, tetapi hanya di-inject sekali

    Pelanggan ambil() {
        return pelanggan;
    }
}

// pemakai.ambil() == pemakai.ambil()  ->  true
```

Memakai ulang satu objek untuk banyak data sangat berbahaya ketika beberapa request berjalan bersamaan, karena data antar request bisa tertukar. Untuk entity, cukup gunakan `new`. Jika benar-benar membutuhkan instance prototype baru, minta lewat `ObjectProvider<T>.getObject()`.
