---
sidebar_position: 10
title: 'Halaman Akses Ditolak'
---

Halaman **403 Forbidden** bawaan terlihat menakutkan bagi pengguna biasa. Kita buat halaman sendiri: pesan kita, tampilan kita.

## 🛠️ Langkah

1. Konfigurasikan halaman akses ditolak.
2. Buat controller dan view pendukung.

## 1️⃣ Konfigurasi

```java title="config/KeamananConfig.java"
http
        .authorizeHttpRequests(...)
        .formLogin(...)
        .logout(logout -> logout.permitAll())
        .exceptionHandling(ex -> ex.accessDeniedPage("/akses-ditolak"));
```

Halaman itu dipakai jika terjadi **galat otorisasi**: pengguna sudah login tetapi tidak boleh membuka suatu halaman. Nama path bebas. Kursus memakai `/access-denied`.

## 2️⃣ Controller

Kursus meletakkannya di controller login, karena sifatnya berkaitan dengan keamanan:

```java title="controller/LoginController.java"
@Controller
public class LoginController {

    @GetMapping("/tampilkan-login")
    public String tampilkanHalamanLogin() {
        return "login-bootstrap";
    }

    @RequestMapping("/akses-ditolak")
    public String tampilkanAksesDitolak() {
        return "akses-ditolak";
    }
}
```

Tambahkan import `org.springframework.web.bind.annotation.RequestMapping`.

:::danger Pakai @RequestMapping, bukan @GetMapping
Pada percobaan, `@GetMapping("/akses-ditolak")` bekerja untuk request `GET` yang ditolak, tetapi **gagal untuk request POST**. Misalnya, `POST /logout` tanpa token CSRF menghasilkan **HTTP 405** (*Method Not Allowed*), bukan 403. Penyebabnya: Spring meneruskan request ke halaman akses ditolak dengan metode **asli**, yaitu POST, sedangkan controller hanya menerima GET.

`@RequestMapping` tanpa menyebut metode menerima semuanya. Dengan itu, pada percobaan:

* `POST /logout` tanpa token → 403, dengan halaman kustom.
* `POST /proses-login` tanpa token → 403, dengan halaman kustom.
:::

## 3️⃣ Halaman

```html title="webapp/WEB-INF/view/akses-ditolak.jsp"
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html>
<head>
    <title>Akses Ditolak</title>
</head>
<body>
    <h2>Akses Ditolak</h2>
    <hr>
    <p>Anda tidak berwenang membuka halaman ini.</p>
    <p><a href="${pageContext.request.contextPath}/">Kembali ke beranda</a></p>
</body>
</html>
```

Isi halaman sepenuhnya milik Anda: HTML, CSS, bahkan Bootstrap. Satu praktik yang baik: **selalu beri tautan kembali** ke beranda.

## ▶️ Hasil

`john` membuka `/pemimpin`:

```text
HTTP 403
Akses Ditolak
Anda tidak berwenang membuka halaman ini.
```

Statusnya tetap **403**, tetapi isinya halaman kita. Pengguna yang belum login tetap diarahkan ke halaman login, bukan ke halaman akses ditolak.

Halaman akses ditolak **tidak membuka** akses. Pembatasan tetap berlaku, dan halaman ini hanya mengubah pesan yang dilihat pengguna.
