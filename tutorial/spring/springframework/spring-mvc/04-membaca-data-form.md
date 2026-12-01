---
sidebar_position: 4
title: 'Membaca Data Form dengan Aman'
---

Alurnya: tampilkan form, pengguna mengisi nama, lalu tampilkan sapaan.

## 🎮 Dua Method

```java title="controller/SapaController.java"
package com.timposulabs.springmvc.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SapaController {

    @GetMapping("/sapa/form")
    public String tampilkanForm() {
        return "sapa-form";
    }

    @GetMapping("/sapa/hasil")
    public String tampilkanHasil() {
        return "sapa-hasil";
    }
}
```

## 📝 Form HTML

```html title="views/sapa-form.jsp"
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<!DOCTYPE html>
<html>
<head><title>Form Sapa</title></head>
<body>
    <form action="<c:url value='/sapa/hasil'/>" method="get">
        <input type="text" name="nama" placeholder="Nama Anda">
        <button type="submit">Kirim</button>
    </form>
</body>
</html>
```

`<c:url>` menambahkan *context path* aplikasi ke alamat, sehingga tautan tetap benar jika aplikasi dipasang di sub-path.

:::note
URI tag JSTL pada versi Jakarta adalah `jakarta.tags.core`. Tutorial lama memakai URI `http://java.sun.com/jsp/jstl/core`.
:::

## 🚨 Cara yang Berbahaya

Banyak contoh menampilkan nilai form seperti ini:

```
Halo, ${param.nama}
```

`param.nama` mengambil parameter request bernama `nama`. Masalahnya, `${...}` pada JSP **tidak melakukan escaping**. Pada percobaan, alamat berikut:

```
/sapa/hasil?nama=<script>alert(1)</script>
```

membuat halaman memuat tag `<script>` **apa adanya**, sehingga browser akan menjalankannya. Ini adalah celah **Cross-Site Scripting (XSS)**: seseorang bisa mengirim tautan berisi skrip kepada pengguna lain.

## ✅ Cara yang Aman

```html title="views/sapa-hasil.jsp"
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<!DOCTYPE html>
<html>
<head><title>Sapaan</title></head>
<body>
    <h1>Halo, <c:out value="${param.nama}"/></h1>
</body>
</html>
```

`<c:out>` mengubah karakter khusus HTML, misalnya `<` menjadi `&lt;`, sehingga tampil sebagai **teks**.

:::danger
**Setiap data yang berasal dari pengguna** harus di-escape saat ditampilkan, termasuk data yang sudah disimpan di database. `<c:out>` cocok untuk teks di dalam HTML. Menyisipkan data ke dalam JavaScript, CSS, atau URL membutuhkan penanganan lain, dan sebaiknya dihindari.
:::

## ▶️ Coba

Buka `http://localhost:8080/sapa/form`, isi nama, lalu kirim. Perhatikan alamatnya menjadi `/sapa/hasil?nama=...`, karena form memakai `GET`.
