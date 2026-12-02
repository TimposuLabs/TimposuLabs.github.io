---
sidebar_position: 4
title: 'Archetype'
---

**Archetype** adalah kerangka untuk membuat project Maven baru. Ia berisi file-file templat. Jadi, bila Anda mendengar kata "archetype" yang terdengar menyeramkan, pikirkan: ***starter project***.

## 📦 Archetype Umum

| Archetype | Menghasilkan | Cocok untuk |
| --- | --- | --- |
| `maven-archetype-quickstart` | Project Maven contoh | Aplikasi mandiri |
| `maven-archetype-webapp` | Project aplikasi web contoh | Aplikasi web |

Masih banyak archetype lain, tercantum di [situs Maven](https://maven.apache.org/archetypes/index.html), tetapi dua inilah yang paling sering dipakai.

## 🛠️ Cara Memakainya

Archetype bisa dipakai dari **terminal** dengan Maven, atau dari **IDE** (Eclipse, IntelliJ, NetBeans). Di Eclipse, alurnya `File` → `New` → `Maven Project`, lalu memilih archetype dari daftar. Dari terminal:

```bash
mvn archetype:generate -DgroupId=com.timposulabs -DartifactId=maven-pertama \
    -DarchetypeArtifactId=maven-archetype-quickstart -DinteractiveMode=false
```

(Di PowerShell, tulis dalam satu baris tanpa `\`.)

| Parameter | Arti |
| --- | --- |
| `-DgroupId` | `groupId` project baru |
| `-DartifactId` | `artifactId` project baru, sekaligus nama foldernya |
| `-DarchetypeArtifactId` | Archetype yang dipakai |
| `-DinteractiveMode=false` | Jangan bertanya, pakai nilai bawaan |

## 📂 Quickstart

Archetype quickstart membuat folder project dengan:

* `pom.xml` dasar,
* aplikasi utama `App.java`,
* unit test dasar `AppTest.java`.

Hasil pada percobaan:

```
maven-pertama
├── pom.xml
└── src
    ├── main/java/com/timposulabs/App.java
    └── test/java/com/timposulabs/AppTest.java
```

## 🌐 Webapp

Archetype webapp membuat `pom.xml` dasar, sebuah file JSP, dan `web.xml`:

```
maven-web
├── pom.xml
└── src/main/webapp
    ├── index.jsp
    └── WEB-INF/web.xml
```

Keduanya adalah titik awal. Anda menambahkan kode sendiri di atasnya, dan archetype hanya merapikan struktur dasarnya. Pada dua bab berikutnya, kita memakai keduanya.

:::warning Archetype bisa ketinggalan zaman
Tanpa menyebut `-DarchetypeVersion`, percobaan memakai **quickstart 1.0** dan **webapp 1.0**, versi tua dengan JUnit **3.8.1** dan tanpa pengaturan versi Java. Itulah asal "keanehan" yang dibahas pada bab berikutnya.

Quickstart punya versi yang lebih baru. Dengan `-DarchetypeVersion=1.5`, hasil percobaan memakai **JUnit 5** dan Java **17**, dan `pom.xml` sudah memuat properti `maven.compiler.release`. Periksa dan sesuaikan isi `pom.xml` hasil archetype dengan JDK Anda.
:::
