---
sidebar_position: 11
title: 'Dependency Lanjutan'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memilih scope serta memahami dependency transitif, konflik versi, dan exclusion.
:::

## Scope

| Scope | Compile kode utama | Compile dan jalankan test | Dibawa saat runtime | Contoh pemakaian |
| --- | --- | --- | --- | --- |
| `compile` (bawaan) | Ya | Ya | Ya | Library yang dipakai aplikasi |
| `provided` | Ya | Ya | Tidak | API yang disediakan server aplikasi |
| `runtime` | **Tidak** | Ya | Ya | Driver JDBC |
| `test` | **Tidak** | Ya | Tidak | JUnit |

Dalam percobaan memakai `commons-lang3` pada kode utama, scope `compile` dan `provided` **berhasil** di-compile. Scope `runtime` dan `test` **gagal** dengan pesan `package ... does not exist`.

Scope lainnya:

* `system`: merujuk file JAR di komputer. Cara ini sudah *deprecated* dan sebaiknya dihindari.
* `import`: hanya dipakai di `<dependencyManagement>` untuk mengambil **BOM**.

## BOM

**BOM** (*Bill of Materials*) adalah POM berisi daftar versi yang cocok satu sama lain. `junit-bom` pada POM hasil archetype adalah contohnya. Karena BOM sudah diimpor, dependency JUnit dapat ditulis tanpa versi.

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

## Dependency Transitif

Jika `app` bergantung pada `data`, dan `data` bergantung pada `commons-lang3`, maka `app` **ikut mendapatkan** `commons-lang3`.

```text
com.timposulabs:app:jar:1.0-SNAPSHOT
   com.timposulabs:data:jar:1.0-SNAPSHOT:compile
      org.apache.commons:commons-lang3:jar:3.18.0:compile
```

:::tip
Jika kode Anda memakai sebuah library **secara langsung**, deklarasikan library itu sebagai dependency sendiri. Jangan hanya mengandalkan dependency transitif.
:::

## Konflik Versi

Jika dua jalur meminta versi berbeda, Maven memilih yang **jalurnya paling pendek** dari project (*nearest wins*). Pilihan ini **tidak** berdasarkan versi terbaru.

Dalam percobaan, `app` mendeklarasikan `commons-lang3` **3.17.0** secara langsung, sedangkan `data` meminta **3.18.0**. Yang dipakai `app` adalah 3.17.0:

```text
com.timposulabs:app:jar:1.0-SNAPSHOT
   com.timposulabs:data:jar:1.0-SNAPSHOT:compile
   org.apache.commons:commons-lang3:jar:3.17.0:compile
```

Jika jaraknya sama, deklarasi yang muncul **lebih dulu** yang dipakai. Untuk menetapkan versi secara tegas, gunakan [`dependencyManagement`](./11-depenency-management.md).

## Exclusion

`<exclusions>` mencegah sebuah dependency transitif ikut dibawa.

```xml
<dependency>
  <groupId>com.timposulabs</groupId>
  <artifactId>data</artifactId>
  <version>${project.version}</version>
  <exclusions>
    <exclusion>
      <groupId>org.apache.commons</groupId>
      <artifactId>commons-lang3</artifactId>
    </exclusion>
  </exclusions>
</dependency>
```

Setelah dikeluarkan, kode `app` yang masih memakai `commons-lang3` gagal di-compile. Gunakan exclusion hanya jika Anda yakin library tersebut tidak diperlukan atau sudah digantikan.

## Melihat Pohon Dependency

```bash
mvn dependency:tree
```

Pada percobaan offline, pohon dependency di atas dilihat dari log debug `mvn -X clean compile`.

:::note Belum diuji
Perintah `mvn dependency:tree` belum diuji ulang saat materi diperbarui, karena sebagian komponen plugin-nya tidak tersedia secara offline.
:::

## Latihan

1. Ganti scope JUnit menjadi `compile`. Apa risikonya?
2. Tambahkan dependency yang sama dengan dua versi berbeda pada dua module, lalu periksa versi yang dipakai.

## Ringkasan

Scope menentukan kapan dependency tersedia. Pada konflik versi, Maven memilih jalur terdekat. Periksa pohon dependency sebelum menambahkan exclusion.

## Baca Juga

* https://maven.apache.org/guides/introduction/introduction-to-dependency-mechanism.html
