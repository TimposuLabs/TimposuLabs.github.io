---
sidebar_position: 2
title: 'Mengaktifkan Spring Security'
---

## 1️⃣ Tambahkan Dependency

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security</artifactId>
</dependency>
```

Muat ulang project Maven, lalu jalankan aplikasi.

## 2️⃣ Perilaku Bawaan

Tanpa kode tambahan, API sudah terlindungi:

```bash
curl -i http://localhost:8080/api/produk
```

```
HTTP/1.1 401
WWW-Authenticate: Basic realm="Realm"
```

Spring Boot membuat user bernama `user` dengan password acak yang tampil di log:

```
Using generated security password: <password acak>
```

```bash
curl -u user http://localhost:8080/api/produk
```

`curl` akan meminta password. Di Postman, pilih **Authorization → Basic Auth**.

:::note
Dengan konfigurasi bawaan ini, `GET` berhasil (`200`), tetapi `POST` ditolak. Perlindungan **CSRF** masih aktif. Kita membahasnya di materi [CSRF dan Aturan Bawaan](/spring/springboot/springboot-rest-security/csrf-aturan-bawaan-dan-test).
:::

## 3️⃣ Mengganti User Bawaan

Untuk percobaan, user bawaan bisa diganti lewat `application.properties`:

```properties
spring.security.user.name=latihan
spring.security.user.password=${LATIHAN_PASSWORD}
```

Isi *environment variable* `LATIHAN_PASSWORD` sebelum menjalankan aplikasi.

:::tip
Hindari menulis password asli di file yang disimpan di Git. Properti ini akan **tidak berpengaruh** setelah kita mendaftarkan user sendiri pada materi berikutnya, sehingga boleh dihapus.
:::
