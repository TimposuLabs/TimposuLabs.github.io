---
sidebar_position: 10
title: 'Maven Repository'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menjelaskan jenis repository Maven dan cara Maven menemukan sebuah artifact.
:::

## Koordinat Artifact

Setiap artifact dikenali dari koordinatnya.

| Koordinat | Arti | Contoh |
| --- | --- | --- |
| `groupId` | Kelompok atau organisasi | `com.timposulabs` |
| `artifactId` | Nama artifact | `belajar-apache-maven` |
| `version` | Versi | `1.0-SNAPSHOT` |

Koordinat juga menentukan lokasi file. Contoh `org.apache.commons:commons-lang3:3.18.0` disimpan di:

```text
.m2/repository/org/apache/commons/commons-lang3/3.18.0/
```

## `SNAPSHOT` dan Rilis

| Versi | Arti |
| --- | --- |
| `1.0-SNAPSHOT` | Versi yang **masih dikembangkan**; isinya dapat berubah |
| `1.0` | Versi **rilis**; sebaiknya tidak diubah setelah dipublikasikan |

## Jenis Repository

| Jenis | Lokasi | Fungsi |
| --- | --- | --- |
| **Local** | `<home>/.m2/repository` | *Cache* di komputer sendiri |
| **Central** | `https://repo.maven.apache.org/maven2` | Repository publik bawaan |
| **Remote lain** | Server milik organisasi atau pihak ketiga | Menyimpan artifact tambahan |

Secara umum, Maven mencari artifact di **local repository** lebih dulu. Jika tidak tersedia, Maven mengambilnya dari remote repository dan menyimpannya di local.

## Mode Offline

Opsi `-o` membuat Maven hanya memakai local repository.

```bash
mvn -o clean compile
```

Jika ada artifact yang belum tersedia, build gagal dengan pesan bahwa artifact tersebut belum pernah diunduh.

Opsi `-U` meminta Maven memeriksa ulang pembaruan, terutama versi `SNAPSHOT`.

## `install` dan `deploy`

* `mvn install` menyalin artifact ke **local repository**, sehingga dapat dipakai project lain di komputer yang sama.
* `mvn deploy` mengunggah artifact ke **remote repository**. Tujuannya diatur pada `<distributionManagement>` di POM.

## `settings.xml`

File `<home>/.m2/settings.xml` berisi pengaturan milik pengguna, misalnya:

* `<mirrors>`: mengalihkan pengunduhan ke server lain;
* `<proxies>`: pengaturan proxy jaringan;
* `<servers>`: kredensial untuk repository tertentu;
* `<localRepository>`: lokasi local repository.

File ini tidak selalu ada. Buat hanya jika diperlukan.

:::danger
Jangan memasukkan password atau token ke `pom.xml`, dan jangan meng-*commit* `settings.xml` yang berisi kredensial ke Git. Maven menyediakan mekanisme enkripsi password serta pembacaan nilai dari environment variable.
:::

:::note Belum diuji
Perintah `install`, `deploy`, opsi `-U`, dan pengaturan `settings.xml` pada halaman ini belum diuji ulang saat materi diperbarui.
:::

## Latihan

1. Buka folder `.m2/repository`, lalu cari artifact JUnit.
2. Tentukan path file untuk koordinat `org.junit.jupiter:junit-jupiter-api:5.11.0`.

## Ringkasan

Artifact dikenali dari koordinatnya. Local repository berfungsi sebagai cache, sedangkan artifact yang belum tersedia diambil dari remote repository.

## Baca Juga

* https://maven.apache.org/guides/introduction/introduction-to-repositories.html
* https://maven.apache.org/settings.html
