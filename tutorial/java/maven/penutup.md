---
sidebar_position: 17
title: 'Penutup Apache Maven'
---

## Ringkasan Konsep

| Konsep | Inti |
| --- | --- |
| POM | File `pom.xml` yang berisi konfigurasi project |
| Lifecycle | Ada tiga: `clean`, `default`, dan `site` |
| Phase dan goal | Menjalankan phase menjalankan juga semua phase sebelumnya |
| Dependency | Dideklarasikan di POM; mendukung dependency transitif |
| Scope | Menentukan kapan dependency tersedia |
| Repository | Local sebagai cache, remote sebagai sumber |
| Properties | Nilai yang dapat dipakai ulang dengan `${nama}` |
| Multi module | Beberapa module di bawah satu parent |
| Dependency management | Menetapkan versi secara terpusat |
| Wrapper | Mengunci versi Maven untuk project |

## Pemecahan Masalah

| Gejala | Yang diperiksa |
| --- | --- |
| `mvn` tidak dikenali | Path menuju folder `bin` Maven; buka terminal baru setelah mengubahnya |
| Maven memakai Java yang salah | `JAVA_HOME`, lalu periksa dengan `mvn -version` |
| PowerShell: *there is no POM in this directory* pada `archetype:generate` | Apit setiap argumen `-D` dengan tanda kutip |
| *there is no POM in this directory* pada perintah lain | Pastikan berada di folder yang berisi `pom.xml` |
| `no main manifest attribute` | Tentukan `mainClass`, atau jalankan dengan `java -cp` |
| `NoClassDefFoundError` saat menjalankan JAR | Dependency tidak ada di classpath |
| `package ... does not exist` | Dependency belum ditambahkan, atau scope-nya tidak sesuai |
| `Could not resolve dependencies` pada `-pl` | Tambahkan `-am` agar module yang dibutuhkan ikut di-build |
| Gagal karena mode offline | Hapus opsi `-o` agar Maven dapat mengunduh |

Untuk informasi lebih rinci, gunakan `-e` (stack trace) atau `-X` (log debug).

:::warning
Log debug dapat memuat informasi tentang komputer dan konfigurasi Anda. Periksa isinya sebelum membagikannya.
:::

## Cek Pemahaman

1. Apa yang dijalankan oleh `mvn package`?
2. Apa perbedaan `-DskipTests` dan `-Dmaven.test.skip=true`?
3. Mengapa JAR hasil `mvn package` tidak selalu bisa dijalankan dengan `java -jar`?
4. Versi mana yang dipilih Maven saat terjadi konflik dependency?
5. Apa perbedaan `dependencies` dan `dependencyManagement`?

## Belajar Apa Selanjutnya?

| Materi | Manfaat |
| --- | --- |
| [Java Unit Test](/java/java-unit-test) | Menulis test yang dijalankan Maven |
| [Java Standard Library](/java/java-standard-library) | Mengenal API bawaan JDK |

## Referensi

* [Dokumentasi Apache Maven](https://maven.apache.org/guides/)
* [Lifecycle Reference](https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html)
* [POM Reference](https://maven.apache.org/pom.html)
