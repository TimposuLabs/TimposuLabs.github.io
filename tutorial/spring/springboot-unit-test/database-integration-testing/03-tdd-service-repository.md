---
sidebar_position: 3
title: 'TDD untuk Service dan Repository'
---

Sekarang service dan repository dibuat dengan siklus **Red → Green**.

## 🔴 Red: Tulis Test Lebih Dulu

Buat `LayananAnggotaTest.java` di `src/test/java/com/timposulabs/toko`:

```java
package com.timposulabs.toko;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;

@SpringBootTest
@TestPropertySource(locations = "classpath:application-integrasi.properties")
class LayananAnggotaTest {

    @Autowired
    private LayananAnggota layananAnggota;

    @Autowired
    private AnggotaRepository repository;

    @Test
    void daftarAnggotaBaru() {
        layananAnggota.daftar("Azwar", "azwar@example.com");

        Anggota anggota = repository.findByEmail("azwar@example.com").orElseThrow();

        assertEquals("Azwar", anggota.getNama());
    }
}
```

`LayananAnggota` dan `AnggotaRepository` belum ada, sehingga kode **gagal dikompilasi**. Pada TDD, ini sudah termasuk tahap *Red*. Test yang ditulis lebih dulu menentukan seperti apa class yang kita butuhkan.

## 🟢 Green: Buat Repository

```java
package com.timposulabs.toko;

import java.util.Optional;
import org.springframework.data.repository.CrudRepository;

public interface AnggotaRepository extends CrudRepository<Anggota, Integer> {

    Optional<Anggota> findByEmail(String email);
}
```

* `CrudRepository<Anggota, Integer>`: tipe entity dan tipe *primary key*. Method dasar seperti `save`, `findById`, dan `deleteById` langsung tersedia.
* `findByEmail`: Spring Data JPA membuat query-nya berdasarkan **nama method**.

## 🟢 Green: Buat Service

```java
package com.timposulabs.toko;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class LayananAnggota {

    private final AnggotaRepository repository;

    public LayananAnggota(AnggotaRepository repository) {
        this.repository = repository;
    }

    public void daftar(String nama, String email) {
        repository.save(new Anggota(nama, email));
    }
}
```

Jalankan test:

```bash
mvn test -Dtest=LayananAnggotaTest
```

Test lulus ✅. Pada log juga terlihat Hibernate membuat tabel `anggota` di H2.

:::tip
Perhatikan bahwa hasilnya diperiksa dengan **membaca kembali dari database**, bukan hanya memastikan `daftar()` tidak melempar exception.
:::
