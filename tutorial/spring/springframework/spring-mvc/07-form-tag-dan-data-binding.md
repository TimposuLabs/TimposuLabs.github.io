---
sidebar_position: 7
title: 'Form Tag dan Data Binding'
---

Membaca field satu per satu cepat merepotkan. **Data binding** membuat Spring mengisi **sebuah object** dari form.

## 👤 Model Peserta

```java title="model/Peserta.java"
package com.timposulabs.springmvc.model;

public class Peserta {

    private String nama;
    private String email;
    private boolean terverifikasi;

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
}
```

Field `terverifikasi` seharusnya **hanya diatur oleh petugas**, bukan pengisi form. Field ini penting untuk bagian keamanan di bawah.

## 🎮 Controller

```java title="controller/PesertaController.java"
package com.timposulabs.springmvc.controller;

import com.timposulabs.springmvc.model.Peserta;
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
        binder.setAllowedFields("nama", "email");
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

## 🏷️ Form dengan Spring Tag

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
        <button type="submit">Daftar</button>
    </form:form>
</body>
</html>
```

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
    <p>Terverifikasi: ${peserta.terverifikasi}</p>
</body>
</html>
```

`terverifikasi` bertipe `boolean`, sehingga nilainya hanya `true` atau `false` dan tidak berisi teks bebas.

## 🔗 Cara Kerjanya

| Saat | Yang dilakukan Spring |
| --- | --- |
| Form ditampilkan | `path="nama"` membaca `getNama()` untuk mengisi kotak input |
| Form dikirim | Membuat object `Peserta` dan memanggil `setNama(...)` |

Nama `modelAttribute="peserta"` harus sama dengan nama pada `addAttribute` dan `@ModelAttribute`.

Pada percobaan, `<form:input>` **melakukan escaping** pada nilai yang ditampilkannya kembali. Itu hanya berlaku untuk tag form, **bukan** untuk `${...}` biasa.

Jika `path` salah ketik, misalnya `namma`, halaman gagal ditampilkan dengan error property yang tidak bisa dibaca.

## 🛡️ Batasi Field yang Boleh Diisi

Data binding mencocokkan **nama parameter** dengan setter. Pengirim request tidak dibatasi pada field yang ada di form.

Pada percobaan **tanpa** `@InitBinder` di atas, request yang menambahkan `terverifikasi=true` menghasilkan:

```text
Terverifikasi: true
```

Peserta berhasil **memverifikasi dirinya sendiri**. Celah ini disebut **mass assignment**.

Dengan `setAllowedFields("nama", "email")`, hasilnya `Terverifikasi: false`.

:::danger
Selalu batasi field yang boleh di-bind, atau lebih baik lagi, gunakan **class khusus form** yang hanya berisi field yang memang boleh diisi pengguna. Setiap kali menambah input pada form, tambahkan juga namanya di `setAllowedFields`.
:::

:::note
Form ini mengubah data lewat `POST`, tetapi **belum memiliki perlindungan CSRF**. Pada aplikasi sungguhan, gunakan Spring Security. Setelah menyimpan data, pola yang lazim adalah *redirect* agar refresh halaman tidak mengirim ulang form. Contoh ini tidak menyimpan data.
:::
