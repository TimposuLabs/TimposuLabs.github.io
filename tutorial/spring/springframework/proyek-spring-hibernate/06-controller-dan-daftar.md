---
sidebar_position: 6
title: 'Controller dan Halaman Daftar'
---

## 🎮 Controller

Mulai dengan satu method untuk menampilkan daftar:

```java title="controller/PesertaController.java"
package com.timposulabs.pelatihan.controller;

import com.timposulabs.pelatihan.service.PesertaService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/peserta")
public class PesertaController {

    private final PesertaService pesertaService;

    public PesertaController(PesertaService pesertaService) {
        this.pesertaService = pesertaService;
    }

    @GetMapping("/daftar")
    public String daftar(Model model) {
        model.addAttribute("daftarPeserta", pesertaService.cariSemua());
        return "daftar-peserta";
    }
}
```

| Anotasi | Fungsi |
| --- | --- |
| `@RequestMapping("/peserta")` | Awalan untuk semua alamat di controller ini |
| `@GetMapping("/daftar")` | Method ini menangani `GET /peserta/daftar` |

Kursus lama menulis `@RequestMapping(value = "/list", method = RequestMethod.GET)`. `@GetMapping` dan `@PostMapping` adalah singkatan yang lebih ringkas dan membatasi metode HTTP-nya.

Controller menyuntikkan **service**, bukan DAO. Controller tidak tahu bahwa di bawahnya ada Hibernate.

## 🖼️ Halaman Daftar

```html title="webapp/WEB-INF/views/daftar-peserta.jsp"
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<!DOCTYPE html>
<html>
<head>
    <title>Daftar Peserta</title>
    <link rel="stylesheet" href="<c:url value='/resources/css/style.css'/>">
</head>
<body>
    <div class="wadah">
        <h1>Daftar Peserta</h1>

        <table>
            <tr>
                <th>Nama Depan</th>
                <th>Nama Belakang</th>
                <th>Email</th>
            </tr>
            <c:forEach var="p" items="${daftarPeserta}">
                <tr>
                    <td><c:out value="${p.namaDepan}"/></td>
                    <td><c:out value="${p.namaBelakang}"/></td>
                    <td><c:out value="${p.email}"/></td>
                </tr>
            </c:forEach>
        </table>
    </div>
</body>
</html>
```

`<c:forEach>` mengulang setiap `Peserta` dalam daftar, dan `<c:out>` men-*escape* nilainya. Pada percobaan, nama `<b>x</b>` tampil sebagai teks, bukan menjadi cetak tebal. Data dari database tetap harus di-escape.

## 🎨 CSS

```css title="webapp/resources/css/style.css"
body {
    font-family: Arial, sans-serif;
    background: #f4f6f8;
    margin: 0;
}

.wadah {
    max-width: 720px;
    margin: 40px auto;
    padding: 24px;
    background: #fff;
    border-radius: 8px;
}

table {
    width: 100%;
    margin-top: 16px;
    border-collapse: collapse;
}

th, td {
    padding: 8px;
    border-bottom: 1px solid #ddd;
    text-align: left;
}

th {
    background: #2d6cdf;
    color: #fff;
}

label {
    display: block;
    margin-top: 12px;
}

input[type=text] {
    width: 100%;
    padding: 6px;
    box-sizing: border-box;
}

.tombol {
    display: inline-block;
    margin-top: 12px;
    padding: 8px 16px;
    background: #2d6cdf;
    color: #fff;
    border: 0;
    border-radius: 4px;
    text-decoration: none;
    cursor: pointer;
}

.sebaris {
    display: inline;
}

.tautan {
    border: 0;
    background: none;
    padding: 0;
    color: #2d6cdf;
    text-decoration: underline;
    cursor: pointer;
    font: inherit;
}
```

Alamatnya ditulis dengan `<c:url>`, sehingga tetap benar jika aplikasi dipasang di bawah *context path*. File ini disajikan lewat `addResourceHandlers` yang sudah dikonfigurasi.

## ▶️ Menjalankan

```bash
mvn jetty:run
```

Buka `http://localhost:8080/`. Alamat itu dialihkan ke `/peserta/daftar`, dan tabel berisi data dari database tampil. Pada terminal terlihat SQL dari Hibernate:

```text title="Output terminal"
Hibernate: select p1_0.id,p1_0.email,p1_0.nama_belakang,p1_0.nama_depan from peserta p1_0 order by p1_0.nama_belakang,p1_0.nama_depan
```

Urutan barisnya mengikuti `order by` pada query: nama belakang, lalu nama depan.

:::note Peringatan di terminal
Saat Jetty berjalan, Anda mungkin melihat banyak peringatan `scanned from multiple locations` tentang class `org.eclipse.tags.shaded...`. Peringatan itu berasal dari dua JAR JSTL yang memuat class yang sama. Pada percobaan, aplikasi tetap berjalan normal.
:::

Jika tabel kosong atau halaman error, lihat [troubleshooting](/spring/springframework/proyek-spring-hibernate/ringkasan).
