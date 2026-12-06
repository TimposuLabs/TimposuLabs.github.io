---
sidebar_position: 15
title: 'Dependency Management'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu mengelola versi dependency secara terpusat di parent.
:::

Saat project kita sudah besar, kadang kita sering menggunakan banyak dependency. Masalah dengan banyaknya dependency adalah, jika kita salah menggunakan dependency yang sama namun versinya berbeda-beda. Maven mendukung fitur dependency management, dimana kita bisa memasukkan daftar dependency di parent module beserta versinya, lalu menambahkan dependency tersebut di module tanpa harus menggunakan versinya. Secara otomatis versi dependency akan sama dengan yang ada di dependency management di parent module.

Jika dependency hanya dimasukkan ke dalam tag `<dependencies>` maka semua dependency akan dimasukkan ke semua module dan tentunya ini tidak efisien dan bukan merupakan best practice, karena tidak semua module membutuhkan dependency yang didefinisikan di parent. Dengan menggunakan dependency management maka dependency yang dimasukkan pada `pom.xml` di module, yang akan terpasang di module tersebut sesuai kebutuhan module tersebut. 

* Dependency Management pada `pom.xml` di parent:

```xml
<dependencyManagement>
    <dependencies>
        <dependency>
            <groupId>org.junit</groupId>
            <artifactId>junit-bom</artifactId>
            <version>${junit.version}</version>
            <type>pom</type>
            <scope>import</scope>
        </dependency>
        <dependency>
            <groupId>com.google.code.gson</groupId>
            <artifactId>gson</artifactId>
            <version>${gson.version}</version>
        </dependency>
        <dependency>
            <groupId>com.timposulabs</groupId>
            <artifactId>data</artifactId>
            <version>${project.version}</version>
        </dependency>
    </dependencies>
</dependencyManagement>
```

* Dependency Management pada `pom.xml` di module yang membutuhkan dependency yang berasal dari parent contoh pada `app`, kita tidak perlu memasukkan versi dependency karena sudah didefinisikan di parent:

```xml
<dependencies>
    <dependency>
        <groupId>com.timposulabs</groupId>
        <artifactId>data</artifactId>
    </dependency>
    <dependency>
        <groupId>com.google.code.gson</groupId>
        <artifactId>gson</artifactId>
    </dependency>
</dependencies>
```

:::note
Pada contoh di atas, `${junit.version}` dan `${gson.version}` harus didefinisikan di bagian `<properties>` pada POM parent, seperti pada materi [Maven Properties](./08-maven-properties.md).
:::

## `dependencies` vs `dependencyManagement`

| Bagian di parent | Efek pada module |
| --- | --- |
| `<dependencies>` | Semua module **langsung mendapatkan** dependency tersebut |
| `<dependencyManagement>` | Hanya menetapkan versi; module harus mendeklarasikan dependency yang diperlukan |

`dependencyManagement` juga dapat menentukan versi dependency yang masuk secara [transitif](./dependency-lanjutan.md).

## Latihan

1. Pindahkan semua versi dependency ke parent.
2. Hapus dependency Gson dari `app`. Apakah Gson masih tersedia?

## Ringkasan

Parent menetapkan versi pada `dependencyManagement`, sedangkan module memilih dependency yang dibutuhkannya.
