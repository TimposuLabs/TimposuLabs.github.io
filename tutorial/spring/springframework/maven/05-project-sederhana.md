---
sidebar_position: 5
title: 'Membuat Project Sederhana'
---

## 🎯 Rencana

1. Membuat project dengan archetype quickstart.
2. Menelusuri file yang dihasilkan.
3. Menjalankan aplikasinya.
4. Memperbaiki pengaturan versi Java.

## 1️⃣ Membuat Project

```bash
mvn archetype:generate -DgroupId=com.timposulabs -DartifactId=maven-pertama -DarchetypeArtifactId=maven-archetype-quickstart -DinteractiveMode=false
cd maven-pertama
```

Pada akhirnya Maven mencetak `BUILD SUCCESS`.

## 2️⃣ Menelusuri File

`pom.xml` selalu dibuat lebih dulu:

```xml title="pom.xml"
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/maven-v4_0_0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.timposulabs</groupId>
  <artifactId>maven-pertama</artifactId>
  <packaging>jar</packaging>
  <version>1.0-SNAPSHOT</version>
  <name>maven-pertama</name>
  <url>http://maven.apache.org</url>
  <dependencies>
    <dependency>
      <groupId>junit</groupId>
      <artifactId>junit</artifactId>
      <version>3.8.1</version>
      <scope>test</scope>
    </dependency>
  </dependencies>
</project>
```

Ada satu dependency: **JUnit**, dengan scope `test`. Lalu aplikasi utamanya:

```java title="src/main/java/com/timposulabs/App.java"
package com.timposulabs;

public class App
{
    public static void main( String[] args )
    {
        System.out.println( "Hello World!" );
    }
}
```

Dan satu unit test dasar di `src/test/java/com/timposulabs/AppTest.java`, yang bisa Anda kembangkan.

## 3️⃣ Menjalankan Aplikasi

Ubah tulisannya menjadi `Hello World of Maven!` kalau suka, lalu kompilasi dan jalankan:

```bash
mvn compile
java -cp target/classes com.timposulabs.App
```

```text title="Output"
Hello World!
```

Class hasil kompilasi berada di `target/classes`, folder yang dibuat Maven. Anda juga bisa menjalankan `main` dari IDE seperti biasa.

## 4️⃣ Masalah Versi Java

Jalankan build penuh:

```bash
mvn package
```

Pada percobaan dengan JDK 25, output memuat:

```text title="Output"
[INFO] Compiling 1 source file with javac [debug target 1.8] to target\classes
[WARNING] source value 8 is obsolete and will be removed in a future release
[WARNING] target value 8 is obsolete and will be removed in a future release
```

Maven mengompilasi untuk **Java 8** (`1.8`), padahal JDK Anda jauh lebih baru. Penyebabnya: `pom.xml` dari archetype ini **tidak menyebut versi Java**, sehingga Maven memakai nilai bawaan yang usang. (Pada kursus yang direkam saat Java 8 dominan, nilai bawaannya `1.5`, dan Eclipse menampilkan *JRE System Library 1.5*. Masalahnya sama.)

Solusinya: katakan versi yang Anda inginkan lewat **properti** pada `pom.xml`:

```xml title="pom.xml"
<project ...>
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.timposulabs</groupId>
  <artifactId>maven-pertama</artifactId>
  <packaging>jar</packaging>
  <version>1.0-SNAPSHOT</version>
  <name>maven-pertama</name>
  <url>http://maven.apache.org</url>

  <properties>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    <maven.compiler.release>21</maven.compiler.release>
  </properties>

  <dependencies>
    ...
  </dependencies>
</project>
```

| Properti | Fungsi |
| --- | --- |
| `maven.compiler.release` | Versi Java untuk kode sumber **dan** hasil kompilasinya. Ganti sesuai JDK Anda |
| `project.build.sourceEncoding` | Encoding file sumber, agar build tidak bergantung pada sistem operasi |

Kursus lama memakai dua properti, `maven.compiler.source` dan `maven.compiler.target`, masing-masing `1.8`. Properti `release` menggantikan keduanya, dan sekaligus mengatur *bootstrap class path* yang tepat, seperti yang direkomendasikan peringatan javac.

Jalankan lagi:

```bash
mvn clean package
```

```text title="Output"
[INFO] Compiling 1 source file with javac [debug release 21] to target\classes
[INFO] Compiling 1 source file with javac [debug release 21] to target\test-classes
[INFO] Tests run: 1, Failures: 0, Errors: 0, Skipped: 0
[INFO] Building jar: ...\target\maven-pertama-1.0-SNAPSHOT.jar
[INFO] BUILD SUCCESS
```

Peringatan hilang, unit test dijalankan, dan JAR terbentuk di `target`. Project ini berjalan dengan versi Java yang Anda pilih.

## 🆕 Memakai Archetype Versi Baru

```bash
mvn archetype:generate -DgroupId=com.timposulabs -DartifactId=maven-kedua -DarchetypeArtifactId=maven-archetype-quickstart -DarchetypeVersion=1.5 -DinteractiveMode=false
```

Pada percobaan, project ini langsung memuat `maven.compiler.release` bernilai `17`, memakai JUnit 5, dan juga memiliki folder `.mvn`. `mvn clean package` langsung berhasil dengan `[debug release 17]`. Ubah angkanya jika JDK Anda berbeda.
