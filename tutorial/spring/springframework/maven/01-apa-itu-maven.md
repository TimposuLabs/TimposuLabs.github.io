---
sidebar_position: 1
title: 'Apa itu Maven'
---

## 😓 Tanpa Maven

Proyek Java Anda membutuhkan JAR tambahan: Spring, Hibernate, logging, pustaka JSON, dan seterusnya. Cara manualnya:

1. Buka situs setiap proyek.
2. Unduh JAR-nya satu per satu.
3. Tambahkan semuanya ke *build path* atau *classpath*.

Setiap anggota tim mengulang pekerjaan yang sama, dan mudah ada JAR yang terlewat atau versinya berbeda.

## 🛍️ Dengan Maven

Anda cukup menulis **daftar belanja**: proyek apa saja yang Anda pakai. Maven lalu:

1. **Mengunduh** JAR-nya dari internet, dari *Maven Central repository*.
2. **Menyediakannya** saat kompilasi dan saat program berjalan.

```
  pom.xml  ──────►  Maven  ──────►  Maven Central (internet)
 (daftar belanja)     │                     │
                      │◄────── JAR Spring, Hibernate, ... ┘
                      ▼
               proyek Anda siap dikompilasi dan dijalankan
```

Anda bisa minum kopi sementara Maven bekerja. Daftar belanja itu adalah file **`pom.xml`**.

## 📁 Struktur Direktori Standar

Tanpa kesepakatan, setiap tim menciptakan struktur foldernya sendiri, dan pendatang baru harus menebak-nebak. Maven menyediakan **struktur standar**:

```
proyek-saya
├── pom.xml
└── src
    ├── main
    │   ├── java        ← kode Java
    │   ├── resources   ← file properties dan konfigurasi
    │   └── webapp      ← JSP, konfigurasi web, gambar, CSS
    └── test
        ├── java        ← kode unit test
        └── resources   ← konfigurasi untuk unit test
```

Hasil build disimpan di folder **`target`**: kelas hasil kompilasi dan artefak lain yang dibuat Maven.

| Folder | Isi |
| --- | --- |
| `pom.xml` | File konfigurasi Maven, ada di akar project |
| `src/main/java` | Kode sumber Java, beserta struktur paketnya |
| `src/main/resources` | File properties dan konfigurasi yang dipakai aplikasi |
| `src/main/webapp` | Aset web: JSP, konfigurasi web, gambar, CSS |
| `src/test/...` | Kode dan konfigurasi untuk unit test |
| `target` | Tujuan hasil kompilasi dan artefak. Dibuat Maven, tidak perlu Anda ubah |

Itulah struktur yang Anda ikuti pada [proyek Spring MVC dan Hibernate](/spring/springframework/proyek-spring-hibernate/persiapan-project): `src/main/java`, `src/main/webapp`, dan seterusnya.

## ✅ Manfaat

| Manfaat | Penjelasan |
| --- | --- |
| **Mudah dipahami pendatang baru** | Kode, konfigurasi, test, dan file web selalu berada di tempat yang sama |
| **Portabel antar-IDE** | Eclipse, IntelliJ, dan NetBeans bisa membaca project Maven. Project yang dibuat di satu IDE bisa dibuka di IDE lain |
| **Manajemen dependency** | Maven mencari JAR untuk Anda. Tidak ada lagi JAR yang hilang |
| **Build dan run** | Tidak perlu mengatur build path atau classpath |

Keuntungan ketiga membuat tim tidak perlu berdebat soal IDE mana yang terbaik. Pakailah IDE yang cocok untuk Anda.

## ⌨️ Perintah yang Sering Dipakai

| Perintah | Fungsi |
| --- | --- |
| `mvn compile` | Mengompilasi kode |
| `mvn test` | Menjalankan unit test |
| `mvn package` | Membuat JAR atau WAR di folder `target` |
| `mvn clean` | Menghapus folder `target` |
| `mvn dependency:tree` | Menampilkan pohon dependency |

Perintah bisa digabung, misalnya `mvn clean package`.
