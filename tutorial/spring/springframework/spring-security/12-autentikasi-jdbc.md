---
sidebar_position: 12
title: 'Autentikasi dengan Database (JDBC)'
---

Sejauh ini pengguna ditulis langsung di kode Java. Itu memudahkan belajar, tetapi tidak realistis. Sekarang pengguna dan role kita simpan di **database**.

## 🧱 Skema Bawaan Spring Security

Secara bawaan, Spring Security membaca data pengguna dari tabel dengan **skema yang sudah ditentukan**. Keuntungannya: seluruh kode JDBC untuk membaca data sudah disediakan. Anda cukup membuat tabel dan konfigurasi.

Skema bisa dikustomisasi untuk tabel milik sendiri, tetapi Anda yang wajib menulis kode untuk membacanya.

| Tabel | Kolom |
| --- | --- |
| `users` | `username`, `password`, `enabled` |
| `authorities` | `username`, `authority` |

`authorities` sama artinya dengan **role**. Satu pengguna bisa punya banyak baris.

## 1️⃣ Membuat Database dan Tabel

Jalankan sebagai administrator MySQL. User `latihan` dibuat pada [seri Hibernate CRUD](/spring/springframework/hibernate-crud/persiapan). Jika belum ada, buat dulu dengan password pilihan Anda.

```sql title="skema-keamanan.sql"
CREATE DATABASE keamanan_demo CHARACTER SET utf8mb4;
GRANT ALL PRIVILEGES ON keamanan_demo.* TO 'latihan'@'localhost';

USE keamanan_demo;

CREATE TABLE users (
    username VARCHAR(50) NOT NULL,
    password VARCHAR(68) NOT NULL,
    enabled TINYINT NOT NULL,
    PRIMARY KEY (username)
);

INSERT INTO users (username, password, enabled) VALUES
('john', '{noop}test123', 1),
('mary', '{noop}test123', 1),
('susan', '{noop}test123', 1);

CREATE TABLE authorities (
    username VARCHAR(50) NOT NULL,
    authority VARCHAR(50) NOT NULL,
    UNIQUE KEY authorities_idx_1 (username, authority),
    CONSTRAINT authorities_ibfk_1 FOREIGN KEY (username) REFERENCES users (username)
);

INSERT INTO authorities (username, authority) VALUES
('john', 'ROLE_KARYAWAN'),
('mary', 'ROLE_KARYAWAN'),
('mary', 'ROLE_MANAJER'),
('susan', 'ROLE_KARYAWAN'),
('susan', 'ROLE_ADMIN');
```

Hal yang perlu diperhatikan:

* Password memakai awalan **`{noop}`**, sama seperti pada kode. Spring tetap menuntut format `{id}password`.
* `enabled = 1` berarti akun aktif.
* Pada tabel `authorities`, role ditulis dengan awalan **`ROLE_`**, yaitu `ROLE_KARYAWAN`. Spring menambahkan awalan itu otomatis hanya saat Anda memakai `roles("KARYAWAN")` di kode. Pada database, tulis awalannya sendiri.
* `UNIQUE` dan `FOREIGN KEY` menjaga agar tidak ada role ganda dan tidak ada role untuk pengguna yang tidak ada.

## 2️⃣ Dependency

```xml title="pom.xml"
<dependency>
    <groupId>com.zaxxer</groupId>
    <artifactId>HikariCP</artifactId>
    <version>7.1.0</version>
</dependency>
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-j</artifactId>
    <version>26.10.0</version>
    <scope>runtime</scope>
</dependency>
```

Driver MySQL dan **connection pool**. Kursus lama memakai c3p0, kita memakai HikariCP seperti pada proyek Spring MVC dan Hibernate.

## 3️⃣ File Properties

```properties title="src/main/resources/persistence-mysql.properties"
#
# Koneksi database. Password dibaca dari environment variable DB_PASSWORD
#
jdbc.url=jdbc:mysql://localhost:3306/keamanan_demo
jdbc.user=latihan

#
# Connection pool
#
pool.maximumPoolSize=5
```

Folder `src/main/resources` adalah folder standar Maven, dan isinya otomatis masuk ke classpath. Password **tidak** ditulis di file ini. Setel `DB_PASSWORD` di terminal seperti pada seri sebelumnya.

## 4️⃣ DataSource

```java title="config/DatabaseConfig.java"
package com.timposulabs.keamanan.config;

import com.zaxxer.hikari.HikariDataSource;
import java.util.logging.Logger;
import javax.sql.DataSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;
import org.springframework.core.env.Environment;

@Configuration
@PropertySource("classpath:persistence-mysql.properties")
public class DatabaseConfig {

    private final Logger logger = Logger.getLogger(getClass().getName());

    @Bean(destroyMethod = "close")
    public DataSource securityDataSource(Environment env) {
        // catat URL dan user untuk memastikan file properties benar-benar terbaca
        logger.info("jdbc.url = " + env.getProperty("jdbc.url"));
        logger.info("jdbc.user = " + env.getProperty("jdbc.user"));

        HikariDataSource dataSource = new HikariDataSource();
        dataSource.setJdbcUrl(env.getRequiredProperty("jdbc.url"));
        dataSource.setUsername(env.getRequiredProperty("jdbc.user"));
        dataSource.setPassword(env.getRequiredProperty("DB_PASSWORD"));
        dataSource.setMaximumPoolSize(env.getRequiredProperty("pool.maximumPoolSize", Integer.class));
        return dataSource;
    }
}
```

| Bagian | Arti |
| --- | --- |
| `@PropertySource` | Membaca file properties dari classpath |
| `Environment` | Pembantu Spring untuk membaca properti, juga environment variable |
| `getRequiredProperty` | Membaca nilai dan **gagal dengan jelas** jika tidak ada |
| `logger.info` | Mencatat URL dan user. Anda bisa kehilangan banyak waktu jika file yang terbaca ternyata keliru |

Pada percobaan, log memuat `INFO: jdbc.url = jdbc:mysql://localhost:3306/keamanan_demo` dan `INFO: jdbc.user = latihan`.

Daftarkan `DatabaseConfig` sebagai konfigurasi root:

```java title="config/WebAppInitializer.java"
@Override
protected Class<?>[] getRootConfigClasses() {
    return new Class<?>[] {KeamananConfig.class, DatabaseConfig.class};
}
```

## 5️⃣ Menghubungkan Spring Security ke JDBC

Buang pengguna yang ditulis di kode. Ganti dengan satu bean:

```java title="config/KeamananConfig.java"
@Bean
public UserDetailsService userDetailsService(DataSource securityDataSource) {
    return new JdbcUserDetailsManager(securityDataSource);
}
```

Tambahkan import `javax.sql.DataSource` dan `org.springframework.security.provisioning.JdbcUserDetailsManager`. Pastikan `DataSource` yang diimpor adalah `javax.sql`.

`JdbcUserDetailsManager` membaca tabel `users` dan `authorities` dengan skema bawaan tadi. Aturan `SecurityFilterChain` tidak berubah sama sekali.

## ▶️ Uji

```bash
export DB_PASSWORD='GANTI_PASSWORD'
mvn jetty:run
```

| Pengguna | `/` | `/pemimpin` | `/sistem` |
| --- | --- | --- | --- |
| `john` | 200 | 403 | 403 |
| `mary` | 200 | 200 | 403 |
| `susan` | 200 | 403 | 200 |
| `john` dengan password salah | Dialihkan ke `/tampilkan-login?error` | | |

Hasilnya sama dengan versi di memori, tetapi sekarang pengguna berasal dari database.

:::warning Tanpa DB_PASSWORD
Pada percobaan, tanpa `DB_PASSWORD` aplikasi **gagal dimulai** dan setiap halaman menjawab **HTTP 503**. Pesannya tidak tampak jelas karena Jetty mencatatnya lewat SLF4J yang belum memiliki implementasi. Lihat bab troubleshooting untuk cara melihat galatnya.
:::

Password masih berupa teks polos di database. Itu tidak aman, dan kita perbaiki pada bab berikutnya.
