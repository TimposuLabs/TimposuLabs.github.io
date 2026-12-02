---
sidebar_position: 13
title: 'Enkripsi Password dengan Bcrypt'
---

## 😱 Masalah

Password kita masih tersimpan sebagai **teks polos**. Jika database bocor, semua password pengguna ikut terbaca. Itu cukup untuk belajar, tetapi tidak boleh untuk aplikasi sungguhan.

Praktik yang benar: simpan password dalam bentuk **terenkripsi**, sehingga penyerang yang membaca database tidak bisa mengetahui password aslinya.

## 🔐 Bcrypt

Tim Spring Security merekomendasikan algoritma **bcrypt**:

* Melakukan *hash* **satu arah**: dari hash tidak bisa dikembalikan menjadi password.
* Menambahkan **salt** acak, sehingga password yang sama menghasilkan hash yang berbeda.
* Dirancang lambat agar menyulitkan serangan *brute force*.

Pada percobaan, password `test123` yang di-hash dua kali menghasilkan dua nilai yang **berbeda**:

```text
{bcrypt}$2a$10$.x.dhJ1KFOGGjWtWuJjV3..f.mKLguiFu66sf3eGu1lJQtwCWP77m
{bcrypt}$2a$10$SH8BBPnXtbbCIdBW3n9HIOqxCP01rHsGsm3NtQihuoPy/py6Cr9k6
```

Saat login, Spring meng-hash password yang diketik dengan salt yang tersimpan di hash, lalu membandingkannya. Anda tidak perlu menulis kodenya.

## 🛠️ Langkah

1. Buat hash bcrypt untuk setiap password.
2. Sesuaikan skema: kolom password minimal **68 karakter**.
3. Arahkan konfigurasi ke skema baru.

Tidak ada perubahan kode Java. Ini murni latihan konfigurasi dan data.

## 📏 Mengapa 68 Karakter?

Format password pada Spring Security adalah `{id}hash`:

| Bagian | Panjang |
| --- | --- |
| `{bcrypt}` | 8 karakter |
| Hash bcrypt | **selalu 60** karakter, berapa pun panjang password aslinya |
| Total | **68** |

Itu sebabnya kolom `password` pada skema sebelumnya sudah `VARCHAR(68)`.

## 1️⃣ Membuat Hash dengan Kode Java

Kursus memakai situs web untuk membuat hash. Kita pakai kode Java dengan `PasswordEncoder` milik Spring, sehingga hasilnya sama dengan yang dipakai aplikasi:

```java title="BuatHash.java"
import org.springframework.security.crypto.factory.PasswordEncoderFactories;
import org.springframework.security.crypto.password.PasswordEncoder;

public class BuatHash {

    public static void main(String[] args) {
        PasswordEncoder encoder = PasswordEncoderFactories.createDelegatingPasswordEncoder();
        for (String password : args) {
            String hash = encoder.encode(password);
            System.out.println(password + " -> " + hash + " (panjang " + hash.length() + ")");
        }
    }
}
```

`createDelegatingPasswordEncoder()` menghasilkan hash **berawalan `{bcrypt}`** secara otomatis. Jalankan dengan classpath proyek:

```bash
mvn dependency:build-classpath -Dmdep.outputFile=cp.txt
java -cp "$(cat cp.txt)" BuatHash.java test123 test123 test123
```

(Di PowerShell, pemisah classpath adalah `;` dan perintah `cat` diganti `Get-Content`.) Pada percobaan, setiap hasilnya berpanjang **68**.

## 2️⃣ Skema Baru

Buat skema baru agar yang lama tetap ada. Ganti `HASH_JOHN`, `HASH_MARY`, dan `HASH_SUSAN` dengan hasil langkah sebelumnya, lengkap dengan awalan `{bcrypt}`:

```sql title="skema-keamanan-bcrypt.sql"
CREATE DATABASE keamanan_demo_bcrypt CHARACTER SET utf8mb4;
GRANT ALL PRIVILEGES ON keamanan_demo_bcrypt.* TO 'latihan'@'localhost';

USE keamanan_demo_bcrypt;

CREATE TABLE users (
    username VARCHAR(50) NOT NULL,
    password VARCHAR(68) NOT NULL,
    enabled TINYINT NOT NULL,
    PRIMARY KEY (username)
);

INSERT INTO users (username, password, enabled) VALUES
('john', 'HASH_JOHN', 1),
('mary', 'HASH_MARY', 1),
('susan', 'HASH_SUSAN', 1);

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

Tabel `authorities` identik dengan sebelumnya. Hanya `password` yang berbeda.

## 3️⃣ Mengarahkan Konfigurasi

```properties title="src/main/resources/persistence-mysql.properties"
jdbc.url=jdbc:mysql://localhost:3306/keamanan_demo_bcrypt
```

Selesai. Tidak ada kode yang berubah, karena `JdbcUserDetailsManager` memakai `PasswordEncoder` bawaan yang mengenali awalan `{noop}` maupun `{bcrypt}`.

## ▶️ Uji

| Percobaan | Hasil |
| --- | --- |
| Login `john`, `mary`, `susan` dengan `test123` | 302 ke `/` (berhasil) |
| Login `john` dengan password salah | 302 ke `/tampilkan-login?error` |

### Membuktikan Aplikasi Benar-benar Memakai Database

Ubah password `john` langsung di database menjadi hash dari `crazy123`:

```sql
UPDATE users SET password = '{bcrypt}...hash crazy123...' WHERE username = 'john';
```

| Percobaan | Hasil |
| --- | --- |
| Login `john` dengan `test123` (lama) | `/tampilkan-login?error` |
| Login `john` dengan `crazy123` (baru) | Berhasil |

Ini membuktikan password dibaca dari database, dan dibandingkan sebagai hash.

### Lupa Awalan

Jika password di database **tidak berawalan** `{id}`, misalnya hanya `test123`, login menghasilkan **HTTP 500**:

```text
java.lang.IllegalArgumentException: Given that there is no default password encoder configured,
each password must have a password encoding prefix.
```

Pada percobaan, ini terjadi saat password `mary` diganti menjadi `test123` tanpa awalan. Pastikan setiap baris `users.password` berformat `{bcrypt}...` atau `{noop}...`.

:::warning `{noop}` hanya untuk belajar
`{noop}` menyimpan password apa adanya. Untuk aplikasi sungguhan, selalu gunakan `{bcrypt}` atau algoritma modern lain yang didukung Spring Security.
:::

## 🔗 Referensi

* [Panduan penyimpanan password Spring Security](https://docs.spring.io/spring-security/reference/features/authentication/password-storage.html)
