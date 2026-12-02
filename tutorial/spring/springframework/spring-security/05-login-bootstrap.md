---
sidebar_position: 5
title: 'Halaman Login dengan Bootstrap'
---

Halaman login polos berfungsi, tetapi tampilannya seadanya. Kita percantik dengan **Bootstrap CSS**, tanpa mengubah cara kerjanya.

## 🛠️ Langkah

1. Siapkan halaman login baru berbasis Bootstrap.
2. Pastikan formulirnya menunjuk ke URL pemrosesan Spring Security.
3. Tambahkan pesan galat dan logout.

Intinya: tampilan berubah, tetapi **aturannya sama**. Form tetap `POST` ke `/proses-login` dengan kolom `username` dan `password`.

## 🎨 Halaman

```html title="webapp/WEB-INF/view/login-bootstrap.jsp"
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form" %>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Login</title>

    <link rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
    <link rel="stylesheet" href="${pageContext.request.contextPath}/resources/css/login.css">
</head>
<body>
    <div class="card kartu-login">
        <div class="card-body">
            <h4 class="card-title text-center mb-4">Silakan Login</h4>

            <form:form action="${pageContext.request.contextPath}/proses-login" method="POST">

                <c:if test="${param.error != null}">
                    <div class="alert alert-danger" role="alert">
                        Nama pengguna atau password salah.
                    </div>
                </c:if>

                <c:if test="${param.logout != null}">
                    <div class="alert alert-success" role="alert">
                        Anda sudah logout.
                    </div>
                </c:if>

                <div class="mb-3">
                    <input type="text" name="username" class="form-control" placeholder="Nama pengguna">
                </div>
                <div class="mb-3">
                    <input type="password" name="password" class="form-control" placeholder="Password">
                </div>

                <button type="submit" class="btn btn-primary w-100">Login</button>
            </form:form>
        </div>
    </div>
</body>
</html>
```

Ubah controller agar mengembalikan view ini:

```java title="controller/LoginController.java"
@GetMapping("/tampilkan-login")
public String tampilkanHalamanLogin() {
    return "login-bootstrap";
}
```

Halaman ini memuat Bootstrap dari CDN, sehingga browser butuh akses internet. Pesan galat dan logout memakai komponen `alert` Bootstrap. Pesan logout dijelaskan pada [bab berikutnya](/spring/springframework/spring-security/logout).

## 📄 CSS Lokal

Bagaimana jika Anda ingin file CSS sendiri, bukan dari CDN? Buat file di folder web:

```css title="webapp/resources/css/login.css"
body {
    background: #f4f6f8;
}

.kartu-login {
    max-width: 420px;
    margin: 80px auto;
}
```

Lalu sajikan lewat `WebConfig`:

```java title="config/WebConfig.java"
@Override
public void addResourceHandlers(ResourceHandlerRegistry registry) {
    registry.addResourceHandler("/resources/**").addResourceLocations("/resources/");
}
```

Tambahkan import `ResourceHandlerRegistry`. Halaman memuatnya dengan `<link rel="stylesheet" href="${pageContext.request.contextPath}/resources/css/login.css">`.

### Jebakan: CSS Ikut Diblokir

Pengguna yang belum login membuka halaman login. Browser lalu meminta file CSS, dan **permintaan itu juga diperiksa Spring Security**. Pada percobaan, `GET /resources/css/login.css` tanpa login menghasilkan **302 ke halaman login**, sehingga CSS tidak pernah termuat.

Izinkan folder resource:

```java title="config/KeamananConfig.java"
.authorizeHttpRequests(auth -> auth
        .dispatcherTypeMatchers(DispatcherType.FORWARD, DispatcherType.ERROR).permitAll()
        .requestMatchers("/resources/**").permitAll()
        .anyRequest().authenticated())
```

Setelah itu permintaan CSS tanpa login menghasilkan HTTP 200. Aturan yang lebih khusus ditulis **lebih dulu**, dan `anyRequest()` selalu terakhir.
