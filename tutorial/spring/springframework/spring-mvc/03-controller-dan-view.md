---
sidebar_position: 3
title: 'Controller dan View'
---

## 🎮 Controller

```java title="controller/BerandaController.java"
package com.timposulabs.springmvc.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class BerandaController {

    @GetMapping("/")
    public String beranda() {
        return "beranda";
    }
}
```

| Bagian | Fungsi |
| --- | --- |
| `@Controller` | Bentuk khusus `@Component`, sehingga ikut ditemukan component scanning |
| `@GetMapping("/")` | Memetakan request `GET /` ke method ini |
| `return "beranda"` | **Nama view**, bukan isi halaman |

Nama method bebas. Yang menentukan adalah anotasi mapping.

:::note
Tutorial lama sering memakai `@RequestMapping` tanpa menyebut metode HTTP, yang berarti menerima **semua** metode. Gunakan `@GetMapping` atau `@PostMapping` agar jelas.
:::

## 🖼️ View

Buat `src/main/webapp/WEB-INF/views/beranda.jsp`:

```html title="views/beranda.jsp"
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html>
<head>
    <title>Pelatihan Timposu</title>
</head>
<body>
    <h1>Selamat datang di Pelatihan Timposu</h1>
</body>
</html>
```

Baris pertama memastikan halaman dikirim dengan UTF-8.

## ▶️ Jalankan

Jalankan `mvn jetty:run`, lalu buka `http://localhost:8080/`. Judul "Selamat datang di Pelatihan Timposu" tampil.

## 🧩 Isi Controller Lebih Fleksibel

Method controller bisa menerima beragam parameter, misalnya `Model`, data request, atau object hasil form. Bentuk-bentuk tersebut dipakai pada bab selanjutnya.
