---
sidebar_position: 6
title: 'Project Pertama dengan Maven'
---

Tujuannya sederhana: memastikan Spring bisa diunduh, di-compile, dan dijalankan.

## 📁 Struktur Folder

```
spring-dasar
├── pom.xml
└── src
    └── main
        └── java
            └── com/timposulabs/springdasar
                └── Aplikasi.java
```

Buat lewat IDE sebagai project Maven, atau buat folder dan file tersebut secara manual.

## 📄 pom.xml

```xml title="pom.xml"
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.timposulabs</groupId>
    <artifactId>spring-dasar</artifactId>
    <version>1.0-SNAPSHOT</version>

    <properties>
        <maven.compiler.release>21</maven.compiler.release>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
        <spring.version>7.1.0</spring.version>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.springframework</groupId>
            <artifactId>spring-context</artifactId>
            <version>${spring.version}</version>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-compiler-plugin</artifactId>
                <version>3.16.0</version>
                <configuration>
                    <parameters>true</parameters>
                </configuration>
            </plugin>
            <plugin>
                <groupId>org.codehaus.mojo</groupId>
                <artifactId>exec-maven-plugin</artifactId>
                <version>3.8.0</version>
                <configuration>
                    <mainClass>com.timposulabs.springdasar.Aplikasi</mainClass>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>
```

| Bagian | Fungsi |
| --- | --- |
| `maven.compiler.release` | Versi Java tujuan |
| `spring.version` | Versi Spring ditulis sekali, lalu dipakai ulang |
| `spring-context` | Spring container beserta dependensinya |
| `parameters` | Menyimpan nama parameter saat compile, yang dibutuhkan sebagian fitur Spring |
| `exec-maven-plugin` | Menjalankan class utama lewat Maven |

## ☕ Aplikasi.java

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.core.SpringVersion;

public class Aplikasi {

    public static void main(String[] args) {
        System.out.println("Versi Spring: " + SpringVersion.getVersion());

        try (var context = new AnnotationConfigApplicationContext()) {
            context.refresh();
            System.out.println("Spring container berhasil dibuat");
        }
    }
}
```

`AnnotationConfigApplicationContext` adalah salah satu bentuk **Spring container**. Di sini container masih kosong. `refresh()` menyiapkannya, dan *try-with-resources* menutupnya secara otomatis.

## ▶️ Jalankan

Dari folder yang berisi `pom.xml`:

```bash
mvn -q compile exec:java
```

```text title="Output"
Versi Spring: 7.1.0
Spring container berhasil dibuat
```

Opsi `-q` menyembunyikan sebagian besar pesan Maven. Hapus opsi ini jika perlu melihat detailnya, misalnya saat build gagal.

## 🌳 Melihat Dependency

Anda hanya menulis **satu** dependency. Lihat apa yang dibawa Maven:

```bash
mvn dependency:tree
```

```text title="Bagian akhir output"
com.timposulabs:spring-dasar:jar:1.0-SNAPSHOT
\- org.springframework:spring-context:jar:7.1.0:compile
   +- org.springframework:spring-aop:jar:7.1.0:compile
   +- org.springframework:spring-beans:jar:7.1.0:compile
   +- org.springframework:spring-core:jar:7.1.0:compile
   |  +- commons-logging:commons-logging:jar:1.3.5:compile
   |  \- org.jspecify:jspecify:jar:1.0.1:compile
   +- org.springframework:spring-expression:jar:7.1.0:compile
   \- io.micrometer:micrometer-observation:jar:1.18.0:compile
      \- io.micrometer:micrometer-commons:jar:1.18.0:compile
```

Semua library ini disebut **dependency transitif**. Tanpa Maven, Anda harus mengunduhnya satu per satu. Di output asli, setiap baris diawali `[INFO]`.

## 🛠️ Jika Gagal

| Pesan atau gejala | Periksa |
| --- | --- |
| `release version 21 not supported` | JDK yang dipakai Maven lebih lama dari 21. Periksa `mvn -version` |
| Library gagal diunduh | Koneksi internet atau pengaturan proxy |
| Class utama tidak ditemukan | Nama package, lokasi file, dan isi `mainClass` |

## 🎉 Selanjutnya

Project sudah siap. Langkah berikutnya adalah mempelajari inti Spring, yaitu **Inversion of Control** dan **Dependency Injection**. Sebagai gambaran, konsep ini juga dibahas dalam konteks Spring Boot di seri [Spring Core](/spring/springboot/spring-core).
