---
sidebar_position: 7
title: 'Menambah Peserta'
---

Alurnya dua langkah: tampilkan formulir kosong, lalu simpan kiriman formulir.

## 🔘 Tombol Tambah

Di `daftar-peserta.jsp`, tambahkan tautan sebelum tabel:

```html
<a class="tombol" href="<c:url value='/peserta/tambah'/>">Tambah Peserta</a>
```

## 🎮 Dua Method Baru

Tambahkan di `PesertaController`:

```java title="controller/PesertaController.java"
@GetMapping("/tambah")
public String tambah(Model model) {
    model.addAttribute("peserta", new Peserta());
    return "form-peserta";
}

@PostMapping("/simpan")
public String simpan(@ModelAttribute("peserta") Peserta peserta) {
    pesertaService.simpan(peserta);
    return "redirect:/peserta/daftar";
}
```

Tambahkan juga import `Peserta`, `ModelAttribute`, dan `PostMapping`.

| Method | Fungsi |
| --- | --- |
| `tambah` | Mengirim object `Peserta` **kosong** ke formulir. Formulir butuh object untuk dikaitkan |
| `simpan` | Menerima kiriman formulir. Spring membuat object `Peserta` dan mengisinya dari kolom formulir |

## 🧾 Formulir

```html title="webapp/WEB-INF/views/form-peserta.jsp"
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form" %>
<!DOCTYPE html>
<html>
<head>
    <title>Data Peserta</title>
    <link rel="stylesheet" href="<c:url value='/resources/css/style.css'/>">
</head>
<body>
    <div class="wadah">
        <h1>Data Peserta</h1>

        <c:url var="aksi" value="/peserta/simpan"/>
        <form:form action="${aksi}" modelAttribute="peserta" method="post">
            <form:hidden path="id"/>
            <label>Nama depan</label>
            <form:input path="namaDepan"/>
            <label>Nama belakang</label>
            <form:input path="namaBelakang"/>
            <label>Email</label>
            <form:input path="email"/>
            <button type="submit" class="tombol">Simpan</button>
        </form:form>

        <p><a href="<c:url value='/peserta/daftar'/>">&laquo; Kembali ke daftar</a></p>
    </div>
</body>
</html>
```

`<form:hidden path="id"/>` menyimpan `id` di kolom tersembunyi. Untuk peserta baru nilainya kosong, dan Spring mengubahnya menjadi `null`. Pada [bab Mengubah](/spring/springframework/proyek-spring-hibernate/mengubah-peserta), kolom yang sama membawa `id` peserta yang diubah.

## 💾 Yang Terjadi Saat Menyimpan

Pada percobaan, mengirim peserta baru menghasilkan satu SQL:

```text title="Output terminal"
Hibernate: insert into peserta (email,nama_belakang,nama_depan) values (?,?,?)
```

Nomor `id` diberikan oleh MySQL (`AUTO_INCREMENT`).

## 🔄 Mengapa Redirect?

Setelah menyimpan, controller **tidak** langsung menampilkan halaman, melainkan `redirect:/peserta/daftar`. Browser lalu mengirim `GET` baru ke daftar.

Jika controller langsung menampilkan halaman dari request `POST`, tombol *refresh* akan mengirim ulang formulir dan **menyimpan data yang sama dua kali**. Pola ini disebut **Post-Redirect-Get**.
