---
sidebar_position: 6
title: 'JDBC Authentication'
---

User yang ditulis di kode sulit dikelola. Sekarang data user dipindahkan ke **database**.

Spring Security bisa membacanya **tanpa kita menulis query**, asalkan memakai **skema bawaan**: tabel `users` dan `authorities` dengan nama kolom yang sesuai.

## 1️⃣ Buat Tabel

Jalankan sebagai `root`:

```sql
USE toko;

CREATE TABLE users (
    username VARCHAR(50)  NOT NULL,
    password VARCHAR(100) NOT NULL,
    enabled  BOOLEAN      NOT NULL,
    PRIMARY KEY (username)
);

CREATE TABLE authorities (
    username  VARCHAR(50) NOT NULL,
    authority VARCHAR(50) NOT NULL,
    UNIQUE KEY uk_authorities (username, authority),
    CONSTRAINT fk_authorities_users FOREIGN KEY (username) REFERENCES users (username)
);

INSERT INTO users (username, password, enabled) VALUES
('aco',  '{noop}latihan123', TRUE),
('ade',  '{noop}latihan123', TRUE),
('ucup', '{noop}latihan123', TRUE);

INSERT INTO authorities (username, authority) VALUES
('aco',  'ROLE_STAF'),
('ade',  'ROLE_STAF'),
('ade',  'ROLE_MANAJER'),
('ucup', 'ROLE_STAF'),
('ucup', 'ROLE_MANAJER'),
('ucup', 'ROLE_ADMIN');
```

* **Authority** menyimpan hak akses. Role disimpan sebagai authority berawalan `ROLE_`.
* `hasRole("STAF")` mencocokkan authority `ROLE_STAF`.

## 2️⃣ Dependency dan Koneksi

Tidak ada yang perlu ditambahkan. Driver MySQL dan konfigurasi `DataSource` sudah ada sejak seri REST CRUD.

## 3️⃣ Ubah Konfigurasi

Di `KeamananConfig`, **ganti** bean `InMemoryUserDetailsManager` dengan:

```java
@Bean
UserDetailsManager userDetailsManager(DataSource dataSource) {
    return new JdbcUserDetailsManager(dataSource);
}
```

Import:

```java
import javax.sql.DataSource;
import org.springframework.security.provisioning.JdbcUserDetailsManager;
import org.springframework.security.provisioning.UserDetailsManager;
```

Hapus import `User`, `UserDetails`, dan `InMemoryUserDetailsManager`. Method `filterChain` **tidak berubah**.

## 4️⃣ Buktikan Datanya dari Database

Hasil uji hak akses sama dengan [tabel sebelumnya](/spring/springboot/springboot-rest-security/akses-berdasarkan-role). Untuk memastikan database benar-benar dipakai, coba ubah datanya **tanpa restart**:

| Perubahan | Hasil |
| --- | --- |
| Password `aco` diganti menjadi `{noop}baru12345` | Password lama `401`, password baru `200` |
| `enabled` milik `aco` diubah menjadi `FALSE` | `401` |
| `ROLE_STAF` milik `ucup` dihapus | `GET` menjadi `403` |
| `ROLE_STAF` milik `ucup` ditambahkan lagi | Kembali `200` |

Pada konfigurasi bawaan ini, perubahan langsung berlaku pada request berikutnya. Kembalikan data ke kondisi awal setelah mencoba.

## ⚠️ Lupa Awalan `{id}`

Jika kolom password diisi `latihan123` tanpa `{noop}`, login menghasilkan `401`, dan log memuat:

```
IllegalArgumentException: Given that there is no default password encoder configured, each password must have a password encoding prefix.
```
