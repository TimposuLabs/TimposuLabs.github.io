---
sidebar_position: 5
title: 'Persiapan Lingkungan'
---

## 🧰 Yang Dibutuhkan

| Alat | Fungsi |
| --- | --- |
| **JDK** | Meng-compile dan menjalankan program Java |
| **Maven** | Mengunduh library dan membangun project |
| **IDE** | Menulis kode |

Belum perlu **Tomcat**. Server baru dibutuhkan saat membuat aplikasi web.

## ☕ JDK

Spring Framework 7 membutuhkan **JDK 17 atau lebih baru**. Pilih versi **LTS**, misalnya 17, 21, atau 25. Contoh di seri ini dikompilasi dengan target **Java 21**, jadi gunakan **JDK 21 atau lebih baru**. Jika memakai JDK 17, ganti target pada `pom.xml` menjadi `17`.

Pasang **JDK**, bukan hanya JRE, lalu periksa:

```bash
java -version
javac -version
```

## 📦 Maven

Unduh dan pasang dari [situs resmi Maven](https://maven.apache.org/download.cgi), lalu periksa:

```bash
mvn -version
```

Pastikan versi Java yang tampil pada output tersebut sesuai. Jika berbeda, periksa variabel lingkungan `JAVA_HOME`.

:::tip
Banyak IDE sudah menyertakan Maven. Jika hanya menjalankan lewat IDE, instalasi terpisah mungkin tidak diperlukan. Perintah `mvn` di terminal membutuhkan Maven yang terpasang.
:::

## 💻 IDE

Pilih yang nyaman, misalnya **IntelliJ IDEA**, **Eclipse**, **VS Code** dengan ekstensi Java, atau **NetBeans**. Seri ini tidak bergantung pada IDE tertentu.

## ❓ Mengapa Tidak Mengunduh JAR Manual?

Tutorial lama sering meminta Anda mengunduh paket JAR, menyalinnya ke folder `lib`, lalu menambahkannya ke *classpath*. Cara itu merepotkan:

* Anda harus mencari sendiri library lain yang dibutuhkan.
* Versinya mudah tidak cocok.
* Anggota tim lain harus mengulang langkah yang sama.

Dengan Maven, Anda **menulis dependency yang dibutuhkan**, dan Maven mengurus sisanya. Ia akan mengunduh library dari repository, sehingga build pertama membutuhkan **koneksi internet**.
