---
sidebar_position: 10
title: 'Menjalankan dari Command Line'
---

Di server biasanya tidak ada tombol *Run* milik IDE. Ada dua cara menjalankan aplikasi dari terminal.

:::info
Jika mengikuti materi [Mengamankan Actuator](/spring/springboot/springboot-quickstart/mengamankan-actuator), isi dulu `ADMIN_PASSWORD` di terminal yang dipakai.
:::

## 1️⃣ Maven Plugin

```bash
# macOS / Linux
./mvnw spring-boot:run
```

```powershell
# Windows
.\mvnw.cmd spring-boot:run
```

Cara ini praktis saat development. Yang dibutuhkan adalah **source code**, JDK, dan Maven (disediakan wrapper).

## 2️⃣ File JAR

Buat JAR dan jalankan:

```bash
# macOS / Linux
./mvnw clean package
java -jar target/quickstart-0.0.1-SNAPSHOT.jar
```

```powershell
# Windows
.\mvnw.cmd clean package
java -jar target\quickstart-0.0.1-SNAPSHOT.jar
```

Untuk menjalankan aplikasi ini, komputer tujuan membutuhkan **Java** (versi 21 atau lebih baru), file JAR, dan konfigurasi dari luar seperti `ADMIN_PASSWORD`. Source code dan Maven tidak diperlukan.

:::note
`package` menjalankan test lebih dulu. Jika test gagal, JAR yang bisa dijalankan tidak selesai dibuat. Perbaiki penyebabnya, jangan membiasakan melewati test.
:::

## 📦 Isi JAR

```
META-INF/MANIFEST.MF
BOOT-INF/classes/           # kode dan resources aplikasi
BOOT-INF/lib/               # library yang dibutuhkan
org/springframework/boot/loader/
```

JAR seperti ini sering disebut **fat JAR** karena membawa library yang dibutuhkan, termasuk Tomcat. Di `target` juga ada file `*.jar.original`, yaitu JAR asli sebelum dikemas ulang oleh plugin Spring Boot.

## 3️⃣ Mengirim Pengaturan Saat Dijalankan

```bash
java -jar target/quickstart-0.0.1-SNAPSHOT.jar --server.port=9090
```

Dengan Maven plugin:

```bash
./mvnw spring-boot:run -Dspring-boot.run.arguments=--server.port=9090
```

Di PowerShell, beri tanda kutip:

```powershell
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.arguments=--server.port=9090"
```

:::warning
Jangan mengirim password sebagai argumen. Argumen bisa tersimpan di riwayat terminal dan terlihat pada daftar proses.
:::

Tekan `Ctrl + C` untuk menghentikan aplikasi. Untuk menjalankannya sebagai service di Linux, baca [Install Aplikasi Spring Boot menjadi Service di Linux](/blog/install-springboot-linux-service).
