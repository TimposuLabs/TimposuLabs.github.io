---
sidebar_position: 9
title: 'Ringkasan dan Troubleshooting'
---

## 🗺️ Peta Konsep

| Konsep | Penjelasan |
| --- | --- |
| **Maven** | Alat manajemen proyek: build dan dependency |
| **POM** | `pom.xml`, daftar belanja: metadata, dependency, plugin |
| **Koordinat (GAV)** | `groupId`, `artifactId`, `version`: identitas unik sebuah proyek |
| **Archetype** | *Starter project*: kerangka untuk project baru |
| **Repository lokal** | Cache di `~/.m2/repository`, dicari lebih dulu |
| **Maven Central** | Repository publik di internet, tujuan bawaan |
| **Repository tambahan** | Ditambahkan lewat `<repositories>` |
| **Repository privat** | Server milik perusahaan, dilindungi kredensial |

## 📁 Struktur Standar

| Folder | Isi |
| --- | --- |
| `src/main/java` | Kode Java |
| `src/main/resources` | Konfigurasi aplikasi |
| `src/main/webapp` | JSP, aset web, `WEB-INF` |
| `src/test/...` | Kode dan konfigurasi test |
| `target` | Hasil build |

## 💥 Troubleshooting

| Gejala | Periksa |
| --- | --- |
| `Could not find artifact ... in central` | Koordinat salah, atau artefak ada di repository lain. Lihat [repository tambahan](/spring/springframework/maven/repository-tambahan-dan-privat) |
| `package jakarta.servlet... does not exist` | Dependency Servlet API belum ada. Tambahkan dengan scope `provided` |
| `mvn compile` sukses padahal dependency dihapus | Kelas lama masih ada di `target`. Pakai `mvn clean compile` |
| `source value 8 is obsolete` | `pom.xml` tidak menyebut versi Java. Tambahkan `maven.compiler.release` |
| `/halo` mengembalikan 404 pada aplikasi web | `web.xml` versi lama dari archetype. Ganti ke versi 6.0 |
| Folder `.m2` tidak terlihat | Aktifkan tampilan *hidden files*, atau buka lewat terminal |
| Build gagal karena tidak ada internet | Gunakan `mvn -o` jika semua dependency sudah ada di repository lokal |
| File di repository lokal rusak atau tidak lengkap | Hapus folder artefak bersangkutan di `~/.m2/repository`, lalu build ulang |
| Versi dependency berbeda antara anggota tim | Cantumkan `<version>` secara eksplisit di `pom.xml` |

## ✅ Praktik yang Baik

* Selalu **cantumkan versi** dependency.
* Pilih versi **rilis stabil**.
* Tentukan **versi Java** pada `pom.xml`.
* Jangan menaruh password di `pom.xml`.
* Tambahkan repository tambahan hanya jika perlu dan dari sumber tepercaya.
* Periksa isi project hasil archetype. Banyak yang ketinggalan zaman.
* Gunakan `mvn clean package` untuk memastikan build bersih.

## 🏋️ Latihan

1. Buat project dengan archetype quickstart, lalu tambahkan dependency `spring-context` versi `7.1.0`. Jalankan `mvn dependency:tree` dan hitung dependency transitifnya.
2. Cari koordinat `HikariCP` di Maven Central, lalu tambahkan ke project tersebut.
3. Lihat folder `~/.m2/repository/org/springframework`. Versi apa saja yang sudah tersimpan?
4. Ubah `maven.compiler.release` menjadi versi yang lebih rendah dari JDK Anda, lalu lihat perubahan pada output `mvn compile`.

## ➡️ Selanjutnya

Materi berikutnya pada kursus ini adalah **Spring Security**.
