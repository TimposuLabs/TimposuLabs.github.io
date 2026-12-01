---
sidebar_position: 2
title: 'Membuat Project'
---

## 1️⃣ Periksa Java

```bash
java -version
```

Versi yang tampil harus **21 atau lebih baru**. Jika perintah tidak dikenali, pasang JDK lalu atur `JAVA_HOME` dan `PATH`.

## 2️⃣ Spring Initializr

Buka [start.spring.io](https://start.spring.io/), lalu isi:

| Pilihan | Nilai |
| --- | --- |
| Project | Maven |
| Language | Java |
| Spring Boot | Versi 4 yang stabil (bukan `SNAPSHOT` atau *milestone*) |
| Group | `com.timposulabs` |
| Artifact | `quickstart` |
| Package name | `com.timposulabs.quickstart` |
| Packaging | Jar |
| Java | 21 |
| Dependencies | `Spring Web` |

Klik **Generate**, lalu ekstrak file ZIP yang terunduh.

:::note
IntelliJ IDEA Ultimate bisa membuat project Spring Boot langsung dari menu *New Project*. Untuk edisi Community, baca [Tips Menjalankan Spring Boot di IntelliJ IDEA Community](/blog/tips-springboot-intellijidea-community).
:::

## 3️⃣ Buka di IDE

Buka folder hasil ekstrak sebagai project Maven, lalu tunggu sampai semua dependency selesai diunduh. Pada unduhan pertama dibutuhkan koneksi internet.

## 4️⃣ Class Utama

Initializr membuat class berikut:

```java
package com.timposulabs.quickstart;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class QuickstartApplication {

    public static void main(String[] args) {
        SpringApplication.run(QuickstartApplication.class, args);
    }
}
```

`@SpringBootApplication` adalah gabungan tiga anotasi:

| Anotasi | Fungsi |
| --- | --- |
| `@SpringBootConfiguration` | Menandai class sebagai sumber konfigurasi |
| `@EnableAutoConfiguration` | Mengaktifkan auto-configuration |
| `@ComponentScan` | Mencari komponen di package class ini beserta sub-package-nya |

:::warning
Letakkan class lain di package `com.timposulabs.quickstart` atau di bawahnya. Secara bawaan, class di luar package tersebut **tidak ditemukan** oleh *component scan*, sehingga misalnya alamat milik controller menghasilkan `404`.
:::

## 5️⃣ Jalankan

Jalankan class utama dari IDE, atau lewat terminal di root project:

```bash
# macOS / Linux
./mvnw spring-boot:run
```

```powershell
# Windows
.\mvnw.cmd spring-boot:run
```

Aplikasi siap saat log menampilkan `Tomcat started on port 8080`. Jika http://localhost:8080 dibuka, hasilnya `404`. Itu **wajar**, karena kita belum membuat halaman apa pun. Tekan `Ctrl + C` untuk menghentikan aplikasi.
