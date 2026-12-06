---
sidebar_position: 16
title: 'Maven Wrapper'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menjelaskan kegunaan Maven Wrapper dan cara memakainya.
:::

## Mengapa Perlu?

Anggota tim bisa saja memakai versi Maven yang berbeda. **Maven Wrapper** menyimpan informasi versi Maven di dalam project, lalu menjalankan versi tersebut. Pengguna project juga tidak perlu memasang Maven secara manual. **Java tetap harus terpasang.**

## Membuat Wrapper

Jalankan di folder project:

```bash
mvn wrapper:wrapper -Dmaven=3.9.9
```

Perintah ini menambahkan file berikut.

| File | Fungsi |
| --- | --- |
| `mvnw` | Script untuk Linux dan macOS |
| `mvnw.cmd` | Script untuk Windows |
| `.mvn/wrapper/maven-wrapper.properties` | Menentukan versi Maven yang dipakai |

## Memakai Wrapper

Ganti `mvn` dengan script wrapper.

```bash
# Linux dan macOS
./mvnw clean package
```

```powershell
# Windows
.\mvnw.cmd clean package
```

Saat pertama kali dijalankan, wrapper mengunduh Maven sesuai versi yang ditentukan.

## Menyimpan ke Git

Simpan `mvnw`, `mvnw.cmd`, dan folder `.mvn/wrapper` ke Git agar semua orang memakai pengaturan yang sama.

:::warning
Menjalankan wrapper berarti menjalankan script dan mengunduh program. Periksa `maven-wrapper.properties`, terutama alamat unduhannya, sebelum menjalankan wrapper dari project yang tidak Anda kenal.
:::

:::note Belum diuji
Perintah pada halaman ini belum diuji ulang saat materi diperbarui, karena Wrapper Plugin tidak tersedia secara offline. Periksa [dokumentasi resmi](https://maven.apache.org/wrapper/) untuk detail versi terbaru.
:::

## Latihan

1. Tambahkan wrapper ke project latihan, lalu periksa isi `maven-wrapper.properties`.
2. Mengapa script wrapper perlu ikut disimpan di Git?

## Ringkasan

Maven Wrapper membuat versi Maven menjadi bagian dari konfigurasi project, sehingga build lebih konsisten antarkomputer.
