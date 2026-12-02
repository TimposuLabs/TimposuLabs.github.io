---
sidebar_position: 8
title: 'Menampilkan Pengguna dan Role'
---

Setelah login, kita tahu siapa pengguna dan apa rolenya. Spring Security menyediakan **tag JSP** untuk mengakses informasi itu.

## 🛠️ Langkah

1. Tambahkan dependency tag library Spring Security.
2. Daftarkan tag library pada halaman JSP.
3. Tampilkan nama pengguna.
4. Tampilkan role.

## 1️⃣ Dependency

```xml title="pom.xml"
<dependency>
    <groupId>org.springframework.security</groupId>
    <artifactId>spring-security-taglibs</artifactId>
    <version>7.2.0</version>
</dependency>
```

## 2️⃣ Mendaftarkan Tag Library

Pada JSP, beri awalan `security` dan URI persis seperti ini:

```html
<%@ taglib prefix="security" uri="http://www.springframework.org/security/tags" %>
```

URI harus **tepat sama** agar tag dikenali.

## 3️⃣ Menampilkan Nama Pengguna

```html
Pengguna: <security:authentication property="principal.username" />
```

## 4️⃣ Menampilkan Role

```html
Role: <security:authentication property="principal.authorities" />
```

`principal` adalah pengguna yang sedang login. Properti `authorities` berisi daftar role-nya.

## 🧩 Halaman Beranda

```html title="webapp/WEB-INF/view/beranda.jsp"
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form" %>
<%@ taglib prefix="security" uri="http://www.springframework.org/security/tags" %>
<!DOCTYPE html>
<html>
<head>
    <title>Beranda Perusahaan</title>
</head>
<body>
    <h2>Beranda Perusahaan</h2>
    <hr>
    <p>Selamat datang di beranda perusahaan!</p>

    <p>
        Pengguna: <security:authentication property="principal.username" />
        <br><br>
        Role: <security:authentication property="principal.authorities" />
    </p>

    <hr>

    <form:form action="${pageContext.request.contextPath}/logout" method="POST">
        <input type="submit" value="Logout" />
    </form:form>
</body>
</html>
```

## ▶️ Hasil

Setelah login sebagai `john`, tampil:

```text
Pengguna: john
Role: [ROLE_KARYAWAN]
```

(Pada HTML mentah, tanda kurung dan garis bawah muncul sebagai entitas seperti `&#91;` dan `&#95;`, karena tag meng-*escape* isinya. Browser menampilkannya sebagai teks biasa.)

Perhatikan awalan **`ROLE_`**. Spring menyimpan role `KARYAWAN` yang Anda tulis sebagai `ROLE_KARYAWAN`. Awalan itu relevan pada bab JDBC, ketika role disimpan sebagai teks di database.
