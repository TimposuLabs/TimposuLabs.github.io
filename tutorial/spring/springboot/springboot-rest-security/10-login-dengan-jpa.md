---
sidebar_position: 10
title: 'Login dengan JPA (UserDetailsService)'
---

`JdbcUserDetailsManager` membaca user lewat query SQL. Jika project sudah memakai JPA, kita bisa memuat user lewat **entity** dan **repository** sendiri.

## 🔑 `UserDetailsService`

Interface ini hanya punya satu tugas: **memuat data user berdasarkan username**.

```
Login → UserDetailsService.loadUserByUsername(...) → UserDetails
      → Spring Security memeriksa password dan status akun
```

Kita **tidak membandingkan password sendiri**. Itu tetap dikerjakan Spring Security.

## 1️⃣ Tabel

Jalankan sebagai `root`. Hash di bawah memakai password latihan `latihan123`:

```sql
USE toko;

CREATE TABLE akun (
    id       INT NOT NULL AUTO_INCREMENT,
    username VARCHAR(50)  NOT NULL,
    password VARCHAR(100) NOT NULL,
    aktif    BOOLEAN      NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uk_akun_username (username)
);

CREATE TABLE akun_peran (
    akun_id INT         NOT NULL,
    peran   VARCHAR(50) NOT NULL,
    UNIQUE KEY uk_akun_peran (akun_id, peran),
    CONSTRAINT fk_akun_peran FOREIGN KEY (akun_id) REFERENCES akun (id)
);

INSERT INTO akun (id, username, password, aktif) VALUES
(1, 'aco',  '{bcrypt}$2a$10$YbFNTLlBraK1jvWYirHlMOZAyd64blZkfOyty.vKzIVYy92stdmKi', TRUE),
(2, 'ade',  '{bcrypt}$2a$10$7pbcp7OLa5AziGUhDdepUuWXI2AtEbJKXuV02eMBCSVyJsDQz04Ta', TRUE),
(3, 'ucup', '{bcrypt}$2a$10$X3G0XAusdIU6ZQX3uYec2.fyEs6rE3TzjD6yO1PthgO0ElvNA3QBi', TRUE);

INSERT INTO akun_peran (akun_id, peran) VALUES
(1, 'ROLE_STAF'),
(2, 'ROLE_STAF'),
(2, 'ROLE_MANAJER'),
(3, 'ROLE_STAF'),
(3, 'ROLE_MANAJER'),
(3, 'ROLE_ADMIN');
```

Tabel `anggota` dan `peran` dari materi sebelumnya boleh dihapus di database latihan.

## 2️⃣ Entity

`entity/Akun.java`:

```java
package com.timposulabs.restcrud.entity;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Table;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "akun")
public class Akun {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "username")
    private String username;

    @Column(name = "password")
    private String password;

    @Column(name = "aktif")
    private boolean aktif;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "akun_peran", joinColumns = @JoinColumn(name = "akun_id"))
    @Column(name = "peran")
    private Set<String> peran = new HashSet<>();

    protected Akun() {
    }

    public String getUsername() {
        return username;
    }

    public String getPassword() {
        return password;
    }

    public boolean isAktif() {
        return aktif;
    }

    public Set<String> getPeran() {
        return peran;
    }
}
```

* `@ElementCollection` memetakan kumpulan nilai sederhana ke tabel terpisah.
* `EAGER` dipakai karena role **selalu dibutuhkan** saat login, dan dibaca setelah query repository selesai. Ini salah satu kasus yang cocok untuk [eager fetching](/spring/springboot/springboot-jpa-hibernate/eager-lazy).

## 3️⃣ Repository

`dao/AkunRepository.java`:

```java
package com.timposulabs.restcrud.dao;

import com.timposulabs.restcrud.entity.Akun;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AkunRepository extends JpaRepository<Akun, Integer> {

    Optional<Akun> findByUsername(String username);
}
```

:::warning
Jika project Anda memakai [Spring Data REST](/spring/springboot/springboot-rest-crud/spring-data-rest), repository ini akan **diekspos sebagai API**, termasuk hash password. Beri `@RepositoryRestResource(exported = false)`. Pada project dengan controller biasa seperti di seri ini, hal tersebut tidak terjadi.
:::

## 4️⃣ `UserDetailsService`

`security/AkunUserDetailsService.java`:

```java
package com.timposulabs.restcrud.security;

import com.timposulabs.restcrud.dao.AkunRepository;
import com.timposulabs.restcrud.entity.Akun;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class AkunUserDetailsService implements UserDetailsService {

    private final AkunRepository repository;

    public AkunUserDetailsService(AkunRepository repository) {
        this.repository = repository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Akun akun = repository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("Akun tidak ditemukan"));

        return User.withUsername(akun.getUsername())
                .password(akun.getPassword())
                .disabled(!akun.isAktif())
                .authorities(akun.getPeran().toArray(String[]::new))
                .build();
    }
}
```

Kita memakai `authorities(...)` karena nilai di database **sudah berawalan `ROLE_`**. Method `roles(...)` menambahkan awalan itu sendiri.

## 5️⃣ Hapus Bean JDBC

Di `KeamananConfig`, **hapus** method `userDetailsManager` beserta import `DataSource`, `JdbcUserDetailsManager`, dan `UserDetailsManager`. Bagian lain tidak berubah.

Spring Boot mendeteksi bean `UserDetailsService` kita, sehingga user bawaan dengan password acak tidak dibuat.

## 6️⃣ Uji Coba

| Percobaan | Hasil |
| --- | --- |
| Hak akses `aco`, `ade`, `ucup` | Sama seperti [tabel role](/spring/springboot/springboot-rest-security/akses-berdasarkan-role) |
| Password salah atau username tidak ada | `401` |
| `aktif` milik `aco` diubah menjadi `FALSE` | `401` |
| `ROLE_STAF` milik `ucup` dihapus | `GET` menjadi `403` |
| [Test keamanan](/spring/springboot/springboot-rest-security/csrf-aturan-bawaan-dan-test) | 4 test lulus |

## ⚖️ Pilih yang Mana?

| | `JdbcUserDetailsManager` | `UserDetailsService` + JPA |
| --- | --- | --- |
| Kode tambahan | Sedikit | Entity, repository, dan service |
| Bentuk tabel | Skema bawaan atau query kustom | Bebas, mengikuti entity |
| Cocok untuk | Kebutuhan standar | Project JPA, atau akun dengan data tambahan |

:::note
Materi ini hanya membahas **login**. Pendaftaran akun membutuhkan hal lain, misalnya meng-*hash* password dengan `PasswordEncoder`, validasi, dan memastikan pendaftar tidak bisa memilih role sendiri.
:::
