---
sidebar_position: 12
title: 'Maven Properties'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai properties, resource filtering, dan profile.
:::

Maven mendukung properties untuk menyimpan data konfigurasi. Fitur ini akan sangat memudahkan kita kedepannya, dibandingkan melakukan hardcode di konfigurasi maven.

Maven menyimpan konfigurasi properties pada tag `<properties>` di dalam `pom.xml`.

```xml
<properties>
	<project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
	<maven.compiler.release>17</maven.compiler.release>
</properties>
```

Dalam tag properties tersebut, nantinya dapat di baca ke dalam tag lain yang berada dalam konfigurasi `pom.xml`. Contoh yang sering digunakan adalah menuliskan versi dependency yang digunakan sehingga nantinya ketika melakukan upgrade versi cukup mengganti value yang ada dalam properties tersebut.

Contoh:

```xml
<properties>
	<project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
	<maven.compiler.release>17</maven.compiler.release>

	<junit.version>5.11.0</junit.version>
	<gson.version>2.12.1</gson.version>
</properties>
```

Kita tinggal menuliskan nama property dengan bentuk `${nama}` pada tag dependency:

```xml
<dependency>
	<groupId>com.google.code.gson</groupId>
	<artifactId>gson</artifactId>
	<version>${gson.version}</version>
</dependency>
```

Sehingga apabila melakukan update version cukup mengganti di tag properties untuk versinya, dan tidak perlu melakukannya secara manual menggantinya satu per satu.

## Properties Bawaan

| Property | Isi |
| --- | --- |
| `${project.version}` | Versi project |
| `${project.artifactId}` | `artifactId` project |
| `${project.basedir}` | Folder project |
| `${env.NAMA}` | Environment variable bernama `NAMA` |

## Resource Filtering

Properties juga dapat disisipkan ke file di `src/main/resources`. Fitur ini disebut **filtering** dan perlu diaktifkan.

Tambahkan property `app.pesan` ke `<properties>`:

```xml
<app.pesan>Halo dari POM</app.pesan>
```

Aktifkan filtering di dalam `<build>`:

```xml
<resources>
  <resource>
    <directory>src/main/resources</directory>
    <filtering>true</filtering>
  </resource>
</resources>
```

Buat `src/main/resources/app.properties`:

```properties
pesan=${app.pesan}
versi=${project.version}
artifact=${project.artifactId}
```

Setelah `mvn clean process-resources`, isi `target/classes/app.properties` menjadi:

```properties
pesan=Halo dari POM
versi=1.0-SNAPSHOT
artifact=belajar-apache-maven
```

:::warning
Jangan aktifkan filtering untuk file biner. Jangan pula menyisipkan password atau token ke file resource, karena nilainya ikut masuk ke hasil build.
:::

## Menimpa dari Command Line

Opsi `-D` dapat menimpa nilai property.

```bash
mvn clean process-resources "-Dapp.pesan=Dari command line"
```

Baris pertama hasilnya menjadi `pesan=Dari command line`.

## Profile

**Profile** adalah kumpulan konfigurasi yang diaktifkan saat dibutuhkan, misalnya untuk lingkungan berbeda. Tambahkan di dalam `<project>`:

```xml
<profiles>
  <profile>
    <id>produksi</id>
    <properties>
      <app.pesan>Mode produksi</app.pesan>
    </properties>
  </profile>
</profiles>
```

Aktifkan dengan `-P`:

```bash
mvn clean process-resources -Pproduksi
```

Baris pertama hasilnya menjadi `pesan=Mode produksi`.

## Latihan

1. Buat property untuk versi JUnit, lalu gunakan pada BOM.
2. Buat profile `pengujian` dengan pesan yang berbeda.

## Ringkasan

Properties menghindari nilai berulang. Nilainya dapat ditimpa dengan `-D`, dan profile mengelompokkan konfigurasi yang aktif sesuai kebutuhan.
