---
sidebar_position: 6
title: 'Logout'
---

Pengguna menekan tombol **Logout**, sesinya dihapus, dan ia dikembalikan ke halaman login dengan pesan "Anda sudah logout".

## 🛠️ Langkah

1. Tambahkan dukungan logout pada konfigurasi keamanan.
2. Tambahkan tombol logout pada halaman.
3. Tampilkan pesan logout pada halaman login.

## 1️⃣ Konfigurasi

```java title="config/KeamananConfig.java"
http
        .authorizeHttpRequests(...)
        .formLogin(...)
        .logout(logout -> logout.permitAll());
```

Konfigurasi ini membuka URL logout bawaan, yaitu **`/logout`**. URL itu ditangani oleh filter Spring Security, jadi **tidak ada kode yang harus Anda tulis**.

## 2️⃣ Tombol Logout

Data dikirim ke `/logout` dengan metode **POST**:

```html title="webapp/WEB-INF/view/beranda.jsp"
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form" %>

<form:form action="${pageContext.request.contextPath}/logout" method="POST">
    <input type="submit" value="Logout" />
</form:form>
```

Tag `form:form` penting: ia menambahkan **token CSRF** yang dibutuhkan logout. Bab [CSRF](/spring/springframework/spring-security/csrf) menjelaskan alasannya.

## 3️⃣ Pesan Logout

Setelah logout, Spring Security mengarahkan ke halaman login dengan parameter `logout`. Kita memeriksanya seperti memeriksa `error`:

```html title="webapp/WEB-INF/view/login-polos.jsp"
<c:if test="${param.logout != null}">
    <i style="color:green">Anda sudah logout.</i>
</c:if>
```

Pada halaman Bootstrap, bagian ini sudah ada pada [bab sebelumnya](/spring/springframework/spring-security/login-bootstrap).

## ▶️ Hasil Percobaan

| Percobaan | Hasil |
| --- | --- |
| Setelah login, `POST /logout` dengan token CSRF | 302 ke `/tampilkan-login?logout` |
| `GET /` setelah logout | 302 ke halaman login: sesi sudah berakhir |
| Halaman `/tampilkan-login?logout` | Memuat pesan "Anda sudah logout" |
| `POST /logout` **tanpa** token CSRF | 403 (akses ditolak) |
| `GET /logout` | 404: **tidak ada** halaman logout untuk GET |

Logout **wajib POST** dan membawa token CSRF. Jika logout bisa dipicu lewat GET, tautan atau gambar di situs lain dapat mengeluarkan pengguna tanpa sepengetahuannya.

:::note Halaman konfirmasi logout
Jika Anda memakai halaman login **bawaan** Spring, `GET /logout` menampilkan halaman konfirmasi logout buatan Spring. Pada percobaan di bab keamanan dasar, `GET /logout` memang menjawab HTTP 200. Dengan halaman login kustom, halaman konfirmasi itu tidak dibuat, sehingga jawabannya 404.
:::
