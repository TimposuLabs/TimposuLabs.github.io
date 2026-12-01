---
sidebar_position: 12
title: 'Konfigurasi Server'
---

Spring Boot memiliki banyak properti bawaan. Daftarnya ada di [dokumentasi Application Properties](https://docs.spring.io/spring-boot/appendix/application-properties/index.html).

## 1️⃣ Port dan Context Path

```properties
server.port=9090
server.servlet.context-path=/belajar
```

Log saat start:

```
Tomcat started on port 9090 (http) with context path '/belajar'
```

Semua alamat sekarang diawali `/belajar`:

| Alamat | Hasil |
| --- | --- |
| `http://localhost:9090/belajar/toko` | `200` |
| `http://localhost:9090/belajar/actuator/health` | `200` |
| `http://localhost:9090/toko` | `404` |

:::tip
`server.port=0` meminta port acak yang sedang kosong. Nomornya tampil di log.
:::

## ⚠️ Port Sudah Dipakai

Jika log menyebut `Port 8080 was already in use`, hentikan proses yang memakai port tersebut atau ganti `server.port`. Salah satu penyebab yang mungkin adalah aplikasi sebelumnya masih berjalan.

## 2️⃣ Level Log

```properties
logging.level.root=warn
logging.level.com.timposulabs=debug
```

| Level | Kapan dipakai |
| --- | --- |
| `error` | Kegagalan yang perlu ditangani |
| `warn` | Hal yang perlu diperhatikan |
| `info` | Informasi umum (bawaan) |
| `debug` | Mencari penyebab masalah |
| `trace` | Rincian paling lengkap |

Pada contoh di atas, pesan `info` dari library, seperti `Tomcat started`, tidak lagi tampil.

Untuk menyimpan log ke file:

```properties
logging.file.name=aplikasi.log
```

Cara menulis log dari kode dibahas di artikel [Cara Mudah Membuat Logging di Spring Boot](/blog/spring-logging).

## 3️⃣ Properti Berdasarkan Kelompok

| Awalan | Mengatur |
| --- | --- |
| `server.` | Server web |
| `logging.` | Log |
| `spring.` | Fitur Spring, misalnya `spring.datasource.` |
| `management.` | Actuator |

:::warning
Salah ketik nama properti sering kali **tidak menimbulkan error**, dan properti tersebut tidak berpengaruh. Jika sebuah pengaturan tidak bekerja, periksa ejaannya. Fitur *autocomplete* properti di IDE juga membantu.
:::

## 🎉 Selanjutnya

Dasar Spring Boot sudah dipelajari: membuat project, mengelola dependency, memantau, mengemas, dan mengonfigurasi aplikasi. Lanjutkan ke [Spring Core](/spring/springboot/spring-core) untuk memahami cara Spring mengelola objek.
