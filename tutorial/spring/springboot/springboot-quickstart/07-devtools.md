---
sidebar_position: 7
title: 'DevTools'
---

Secara bawaan, perubahan kode Java baru terlihat setelah aplikasi dijalankan ulang. **Spring Boot DevTools** melakukan restart tersebut secara otomatis.

## 1️⃣ Tambahkan Dependency

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-devtools</artifactId>
    <scope>runtime</scope>
    <optional>true</optional>
</dependency>
```

Muat ulang project Maven, lalu jalankan ulang aplikasi. Pada log, nama thread berubah menjadi `restartedMain`.

## 2️⃣ Cara Kerjanya

DevTools memantau file di *classpath*. Untuk kode Java, restart dipicu oleh perubahan **hasil compile**, bukan sekadar file `.java` yang disimpan.

* **IntelliJ IDEA:** pilih **Build → Build Project** (`Ctrl + F9`, di macOS `Cmd + F9`).
* **Eclipse dan VS Code:** jika *build* otomatis aktif, cukup simpan file.
* **Terminal:** jalankan `./mvnw compile` dari terminal kedua.

## 3️⃣ Build Otomatis di IntelliJ (Opsional)

Pada versi IntelliJ yang baru:

1. **Settings → Build, Execution, Deployment → Compiler**, aktifkan **Build project automatically**.
2. **Settings → Advanced Settings**, aktifkan **Allow auto-make to start even if developed application is currently running**.

Lokasi menu bisa berbeda antarversi.

## 4️⃣ Uji Coba

1. Jalankan aplikasi.
2. Ubah teks di `HaloController` menjadi `Halo dari DevTools!`.
3. *Build* project.
4. Setelah restart selesai, muat ulang http://localhost:8080. Teks baru tampil tanpa menjalankan ulang secara manual.

## ⚠️ Hal yang Perlu Diketahui

* DevTools juga mengubah beberapa pengaturan agar nyaman untuk development, misalnya mematikan *cache* template.
* Secara bawaan, DevTools **tidak disertakan** di JAR yang dibuat `spring-boot-maven-plugin`.
* DevTools adalah alat development. Jangan mengaktifkannya di server produksi.
* Setelah menambah dependency di `pom.xml`, muat ulang project Maven dan jalankan ulang aplikasi secara manual.
