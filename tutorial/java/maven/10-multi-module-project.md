---
sidebar_position: 14
title: 'Multi Module Project'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membagi project menjadi beberapa module dan mem-build-nya.
:::

Saat aplikasi kita sudah sangat besar, kadang ada baiknya kita buat aplikasi dalam bentuk modular. Misal kita pisahkan module model, controller, view, service, repository, dan lain-lain. Untungnya, Maven mendukung pembuatan project multi module.

Untuk membuat module baru, di dalam project yang sudah ada, kita hanya tinggal membuat folder baru, lalu menambahkan setting `pom.xml` di folder tersebut. Module harus memiliki parent, dimana parent nya adalah project diatas folder tersebut. Selanjutnya, di parent nya pun, module harus di include.

Contoh misalnya kita mempunyai sebuah project (parent) yang akan dipecah menjadi beberapa module yakni `app` dan `data` (child).

## 1️⃣ Membuat direktori module

Tahap pertama adalah membuat direktori di project kita yaitu direktori `app` dan `data`, dan memindahkan file code `Person.java` ke dalam module `data`, dan class main `App.java` ke dalam module `app`, sehingga strukturnya sebagai berikut:

```
belajar-apache-maven
├── app
│   ├── pom.xml
│   └── src
│       ├── main
│       │   └── java
│       │       └── com
│       │           └── timposulabs
│       │               └── belajar
│       │                   └── App.java
│       └── test
│           └── java
│               └── com
│                   └── timposulabs
│                       └── belajar
│                           └── AppTest.java
├── data
│   ├── pom.xml
│   └── src
│       └── main
│           └── java
│               └── com
│                   └── timposulabs
│                       └── belajar
│                           └── Person.java
└── pom.xml
```

## 2️⃣ Konfigurasi `pom.xml` pada module `app`

Untuk konfigurasi `pom.xml` pada module `app` adalah sebagai berikut:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
	<modelVersion>4.0.0</modelVersion>

	<parent>
		<groupId>com.timposulabs</groupId>
		<artifactId>belajar-apache-maven</artifactId>
		<version>1.0-SNAPSHOT</version>
	</parent>
	
	<artifactId>app</artifactId>
</project>
```

Yang perlu menjadi perhatian adalah pada tag `<parent>` sebagai project parentnya dan `<artifactId>` sebagai nama modulenya.

## 3️⃣ Konfigurasi `pom.xml` pada module `data`

Konfigurasinya sama seperti pada module `app` yang membedakan cuma pada nama module `<artifactId>`.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
	<modelVersion>4.0.0</modelVersion>

	<parent>
		<groupId>com.timposulabs</groupId>
		<artifactId>belajar-apache-maven</artifactId>
		<version>1.0-SNAPSHOT</version>
	</parent>
	
	<artifactId>data</artifactId>
</project>
```

## 4️⃣ Konfigurasi `pom.xml` pada parent

Untuk parent yang perlu diubah pada `<packaging>` menjadi `pom` dan mendaftarkan dan menambahkan nama modules pada tag `<modules>`:

```xml
<groupId>com.timposulabs</groupId>
<artifactId>belajar-apache-maven</artifactId>
<version>1.0-SNAPSHOT</version>
<packaging>pom</packaging>

<name>belajar-apache-maven</name>
<!-- FIXME change it to the project's website -->
<url>http://www.example.com</url>

<modules>
	<module>app</module>
	<module>data</module>
</modules>
...
```

## 5️⃣ Include Antar Module

Jika ingin melakukan include module ke dalam module lainnya kita perlu memasukkan dependency ke dalam `pom.xml` yang membutuhkan dependency tersebut, misalnya module `app` membutuhkan dependency `data` maka dalam `pom.xml` dalam `app` perlu ditambahkan dependency-nya:

```xml
<dependencies>
	<dependency>
		<groupId>com.timposulabs</groupId>
		<artifactId>data</artifactId>
		<version>${project.version}</version>
	</dependency>
</dependencies>
```

## 6️⃣ Melakukan Build

Melakukan build project dengan perintah:

```
mvn clean package
```

Output:

```
...
[INFO] 
[INFO] belajar-apache-maven ............................... SUCCESS [  0.454 s]
[INFO] data ............................................... SUCCESS [  0.688 s]
[INFO] app ................................................ SUCCESS [  0.558 s]
[INFO] ------------------------------------------------------------------------
[INFO] BUILD SUCCESS
[INFO] ------------------------------------------------------------------------
[INFO] Total time:  1.881 s
[INFO] Finished at: 2025-02-27T23:00:48+08:00
[INFO] ------------------------------------------------------------------------
```

Module yang memiliki main class pada contoh ini adalah `app`, sehingga JAR-nya ada di `app/target`. Namun, JAR tersebut **tidak berisi** module `data`. Jika dijalankan sendirian, muncul `NoClassDefFoundError`. Sertakan kedua JAR di classpath.

Windows (pemisah `;`):

```powershell
java -cp "app/target/app-1.0-SNAPSHOT.jar;data/target/data-1.0-SNAPSHOT.jar" com.timposulabs.belajar.App
```

Linux dan macOS (pemisah `:`):

```bash
java -cp "app/target/app-1.0-SNAPSHOT.jar:data/target/data-1.0-SNAPSHOT.jar" com.timposulabs.belajar.App
```

Jika `App` juga memakai library luar seperti Gson, library tersebut harus ikut ada di classpath. Alternatifnya, pasang [Assembly Plugin](./09-distribution-file.md) pada `pom.xml` milik module `app` saja.

## 7️⃣ Build Sebagian Module

| Opsi | Arti |
| --- | --- |
| `-pl app` | Hanya memproses module `app` |
| `-am` | Sertakan juga module yang dibutuhkan (*also make*) |

```bash
mvn clean package -pl app -am
```

Jika module `data` belum pernah di-`install`, perintah dengan `-pl app` **tanpa** `-am` gagal dengan pesan `Could not resolve dependencies`.

## Latihan

1. Tambahkan module `service` di antara `app` dan `data`.
2. Perhatikan urutan build pada log. Mengapa `data` dibangun sebelum `app`?

## Ringkasan

Parent ber-packaging `pom` mengelola module. Maven menentukan urutan build berdasarkan dependency antarmodule.
