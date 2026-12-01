---
sidebar_position: 2
title: 'Menyiapkan Database dan Project'
---

## 🗄️ Database

Jalankan sebagai administrator MySQL, misalnya `root`. **Ganti `GANTI_PASSWORD`** dengan password pilihan Anda.

```sql title="setup.sql"
CREATE DATABASE pelatihan;

CREATE USER 'latihan'@'localhost' IDENTIFIED BY 'GANTI_PASSWORD';
GRANT ALL PRIVILEGES ON pelatihan.* TO 'latihan'@'localhost';

USE pelatihan;

CREATE TABLE peserta (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_depan VARCHAR(50),
    nama_belakang VARCHAR(50),
    email VARCHAR(100)
);
```

User `latihan` hanya diberi hak pada database `pelatihan`, tidak seluruh server. Untuk aplikasi sungguhan, batasi hak lebih jauh sesuai kebutuhan.

## 🔐 Password lewat Environment Variable

Password **tidak ditulis di kode**. Setel variabel `DB_PASSWORD` di terminal yang akan menjalankan aplikasi.

PowerShell:

```powershell
$env:DB_PASSWORD = "GANTI_PASSWORD"
```

Git Bash, macOS, atau Linux:

```bash
export DB_PASSWORD='GANTI_PASSWORD'
```

## 📁 Project

```
hibernate-dasar
├── pom.xml
└── src/main
    ├── java/com/timposulabs/hibernate
    │   ├── Aplikasi.java
    │   └── entity/
    └── resources/
```

```xml title="pom.xml"
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.timposulabs</groupId>
    <artifactId>hibernate-dasar</artifactId>
    <version>1.0-SNAPSHOT</version>

    <properties>
        <maven.compiler.release>21</maven.compiler.release>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.hibernate.orm</groupId>
            <artifactId>hibernate-core</artifactId>
            <version>7.4.17.Final</version>
        </dependency>
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <version>26.10.0</version>
            <scope>runtime</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-compiler-plugin</artifactId>
                <version>3.16.0</version>
            </plugin>
            <plugin>
                <groupId>org.codehaus.mojo</groupId>
                <artifactId>exec-maven-plugin</artifactId>
                <version>3.8.0</version>
                <configuration>
                    <mainClass>com.timposulabs.hibernate.Aplikasi</mainClass>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>
```

## 🧪 Uji Koneksi JDBC Dulu

Sebelum memakai Hibernate, pastikan koneksinya benar. Jika di sini gagal, masalahnya bukan di Hibernate.

```java title="Aplikasi.java"
package com.timposulabs.hibernate;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class Aplikasi {

    public static void main(String[] args) throws SQLException {
        String url = "jdbc:mysql://localhost:3306/pelatihan";

        try (Connection koneksi = DriverManager.getConnection(
                url, "latihan", System.getenv("DB_PASSWORD"))) {
            System.out.println("Koneksi berhasil ke database " + koneksi.getCatalog());
        }
    }
}
```

```bash
mvn -q compile exec:java
```

```text title="Output"
Koneksi berhasil ke database pelatihan
```

Jika password salah atau `DB_PASSWORD` belum disetel, pesannya memuat `Access denied for user`.

:::note
Contoh tutorial lama sering menambahkan `useSSL=false` pada URL. Contoh ini tidak memakainya. Untuk database di server lain, pastikan koneksinya terenkripsi sesuai pengaturan server.
:::
