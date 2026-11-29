---
sidebar_position: 5
title: 'Maven Lifecycle'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menjelaskan tiga lifecycle dan urutan phase.
:::

Maven bekerja dengan konsep **lifecycle**, yaitu urutan tahap (**phase**) untuk membangun project. Setiap phase dikerjakan oleh **goal** milik plugin, baik bawaan Maven maupun yang kita tambahkan.

## Tiga Lifecycle Bawaan

| Lifecycle | Fungsi |
| --- | --- |
| `clean` | Membersihkan hasil build sebelumnya |
| `default` | Compile, test, package, hingga deploy |
| `site` | Membuat situs dokumentasi project |

Kita menjalankan **phase** (atau goal), bukan nama lifecycle, dengan perintah `mvn <phase>`. Nama `clean` dan `site` kebetulan sama dengan nama salah satu phase di dalamnya.

## Phase Penting

:::info
Daftar phase lengkap: https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html#Lifecycle_Reference
:::

Lifecycle `clean`:

* `clean`, menghapus folder `target` (tempat menyimpan hasil build).

Lifecycle `default`, sesuai urutan:

* `validate`, memeriksa bahwa project dan informasinya valid.
* `compile`, meng-compile **kode utama**.
* `test-compile`, meng-compile **kode test**.
* `test`, menjalankan unit test.
* `package`, membuat distribution file, misalnya JAR.
* `verify`, menjalankan pemeriksaan terhadap hasil package.
* `install`, menyalin artifact ke local repository agar dapat dipakai project lain di komputer yang sama.
* `deploy`, mengunggah artifact ke remote repository.

## Phase Dijalankan Berurutan

Menjalankan satu phase akan **menjalankan juga semua phase sebelumnya** dalam lifecycle yang sama. Contohnya, `mvn package` melakukan compile dan test lebih dulu.

Pada project latihan, `mvn clean verify` menjalankan goal berikut secara berurutan:

```text
clean → resources → compile → testResources → testCompile → test → jar
```

Satu perintah dapat memuat beberapa phase. `mvn clean package` menjalankan lifecycle `clean`, lalu lifecycle `default` sampai `package`.

## Latihan

1. Phase apa saja yang dijalankan oleh `mvn test`?
2. Mengapa `mvn package` tidak menghapus folder `target` lebih dulu?

## Ringkasan

Ada tiga lifecycle. Menjalankan sebuah phase juga menjalankan semua phase sebelumnya pada lifecycle yang sama.


## Baca Juga

* https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html
