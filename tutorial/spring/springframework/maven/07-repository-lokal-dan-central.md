---
sidebar_position: 7
title: 'Repository Lokal dan Central'
---

## 🔄 Cara Maven Bekerja

1. Maven membaca `pom.xml`, daftar belanja Anda.
2. Maven memeriksa **repository lokal** di komputer Anda.
3. Jika file belum ada, Maven mengambilnya dari **Maven Central** di internet.
4. File disimpan di repository lokal, lalu dipakai untuk membangun dan menjalankan aplikasi.

```
 pom.xml ──► Maven ──► Repository lokal ──ada──► dipakai
                            │
                          tidak ada
                            ▼
                      Maven Central (internet)
                            │ unduh
                            ▼
                      simpan ke repository lokal
```

## 💾 Repository Lokal

Repository lokal ada di komputer Anda, dan berfungsi seperti **cache**. Maven mencarinya **lebih dulu** sebelum ke internet.

| Sistem operasi | Lokasi |
| --- | --- |
| Windows | `C:\Users\<nama pengguna>\.m2\repository` |
| macOS dan Linux | `~/.m2/repository` |

### Melihat Isinya

Dari terminal (Git Bash, macOS, Linux):

```bash
ls ~/.m2/repository
```

PowerShell:

```powershell
Get-ChildItem $HOME\.m2\repository
```

:::note Folder tersembunyi
Folder `.m2` berawalan titik, sehingga sebagian sistem operasi menyembunyikannya dari penjelajah file. Aktifkan tampilan *hidden files* atau buka lewat terminal.
:::

Susunannya mengikuti koordinat: `groupId` dipecah menjadi folder pada setiap titik, lalu `artifactId`, lalu `version`. Pada percobaan, dependency servlet pada bab sebelumnya tersimpan di:

```
~/.m2/repository/jakarta/servlet/jakarta.servlet-api/6.1.0/
├── jakarta.servlet-api-6.1.0.jar
├── jakarta.servlet-api-6.1.0.jar.sha1
├── jakarta.servlet-api-6.1.0.pom
├── jakarta.servlet-api-6.1.0.pom.sha1
└── _remote.repositories
```

| File | Isi |
| --- | --- |
| `.jar` | Pustakanya |
| `.pom` | POM milik pustaka itu, untuk mengetahui dependency-nya |
| `.sha1` | *Checksum* untuk memastikan file tidak rusak |
| `_remote.repositories` | Catatan **dari repository mana** file itu diunduh |

Karena sudah tersimpan, build berikutnya tidak mengunduh ulang. Pada percobaan, `mvn -o dependency:tree` (opsi `-o` berarti *offline*) berhasil `BUILD SUCCESS` selama semua dependency sudah ada di repository lokal.

## 🌍 Maven Central

Secara bawaan, Maven menelusuri **Maven Central**, repository publik di internet:

```
https://repo.maven.apache.org/maven2/
```

Karena berada di internet, Maven Central butuh koneksi:

* **Bagus**: dengan koneksi, file terunduh otomatis.
* **Terbatas**: koneksi lambat atau tidak ada membuat Anda hanya bisa memakai isi repository lokal.

Setelah diunduh, file disimpan di repository lokal, sehingga pengambilan berikutnya memakai cache.

### Isi Maven Central

Anda bisa menjelajahinya langsung di browser, sekadar untuk memahami cara kerjanya. Strukturnya sama dengan repository lokal. Hibernate Core versi `7.4.17.Final`, misalnya, ada di:

```
https://repo.maven.apache.org/maven2/org/hibernate/orm/hibernate-core/7.4.17.Final/
```

Saat Anda menulis dependency Hibernate di `pom.xml`, Maven mengunduh dari alamat semacam itu, lalu menyimpannya ke repository lokal Anda. Dalam praktik, Anda tidak menelusuri folder ini secara manual. Cari koordinatnya lewat [pencarian Maven Central](/spring/springframework/maven/mencari-dependency).
