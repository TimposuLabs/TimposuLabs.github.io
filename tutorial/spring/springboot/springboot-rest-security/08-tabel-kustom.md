---
sidebar_position: 8
title: 'Tabel Keamanan Kustom'
---

Bagaimana jika perusahaan sudah punya tabel user sendiri dengan nama yang berbeda? Cukup beri tahu Spring Security **query** untuk membacanya.

## 1️⃣ Tabel Kustom

| Bawaan | Kustom |
| --- | --- |
| `users` (`username`, `password`, `enabled`) | `anggota` (`user_id`, `pw`, `active`) |
| `authorities` (`username`, `authority`) | `peran` (`user_id`, `role`) |

```sql
USE toko;

CREATE TABLE anggota (
    user_id VARCHAR(50) NOT NULL,
    pw      CHAR(68)    NOT NULL,
    active  TINYINT     NOT NULL,
    PRIMARY KEY (user_id)
);

CREATE TABLE peran (
    user_id VARCHAR(50) NOT NULL,
    role    VARCHAR(50) NOT NULL,
    UNIQUE KEY uk_peran (user_id, role),
    CONSTRAINT fk_peran_anggota FOREIGN KEY (user_id) REFERENCES anggota (user_id)
);

INSERT INTO anggota (user_id, pw, active) VALUES
('aco',  '{bcrypt}$2a$10$YbFNTLlBraK1jvWYirHlMOZAyd64blZkfOyty.vKzIVYy92stdmKi', 1),
('ade',  '{bcrypt}$2a$10$7pbcp7OLa5AziGUhDdepUuWXI2AtEbJKXuV02eMBCSVyJsDQz04Ta', 1),
('ucup', '{bcrypt}$2a$10$X3G0XAusdIU6ZQX3uYec2.fyEs6rE3TzjD6yO1PthgO0ElvNA3QBi', 1);

INSERT INTO peran (user_id, role) VALUES
('aco',  'ROLE_STAF'),
('ade',  'ROLE_STAF'),
('ade',  'ROLE_MANAJER'),
('ucup', 'ROLE_STAF'),
('ucup', 'ROLE_MANAJER'),
('ucup', 'ROLE_ADMIN');
```

`CHAR(68)` pas untuk format `{bcrypt}`. Algoritma lain bisa membutuhkan kolom yang lebih panjang.

Agar jelas tabel mana yang dipakai, hapus tabel lama di database latihan:

```sql
DROP TABLE authorities;
DROP TABLE users;
```

## 2️⃣ Query Kustom

```java
@Bean
UserDetailsManager userDetailsManager(DataSource dataSource) {
    JdbcUserDetailsManager manager = new JdbcUserDetailsManager(dataSource);

    manager.setUsersByUsernameQuery(
            "SELECT user_id, pw, active FROM anggota WHERE user_id = ?");
    manager.setAuthoritiesByUsernameQuery(
            "SELECT user_id, role FROM peran WHERE user_id = ?");

    return manager;
}
```

| Query | Kolom hasil, **sesuai urutan** |
| --- | --- |
| User | username, password, status aktif |
| Authority | username, authority |

Tanda `?` diisi username dari request login. Nama kolom bebas, tetapi **urutannya** harus sesuai.

:::note
Kedua method di atas hanya mengatur **pembacaan** untuk login. Fitur pengelolaan user pada `JdbcUserDetailsManager`, misalnya membuat user, memakai query lain yang masih mengarah ke skema bawaan.
:::

## 3️⃣ Uji Coba

Hasil hak akses sama seperti sebelumnya, dan password salah menghasilkan `401`.

## 🐞 Mencari Penyebab `401`

Sengaja salah ketik nama kolom: `role` ditulis `roles`.

```java
"SELECT user_id, roles FROM peran WHERE user_id = ?"
```

Aplikasi tetap bisa start. Saat login, hasilnya hanya **`401`**, sama seperti password salah. Pada log level bawaan, pesan `Unknown column` tidak muncul.

Aktifkan log Spring Security:

```properties
logging.level.org.springframework.security=DEBUG
```

Ulangi request, lalu cari `InternalAuthenticationServiceException` dan `BadSqlGrammarException` di log. Keduanya menunjukkan bahwa masalahnya ada pada **query**, bukan password.

Urutan pemeriksaan saat login gagal:

1. Apakah username dan password benar, dan user aktif?
2. Apakah password di database memiliki awalan `{id}` dan tidak terpotong?
3. Apakah query dan nama kolom benar? Periksa log `DEBUG`.

:::warning
Matikan kembali log `DEBUG` setelah selesai. Log keamanan yang rinci tidak sebaiknya aktif di produksi.
:::

## 🎉 Selanjutnya

REST API sekarang terlindungi dengan autentikasi, otorisasi per role, dan password yang di-hash. Berikutnya, kita samakan format error keamanannya di materi [Response 401 dan 403 dalam JSON](/spring/springboot/springboot-rest-security/error-401-403-json).
