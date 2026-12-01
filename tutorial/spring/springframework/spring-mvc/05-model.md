---
sidebar_position: 5
title: 'Mengirim Data lewat Model'
---

Pada bab sebelumnya, view membaca parameter request langsung. Bagaimana jika datanya perlu **diolah dulu** oleh controller? Gunakan **model**.

**Model** adalah wadah pasangan **nama dan nilai** yang dikirim ke view.

## 🔠 Contoh: Sapaan Huruf Besar

```java title="controller/SapaController.java"
package com.timposulabs.springmvc.controller;

import jakarta.servlet.http.HttpServletRequest;
import java.util.Locale;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SapaController {

    @GetMapping("/sapa/form")
    public String tampilkanForm() {
        return "sapa-form";
    }

    @GetMapping("/sapa/hasil")
    public String tampilkanHasil(HttpServletRequest request, Model model) {
        String nama = request.getParameter("nama");
        if (nama == null) {
            nama = "";
        }
        model.addAttribute("pesan", "HALO, " + nama.toUpperCase(Locale.ROOT));
        return "sapa-hasil";
    }
}
```

* Spring mengisi parameter `HttpServletRequest` dan `Model` secara otomatis.
* `addAttribute("pesan", ...)` menaruh data dengan nama `pesan`.
* Pengecekan `null` diperlukan, karena orang bisa membuka alamatnya tanpa parameter.

## 🖼️ Baca di View

```html title="views/sapa-hasil.jsp"
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<!DOCTYPE html>
<html>
<head><title>Sapaan</title></head>
<body>
    <h1><c:out value="${pesan}"/></h1>
</body>
</html>
```

Nama `pesan` pada view harus sama dengan nama di `addAttribute`. Anda bisa menambahkan sebanyak mungkin atribut.

:::warning
Data dari model **juga harus di-escape**. Pada percobaan, `${...}` yang membaca nilai model berisi tag HTML mencetaknya apa adanya. Isi model di contoh ini berasal dari pengguna, jadi `<c:out>` tetap wajib.
:::
