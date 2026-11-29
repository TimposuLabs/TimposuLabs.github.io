---
sidebar_position: 7
title: 'Maven Build Project'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu mem-build project dan menjalankan JAR yang dihasilkan.
:::

## 1️⃣ Clean Project

```
mvn clean
```

## 2️⃣ Compile

```
mvn compile
```

## 3️⃣ Running Unit Test

```
mvn test
```

## 4️⃣ Package Project

```
mvn package
```

Hasil build project berada dalam direktori `target`, dengan ekstensi `.jar`. Nama filenya mengikuti pola `<artifactId>-<version>.jar`.

:::note
`mvn package` juga menjalankan compile dan test. Lihat [Maven Lifecycle](./05-maven-lifecycle.md).
:::

## 5️⃣ Menjalankan Hasil Build

JAR bawaan belum mengetahui class mana yang memiliki `main`. Karena itu, perintah `java -jar` gagal:

```text
no main manifest attribute, in target/belajar-apache-maven-1.0-SNAPSHOT.jar
```

### Cara 1: Sebutkan Main Class

```bash
java -cp target/belajar-apache-maven-1.0-SNAPSHOT.jar com.timposulabs.belajar.App
```

Output:

```text
Hello World!
```

### Cara 2: Tulis Main Class ke Manifest

Pada `pom.xml`, lengkapi `maven-jar-plugin` yang sudah ada di bagian `pluginManagement`.

```xml
<plugin>
  <artifactId>maven-jar-plugin</artifactId>
  <version>3.4.2</version>
  <configuration>
    <archive>
      <manifest>
        <mainClass>com.timposulabs.belajar.App</mainClass>
      </manifest>
    </archive>
  </configuration>
</plugin>
```

Build ulang, lalu jalankan:

```bash
mvn clean package
java -jar target/belajar-apache-maven-1.0-SNAPSHOT.jar
```

Output:

```text
Hello World!
```

:::warning
Cara ini **tidak memasukkan dependency** ke dalam JAR. Jika aplikasi memakai library tambahan, lihat [Distribution File](./09-distribution-file.md).
:::

## Latihan

1. Jalankan JAR dengan kedua cara di atas.
2. Ubah versi project, lalu periksa nama JAR yang dibuat.

## Ringkasan

Gunakan `mvn clean package` untuk membuat JAR. Jalankan dengan `java -cp`, atau tambahkan main class ke manifest.
