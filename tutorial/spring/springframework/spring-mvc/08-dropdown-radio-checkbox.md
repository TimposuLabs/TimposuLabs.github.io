---
sidebar_position: 8
title: 'Dropdown, Radio Button, dan Checkbox'
---

Kita tambahkan **kota** (dropdown), **tingkat** (radio button), dan **minat** (checkbox, bisa lebih dari satu).

## 👤 Property Baru

```java title="model/Peserta.java"
package com.timposulabs.springmvc.model;

import java.util.ArrayList;
import java.util.List;

public class Peserta {

    private String nama;
    private String email;
    private boolean terverifikasi;
    private String kota;
    private String tingkat;
    private List<String> minat = new ArrayList<>();

    public String getNama() {
        return nama;
    }

    public void setNama(String nama) {
        this.nama = nama;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public boolean isTerverifikasi() {
        return terverifikasi;
    }

    public void setTerverifikasi(boolean terverifikasi) {
        this.terverifikasi = terverifikasi;
    }

    public String getKota() {
        return kota;
    }

    public void setKota(String kota) {
        this.kota = kota;
    }

    public String getTingkat() {
        return tingkat;
    }

    public void setTingkat(String tingkat) {
        this.tingkat = tingkat;
    }

    public List<String> getMinat() {
        return minat;
    }

    public void setMinat(List<String> minat) {
        this.minat = minat;
    }
}
```

Checkbox bisa dipilih lebih dari satu, sehingga property-nya berupa **kumpulan**.

## 🎮 Sediakan Pilihan di Controller

Method beranotasi `@ModelAttribute` **dipanggil sebelum** method request di controller yang sama, dan hasilnya masuk ke model.

```java title="controller/PesertaController.java"
package com.timposulabs.springmvc.controller;

import com.timposulabs.springmvc.model.Peserta;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.InitBinder;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/peserta")
public class PesertaController {

    @InitBinder("peserta")
    public void aturBinding(WebDataBinder binder) {
        binder.setAllowedFields("nama", "email", "kota", "tingkat", "minat");
    }

    @ModelAttribute("daftarKota")
    public Map<String, String> daftarKota() {
        Map<String, String> kota = new LinkedHashMap<>();
        kota.put("BGR", "Bogor");
        kota.put("BDG", "Bandung");
        kota.put("JKT", "Jakarta");
        return kota;
    }

    @ModelAttribute("daftarTingkat")
    public List<String> daftarTingkat() {
        return List.of("Pemula", "Menengah", "Lanjut");
    }

    @ModelAttribute("daftarMinat")
    public List<String> daftarMinat() {
        return List.of("Backend", "Frontend", "DevOps");
    }

    @GetMapping("/form")
    public String tampilkanForm(Model model) {
        model.addAttribute("peserta", new Peserta());
        return "peserta-form";
    }

    @PostMapping("/proses")
    public String proses(@ModelAttribute("peserta") Peserta peserta) {
        return "peserta-konfirmasi";
    }
}
```

`LinkedHashMap` menjaga urutan. **Key** dikirim sebagai nilai (`BGR`), sedangkan **value** ditampilkan (`Bogor`).

## 🏷️ Form

```html title="views/peserta-form.jsp"
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form" %>
<!DOCTYPE html>
<html>
<head><title>Pendaftaran</title></head>
<body>
    <c:url var="aksi" value="/peserta/proses"/>
    <form:form action="${aksi}" modelAttribute="peserta" method="post">
        Nama: <form:input path="nama"/>
        <br>
        Email: <form:input path="email"/>
        <br>
        Kota:
        <form:select path="kota">
            <form:options items="${daftarKota}"/>
        </form:select>
        <br>
        Tingkat: <form:radiobuttons path="tingkat" items="${daftarTingkat}"/>
        <br>
        Minat: <form:checkboxes path="minat" items="${daftarMinat}"/>
        <br>
        <button type="submit">Daftar</button>
    </form:form>
</body>
</html>
```

| Tag | Hasil |
| --- | --- |
| `form:select` dengan `form:options` | Dropdown |
| `form:radiobuttons` | Satu radio button per item |
| `form:checkboxes` | Satu checkbox per item |

Versi tunggal, yaitu `form:option`, `form:radiobutton`, dan `form:checkbox`, dipakai jika pilihannya ingin ditulis satu per satu di JSP.

## ✅ Konfirmasi

```html title="views/peserta-konfirmasi.jsp"
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<!DOCTYPE html>
<html>
<head><title>Konfirmasi</title></head>
<body>
    <h1>Pendaftaran diterima</h1>
    <p>Nama: <c:out value="${peserta.nama}"/></p>
    <p>Email: <c:out value="${peserta.email}"/></p>
    <p>Kota: <c:out value="${daftarKota[peserta.kota]}"/></p>
    <p>Tingkat: <c:out value="${peserta.tingkat}"/></p>
    <ul>
        <c:forEach var="item" items="${peserta.minat}">
            <li><c:out value="${item}"/></li>
        </c:forEach>
    </ul>
    <p>Terverifikasi: ${peserta.terverifikasi}</p>
</body>
</html>
```

:::warning
Pilihan di dropdown **tidak membatasi** apa yang bisa dikirim. Request buatan sendiri bisa mengirim nilai lain. Jika nilainya penting, **periksa di server** bahwa nilai tersebut termasuk pilihan yang sah.
:::
