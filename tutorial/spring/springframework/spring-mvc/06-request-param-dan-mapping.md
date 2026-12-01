---
sidebar_position: 6
title: '@RequestParam dan Request Mapping'
---

## 🎯 @RequestParam

Daripada mengambil sendiri dari `HttpServletRequest`, biarkan Spring **mengikat** parameter request ke parameter method.

## 📂 Mapping di Level Class

Awalan yang sama bisa ditulis sekali pada class. Mapping method menjadi **relatif** terhadapnya.

```java title="controller/SapaController.java"
package com.timposulabs.springmvc.controller;

import java.util.Locale;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
@RequestMapping("/sapa")
public class SapaController {

    @GetMapping("/form")
    public String tampilkanForm() {
        return "sapa-form";
    }

    @GetMapping("/hasil")
    public String tampilkanHasil(@RequestParam("nama") String nama, Model model) {
        model.addAttribute("pesan", "HALO, " + nama.toUpperCase(Locale.ROOT));
        return "sapa-hasil";
    }
}
```

Alamatnya tetap `/sapa/form` dan `/sapa/hasil`. View tidak perlu diubah.

## ❓ Jika Parameter Tidak Dikirim

`@RequestParam` bersifat **wajib** secara bawaan. Membuka `/sapa/hasil` tanpa `nama` menghasilkan **`400 Bad Request`**.

Untuk menyediakan nilai pengganti:

```java
@RequestParam(name = "nama", defaultValue = "Tamu") String nama
```

Dengan itu, `/sapa/hasil` tanpa parameter menampilkan `HALO, TAMU`. Tersedia juga `required = false`, yang menghasilkan `null` jika parameter tidak ada.

## 💥 Mapping Bentrok

Dua method yang memakai metode HTTP dan alamat **yang sama persis** tidak diperbolehkan. Percobaan dengan menambahkan controller lain yang juga memetakan `GET /sapa/form` membuat aplikasi gagal start dengan pesan yang memuat:

```text
Ambiguous mapping
```

Pesan lengkapnya menyebut method mana yang sudah memakai alamat tersebut. Perbaiki dengan mengubah salah satu alamat, misalnya dengan awalan di level class.

:::tip
Kelompokkan satu controller untuk satu urusan, dengan satu awalan: `/sapa`, `/peserta`, dan seterusnya.
:::
