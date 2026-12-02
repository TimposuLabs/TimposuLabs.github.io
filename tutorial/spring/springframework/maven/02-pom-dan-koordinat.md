---
sidebar_position: 2
title: 'POM dan Koordinat Proyek'
---

## 📄 POM

**POM** (*Project Object Model*) adalah file konfigurasi project, yaitu `pom.xml` di akar project. Ini daftar belanja yang dibaca Maven.

Isinya terdiri dari tiga bagian:

| Bagian | Isi |
| --- | --- |
| **Metadata proyek** | Nama, versi, dan jenis keluaran: `jar`, `war`, dan lainnya |
| **Dependencies** | Daftar proyek lain yang dibutuhkan |
| **Plugins** | Tugas tambahan, misalnya membuat laporan test |

Contoh POM sederhana:

```xml title="pom.xml"
<project xmlns="http://maven.apache.org/POM/4.0.0"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <!-- metadata proyek -->
    <groupId>com.timposulabs</groupId>
    <artifactId>proyek-saya</artifactId>
    <version>1.0-SNAPSHOT</version>
    <packaging>jar</packaging>

    <!-- dependency -->
    <dependencies>
        <dependency>
            <groupId>org.junit.jupiter</groupId>
            <artifactId>junit-jupiter-api</artifactId>
            <version>5.11.0</version>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <!-- plugin -->
    <build>
        <plugins>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-compiler-plugin</artifactId>
                <version>3.16.0</version>
            </plugin>
        </plugins>
    </build>
</project>
```

`modelVersion` selalu `4.0.0`.

## 📍 Koordinat Proyek

**Koordinat** mengidentifikasi sebuah proyek secara unik, seperti koordinat GPS rumah Anda. Untuk berkunjung, orang butuh kota, jalan, dan nomor rumah. Maven memakai tiga unsur:

| Unsur | Analogi | Isi |
| --- | --- | --- |
| `groupId` | Kota | Nama perusahaan, kelompok, atau organisasi |
| `artifactId` | Jalan | Nama proyek |
| `version` | Nomor rumah | Versi rilis |

* `groupId` biasanya memakai **nama domain terbalik**, seperti penamaan paket Java: `com.timposulabs`.
* `version` seperti `1.0`, `2.0`, atau `7.1.0`. Untuk proyek yang masih dikembangkan, tambahkan **`-SNAPSHOT`**: `1.0-SNAPSHOT`.

Tiga unsur itu sering disingkat **GAV** (*group, artifact, version*). Jika ada yang bertanya "apa GAV-nya?", mereka menanyakan koordinat ini.

### Contoh Koordinat Nyata

| Proyek | groupId | artifactId | version |
| --- | --- | --- | --- |
| Spring Framework | `org.springframework` | `spring-context` | `7.1.0` |
| Hibernate ORM | `org.hibernate.orm` | `hibernate-core` | `7.4.17.Final` |

## 🛍️ Menambahkan Dependency

Untuk memakai Spring dan Hibernate, tambahkan koordinatnya di bagian `dependencies`:

```xml title="pom.xml"
<dependencies>
    <dependency>
        <groupId>org.springframework</groupId>
        <artifactId>spring-context</artifactId>
        <version>7.1.0</version>
    </dependency>
    <dependency>
        <groupId>org.hibernate.orm</groupId>
        <artifactId>hibernate-core</artifactId>
        <version>7.4.17.Final</version>
    </dependency>
</dependencies>
```

Itulah daftar belanja Anda. Maven mengunduh JAR yang bersangkutan, dan JAR yang dibutuhkan oleh JAR itu (*dependency transitif*), lalu menyediakannya untuk aplikasi.

`groupId` dan `artifactId` wajib. **Versi sebaiknya selalu dicantumkan** agar *build* dapat diulang: Anda tahu proyek ini diuji dengan versi tertentu. Hal ini sangat penting dalam praktik DevOps. (Versi boleh ditiadakan hanya jika sudah ditentukan di tempat lain, misalnya `dependencyManagement`.)

## 🎯 Scope

Elemen `<scope>` menentukan kapan dependency dipakai:

| Scope | Dipakai saat | Contoh |
| --- | --- | --- |
| `compile` (bawaan) | Kompilasi, test, dan runtime | Spring, Hibernate |
| `test` | Hanya saat test | JUnit |
| `provided` | Kompilasi, tetapi **disediakan server** saat berjalan | Servlet API |
| `runtime` | Hanya saat berjalan, bukan saat kompilasi | Driver JDBC |

Anda sudah memakai `provided` untuk `jakarta.servlet-api` dan `runtime` untuk `mysql-connector-j` pada seri sebelumnya.

## 🧰 dependencyManagement

Template `pom.xml` terbaru sering memuat `dependencyManagement` yang berisi **BOM** (*Bill of Materials*), yaitu daftar versi yang sudah serasi. Contohnya JUnit:

```xml
<dependencyManagement>
    <dependencies>
        <dependency>
            <groupId>org.junit</groupId>
            <artifactId>junit-bom</artifactId>
            <version>5.11.0</version>
            <type>pom</type>
            <scope>import</scope>
        </dependency>
    </dependencies>
</dependencyManagement>
```

Dengan BOM ini, dependency JUnit di bawahnya boleh tanpa `<version>`. Versinya sudah ditentukan di satu tempat.
