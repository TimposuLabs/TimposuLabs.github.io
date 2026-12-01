---
sidebar_position: 9
title: 'Validasi Form'
---

**Jakarta Bean Validation** adalah spesifikasi standar untuk menyatakan aturan validasi lewat anotasi. Implementasi yang dipakai di sini adalah **Hibernate Validator**. Namanya mengandung "Hibernate", tetapi tidak membutuhkan database.

## 📦 Dependency

Tambahkan ke `<dependencies>` pada `pom.xml`:

```xml
<dependency>
    <groupId>org.hibernate.validator</groupId>
    <artifactId>hibernate-validator</artifactId>
    <version>9.2.0.Final</version>
</dependency>
```

`@EnableWebMvc` otomatis memakai validator yang ditemukan.

:::warning
Tutorial Spring 5 memakai Hibernate Validator 6.x dengan package `javax.validation`. Spring 7 memakai **`jakarta.validation`**.
:::

## 📏 Aturan pada Class

Tambahkan **import** dan anotasi pada field `nama` di `Peserta`. Bagian lain tidak berubah.

```java
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
```

```java
@NotBlank(message = "Nama wajib diisi")
@Size(max = 50, message = "Nama maksimal 50 karakter")
private String nama;
```

## 🎮 Periksa di Controller

Ganti method `proses`:

```java
@PostMapping("/proses")
public String proses(@Valid @ModelAttribute("peserta") Peserta peserta,
        BindingResult hasil) {
    if (hasil.hasErrors()) {
        return "peserta-form";
    }
    return "peserta-konfirmasi";
}
```

Tambahkan import `jakarta.validation.Valid` dan `org.springframework.validation.BindingResult`.

* `@Valid` menjalankan aturan validasi.
* `BindingResult` menampung hasilnya.

:::danger Urutan parameter
`BindingResult` harus ditulis **tepat setelah** object yang divalidasi. Pada percobaan dengan parameter lain di antaranya, request yang tidak valid langsung dijawab **`400`**, dan form dengan pesan error tidak pernah tampil.
:::

## 💬 Tampilkan Pesan

Pada `peserta-form.jsp`, ganti baris Nama:

```html
Nama: <form:input path="nama"/> <form:errors path="nama" cssStyle="color:red"/>
```

Karena controller memakai method `@ModelAttribute` untuk daftar pilihan, dropdown dan checkbox tetap terisi saat form ditampilkan ulang.

## 🕳️ Jebakan Spasi

Banyak tutorial memakai pasangan `@NotNull` dan `@Size(min = 1)` untuk field wajib. Pada percobaan, nama berisi **tiga spasi saja lolos** dari aturan tersebut: nilainya tidak `null` dan panjangnya lebih dari 1.

**`@NotBlank`** menolak `null`, teks kosong, dan teks yang hanya berisi spasi.

## ✂️ Memangkas Spasi

`@NotBlank` hanya **memeriksa**, tidak mengubah nilai. Untuk membuang spasi di awal dan akhir input, daftarkan `StringTrimmerEditor` di method `@InitBinder`:

```java
@InitBinder("peserta")
public void aturBinding(WebDataBinder binder) {
    binder.setAllowedFields("nama", "email", "kota", "tingkat", "minat");
    binder.registerCustomEditor(String.class, new StringTrimmerEditor(true));
}
```

Import-nya `org.springframework.beans.propertyeditors.StringTrimmerEditor`. Argumen `true` mengubah teks kosong menjadi **`null`**. Method `@InitBinder` ini dipanggil sebelum data di-bind.

:::note
Pemangkasan berlaku untuk **semua** field `String` yang di-bind lewat binder tersebut. Jangan memakainya jika ada field yang spasinya bermakna, misalnya password.
:::

:::info
Validasi di browser, misalnya atribut `required`, hanya membantu pengguna. **Validasi di server tetap wajib**, karena request bisa dikirim tanpa melalui form.
:::
