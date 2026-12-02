---
sidebar_position: 4
title: 'Halaman Login Kustom'
---

Halaman login bawaan cukup untuk memulai, tetapi kita ingin kendali penuh atas tampilannya: HTML, CSS, logo perusahaan, dan sebagainya.

## 🛠️ Langkah

1. Ubah konfigurasi keamanan agar memakai halaman kita.
2. Buat controller yang menampilkan halaman itu.
3. Buat halaman login dengan JSP.
4. Tampilkan pesan galat jika login gagal.

## 1️⃣ Konfigurasi

```java title="config/KeamananConfig.java"
@Bean
public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    http
            .authorizeHttpRequests(auth -> auth
                    .dispatcherTypeMatchers(DispatcherType.FORWARD, DispatcherType.ERROR).permitAll()
                    .anyRequest().authenticated())
            .formLogin(form -> form
                    .loginPage("/tampilkan-login")
                    .loginProcessingUrl("/proses-login")
                    .permitAll());
    return http.build();
}
```

Tambahkan import `jakarta.servlet.DispatcherType`.

| Bagian | Arti |
| --- | --- |
| `loginPage("/tampilkan-login")` | URL halaman login kita. **Spring akan mengarahkan pengguna yang belum login ke sini** |
| `loginProcessingUrl("/proses-login")` | URL tempat formulir dikirim. **Anda tidak menulis controller untuk URL ini.** Spring Security yang memprosesnya |
| `permitAll()` | Halaman login dan URL pemrosesnya boleh dibuka siapa saja. Tanpa ini, pengguna yang belum login tidak bisa membuka halaman login |
| `dispatcherTypeMatchers(...)` | Lihat peringatan di bawah |

:::danger Jebakan: halaman login mengalihkan ke dirinya sendiri
Jika Anda memakai `anyRequest().authenticated()` saja, halaman login kustom tidak pernah tampil. Pada percobaan, `GET /tampilkan-login` menghasilkan HTTP 302 dengan `Location: /tampilkan-login`, yaitu **pengalihan tanpa akhir**.

Penyebabnya: pada Spring Security versi baru, aturan otorisasi berlaku untuk **semua jenis dispatch**, termasuk **FORWARD**. Controller mengembalikan nama view, lalu Spring meneruskan (*forward*) ke `/WEB-INF/view/login-polos.jsp`, dan **forward itu ikut diperiksa**. Pengguna yang belum login ditolak, lalu dialihkan lagi ke halaman login.

Perbaikannya adalah baris pertama pada konfigurasi di atas: izinkan dispatch `FORWARD` dan `ERROR`. Pada percobaan, hanya dengan izin tersebut halaman tampil dan login berjalan. Kursus lama tidak mengalami ini karena versi Spring Security-nya masih memeriksa request awal saja.
:::

Itulah alasan `permitAll()` pada `formLogin` saja tidak cukup untuk aplikasi berbasis JSP.

## 2️⃣ Controller

```java title="controller/LoginController.java"
package com.timposulabs.keamanan.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class LoginController {

    @GetMapping("/tampilkan-login")
    public String tampilkanHalamanLogin() {
        return "login-polos";
    }
}
```

Ini Spring MVC biasa. Alamat `/tampilkan-login` harus **sama persis** dengan `loginPage(...)` pada konfigurasi. Nama view `login-polos` berarti `login-polos.jsp`.

## 3️⃣ Halaman Login

```html title="webapp/WEB-INF/view/login-polos.jsp"
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form" %>
<!DOCTYPE html>
<html>
<head>
    <title>Halaman Login Kustom</title>
</head>
<body>
    <h3>Halaman Login Kustom</h3>

    <form:form action="${pageContext.request.contextPath}/proses-login" method="POST">

        <c:if test="${param.error != null}">
            <i style="color:red">Maaf, nama pengguna atau password salah.</i>
        </c:if>

        <p>
            Nama pengguna: <input type="text" name="username" />
        </p>
        <p>
            Password: <input type="password" name="password" />
        </p>

        <input type="submit" value="Login" />
    </form:form>
</body>
</html>
```

Hal yang **harus** tepat:

| Bagian | Aturan |
| --- | --- |
| `action` | Sama dengan `loginProcessingUrl`: `/proses-login` |
| `method` | `POST` |
| Kolom pengguna | Bernama persis `username` |
| Kolom password | Bernama persis `password` |
| Tag `form:form` | Menambahkan **token CSRF** secara otomatis. Dibahas pada [bab CSRF](/spring/springframework/spring-security/csrf) |

`${pageContext.request.contextPath}` menghasilkan *context path* aplikasi, sehingga alamat tetap benar jika aplikasi dipasang di bawah path tertentu.

## 4️⃣ Pesan Galat

Jika login gagal, Spring Security mengarahkan pengguna kembali ke halaman login dan menambahkan **parameter `error`** pada URL, yaitu `/tampilkan-login?error`. Halaman kita memeriksa parameter itu:

```html
<c:if test="${param.error != null}">
    <i style="color:red">Maaf, nama pengguna atau password salah.</i>
</c:if>
```

Pada kursus, halaman bawaan Spring menampilkan galat sendiri. Pada halaman kustom, **kita yang harus menulisnya**.

## ▶️ Uji

| Percobaan | Hasil |
| --- | --- |
| `GET /` tanpa login | 302 ke `/tampilkan-login` |
| Halaman login | Memuat kolom `username`, `password`, dan `_csrf` tersembunyi |
| Login `john` dengan password salah | 302 ke `/tampilkan-login?error`, pesan galat tampil |
| Login `john` dengan `test123` | 302 ke `/`, beranda tampil |
