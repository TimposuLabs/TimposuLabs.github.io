---
sidebar_position: 8
title: 'Repository Tambahan dan Privat'
---

## 🤔 Mengapa Ada Repository Lain?

Maven Central bukan satu-satunya. Ada ratusan repository lain, dan situs seperti mvnrepository.com mengindeks sebagian di antaranya. Alasannya:

* Tim pengembang ingin menguji rilis **alpha** atau **beta** dengan sekelompok kecil pengguna.
* Mereka ingin kendali lebih atas penyebaran JAR.
* Alasan lisensi, keamanan, atau privasi.

Jalan yang umum adalah semua dependency ada di Maven Central. Tetapi kadang Anda membutuhkan proyek yang **hanya** ada di repository lain.

## 🧪 Contoh: Atlassian Mail

Dependency `com.atlassian.mail:atlassian-mail` sengaja dipilih karena berada di repository Atlassian, bukan di Maven Central.

### Langkah 1: Tambahkan Dependency

```xml title="pom.xml"
<dependencies>
    <!-- dukungan komponen Atlassian Mail -->
    <dependency>
        <groupId>com.atlassian.mail</groupId>
        <artifactId>atlassian-mail</artifactId>
        <version>9.0.3</version>
    </dependency>
</dependencies>
```

Koordinatnya bisa Anda salin dari situs pengindeks, yang juga menyebut bahwa artefak itu berada di repository Atlassian.

```bash
mvn dependency:resolve
```

```text title="Output"
[INFO] BUILD FAILURE
[ERROR] Failed to execute goal on project maven-pertama: Could not resolve dependencies for project com.timposulabs:maven-pertama:jar:1.0-SNAPSHOT
[ERROR] dependency: com.atlassian.mail:atlassian-mail:jar:9.0.3 (compile)
[ERROR] 	Could not find artifact com.atlassian.mail:atlassian-mail:jar:9.0.3 in central (https://repo.maven.apache.org/maven2)
```

Pesan ini jelas: Maven mencari di `central`, dan tidak menemukannya. Di Eclipse, gejalanya berupa *Missing artifact* pada `pom.xml`, dan menjalankan *Update Project* tidak membantu.

### Langkah 2: Beritahu Maven Alamat Repository-nya

Tambahkan `<repositories>` pada `pom.xml`:

```xml title="pom.xml"
<repositories>
    <repository>
        <id>atlassian-public</id>
        <url>https://packages.atlassian.com/maven-external/</url>
    </repository>
</repositories>
```

| Elemen | Arti |
| --- | --- |
| `id` | Nama bebas, unik, untuk repository ini |
| `url` | Alamat repository |

Ulangi:

```bash
mvn dependency:resolve
```

```text title="Output"
[INFO] Downloading from atlassian-public: https://packages.atlassian.com/maven-external/com/atlassian/mail/atlassian-mail/9.0.3/atlassian-mail-9.0.3.pom
[INFO] Downloaded from atlassian-public: https://packages.atlassian.com/maven-external/com/atlassian/mail/atlassian-mail/9.0.3/atlassian-mail-9.0.3.pom (9.9 kB at 4.0 kB/s)
...
```

Kini Maven mengunduh dari `atlassian-public`. Lihat pohonnya:

```bash
mvn dependency:tree
```

```text title="Output"
[INFO] com.timposulabs:maven-pertama:jar:1.0-SNAPSHOT
[INFO] +- com.atlassian.mail:atlassian-mail:jar:9.0.3:compile
[INFO] |  +- org.apache.commons:commons-lang3:jar:3.20.0:compile
[INFO] |  +- jakarta.annotation:jakarta.annotation-api:jar:3.0.0:compile
[INFO] |  +- jakarta.mail:jakarta.mail-api:jar:2.1.5:compile
...
```

`atlassian-mail` datang bersama dependency transitifnya. Catatan `_remote.repositories` di folder repository lokal mencatat asal file:

```text title="_remote.repositories"
atlassian-mail-9.0.3.jar>atlassian-public=
atlassian-mail-9.0.3.pom>atlassian-public=
```

:::warning Tambah repository seperlunya
Setiap repository tambahan berarti Maven mempercayai isi dan penyedianya. Tambahkan hanya dari sumber yang Anda kenal, dan hanya jika dependency itu memang tidak ada di Maven Central.
:::

## 🔒 Repository Privat

**Kasus**: perusahaan Anda membuat modul rahasia yang ingin dibagikan antar-tim, tetapi **tidak** untuk publik.

1. Pasang **server repository** sendiri di dalam perusahaan.
2. Amankan dengan kredensial: ID pengguna dan password.
3. Tim pembuat **mempublikasikan** modulnya ke server itu.
4. Tim lain **memakainya** dengan kredensial mereka.

Isinya tidak dibagikan ke dunia luar. Hanya pengguna berwenang yang bisa mengaksesnya.

### Produk Server Repository

Beberapa produk yang disebut pada kursus:

| Produk | Pembuat | Keterangan |
| --- | --- | --- |
| **Nexus** | Sonatype | Paling populer. Sonatype punya sejarah panjang dengan Maven |
| **Artifactory** | JFrog | |
| **Archiva** | Apache | Periksa dulu apakah proyeknya masih dipelihara sebelum memakainya |

Umumnya tersedia versi gratis untuk mulai, dan versi berbayar dengan dukungan dan pelatihan. Dokumentasinya membahas cara memasang server, mengatur keamanan, dan peran pengguna.

Jika tidak ingin mengelola server sendiri, ada layanan repository yang **dihosting di cloud**. Cari dengan kata kunci seperti "Maven repository cloud hosted".

### Kredensial Jangan di pom.xml

Praktik umum: simpan user dan password repository privat di file **`settings.xml`** milik Anda sendiri (`~/.m2/settings.xml`), bukan di `pom.xml` yang masuk ke Git. Cara pastinya mengikuti dokumentasi produk repository yang dipakai, sehingga tidak dibahas di sini.
