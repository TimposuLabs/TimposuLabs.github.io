---
sidebar_position: 16
title: 'Base64 dan Hashing'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membedakan encoding, hashing, dan enkripsi, serta memakai `Base64` dan `MessageDigest`.
:::

## 🧭 Tiga Hal yang Berbeda

| Teknik | Tujuan | Dapat dikembalikan? |
| --- | --- | --- |
| **Encoding** | Mengubah bentuk data agar mudah dikirim atau disimpan | Ya, oleh siapa saja |
| **Hashing** | Membuat sidik data berukuran tetap | Tidak dirancang untuk dikembalikan |
| **Enkripsi** | Merahasiakan data | Ya, dengan kunci |

Materi ini membahas encoding dan hashing.

## 🔤 Base64

**Base64** mengubah byte menjadi teks. Class-nya adalah `java.util.Base64`.

```java
import java.nio.charset.StandardCharsets;
import java.util.Base64;

public class Main {
    public static void main(String[] args) {
        String asli = "Belajar Java";

        String hasil = Base64.getEncoder()
                .encodeToString(asli.getBytes(StandardCharsets.UTF_8));
        System.out.println(hasil);

        byte[] kembali = Base64.getDecoder().decode(hasil);
        System.out.println(new String(kembali, StandardCharsets.UTF_8));
    }
}
```

📌 Output:

```text
QmVsYWphciBKYXZh
Belajar Java
```

:::danger
Base64 **bukan** pengaman. Siapa pun dapat mengembalikannya ke data asli. Jangan memakainya untuk menyembunyikan password atau rahasia.
:::

Untuk teks di URL, tersedia `getUrlEncoder()` yang mengganti `+` dan `/` dengan `-` dan `_`.

```java
import java.util.Base64;

public class Main {
    public static void main(String[] args) {
        byte[] data = {(byte) 251, (byte) 255, (byte) 254};

        System.out.println(Base64.getEncoder().encodeToString(data));
        System.out.println(Base64.getUrlEncoder().encodeToString(data));
    }
}
```

📌 Output:

```text
+//+
-__-
```

## #️⃣ Hashing dengan `MessageDigest`

Fungsi hash menghasilkan **digest** berukuran tetap. Input yang sama selalu menghasilkan digest yang sama. `HexFormat` (Java 17) menampilkannya dalam bentuk heksadesimal.

```java
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.HexFormat;

public class Main {
    public static void main(String[] args) throws NoSuchAlgorithmException {
        System.out.println(sha256("Belajar Java"));
        System.out.println(sha256("Belajar java"));
        System.out.println(sha256("Belajar Java").length());
    }

    static String sha256(String teks) throws NoSuchAlgorithmException {
        MessageDigest digest = MessageDigest.getInstance("SHA-256");
        byte[] hasil = digest.digest(teks.getBytes(StandardCharsets.UTF_8));
        return HexFormat.of().formatHex(hasil);
    }
}
```

📌 Output:

```text
e58293dd7dd3ce4881eae9c313d3ef29bf14d2ed5c2f04c4e62a3f312b39f7bb
8d9d39fa3377f0957c5492573298a18cc3e242f1f6a1133f9019c5c8b40e4e90
64
```

Perubahan satu huruf menghasilkan digest yang sangat berbeda.

## 🧾 Memeriksa Keutuhan File

Hash dapat dipakai untuk memeriksa apakah isi file berubah. Untuk memastikan file unduhan asli, nilai hash pembandingnya harus berasal dari sumber tepercaya.

```java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

public class Main {
    public static void main(String[] args) throws IOException, NoSuchAlgorithmException {
        Path file = Files.createTempFile("data", ".txt");
        Files.writeString(file, "versi satu");
        byte[] sebelum = hash(file);

        System.out.println(MessageDigest.isEqual(sebelum, hash(file)));

        Files.writeString(file, "versi dua");
        System.out.println(MessageDigest.isEqual(sebelum, hash(file)));
    }

    static byte[] hash(Path file) throws IOException, NoSuchAlgorithmException {
        return MessageDigest.getInstance("SHA-256").digest(Files.readAllBytes(file));
    }
}
```

📌 Output:

```text
true
false
```

Untuk file besar, baca bertahap dan panggil `digest.update(buffer, 0, jumlah)`.

## 🔑 Bagaimana dengan Password?

**Jangan menyimpan password dengan SHA-256 biasa.** Fungsi hash umum dirancang cepat, sehingga memudahkan penyerang mencoba banyak tebakan.

Password memerlukan algoritma khusus yang sengaja dibuat mahal, memakai **salt** acak, dan parameternya diatur mengikuti rekomendasi keamanan terkini. Contohnya Argon2, scrypt, bcrypt, atau PBKDF2. JDK menyediakan PBKDF2, sedangkan tiga lainnya memerlukan library. Pada aplikasi sungguhan, gunakan library atau framework keamanan yang terpelihara.

## ⚠️ Kesalahan Umum

* Menyebut Base64 sebagai enkripsi.
* Memanggil `getBytes()` tanpa charset.
* Memakai MD5 atau SHA-1 untuk kebutuhan keamanan baru.
* Menyimpan password sebagai teks asli, Base64, atau satu kali hash cepat.

## Latihan

1. Encode dan decode sebuah paragraf dengan Base64.
2. Buat program yang memeriksa apakah dua file memiliki digest SHA-256 sama.

## 🎯 Ringkasan

Base64 untuk **mengubah bentuk data**, `MessageDigest` untuk **membuat digest**, dan keduanya bukan cara menyimpan password.
