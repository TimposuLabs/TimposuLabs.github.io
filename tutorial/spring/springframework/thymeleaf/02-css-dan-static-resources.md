---
sidebar_position: 2
title: 'CSS dan Static Resources'
---

## 🎯 Sasaran

Output bab sebelumnya polos. Kita beri gaya: teks **miring** dan berwarna **hijau**, lewat CSS.

Ada dua pilihan menaruh CSS:

* **File lokal** di dalam project.
* **File jarak jauh** (misalnya CDN).

Keduanya dibahas pada bab ini.

## 🗺️ Langkah

1. Buat berkas CSS.
2. Rujuk CSS itu dari template.
3. Terapkan gayanya.

## 1️⃣ Berkas CSS

Spring Boot mencari *static resources* di **`src/main/resources/static`**. Di dalamnya, buat subfolder `css` dan berkas `demo.css`:

```css title="src/main/resources/static/css/demo.css"
.funny {
	font-style: italic;
	color: green;
}
```

Nama subfolder `css` bebas. Selama berada di bawah `static`, Anda boleh memakai `css`, `images`, `js`, atau nama lain.

## 2️⃣ Merujuk CSS dari Template

```html
<link rel="stylesheet" th:href="@{/css/demo.css}" />
```

Perhatikan `@{...}`. Ini ekspresi **link** Thymeleaf. Ia menambahkan **context path** aplikasi di depan alamat, sehingga tautan tetap benar walau aplikasi dipasang di bawah nama tertentu (misalnya `/halo-war` pada [seri deploy WAR](/spring/springboot/springboot-deploy-war)).

## 3️⃣ Menerapkan Gaya

```html title="templates/helloworld.html"
<!DOCTYPE HTML>
<html xmlns:th="http://www.thymeleaf.org">

<head>
	<title>Thymeleaf Demo</title>
	<link rel="stylesheet" th:href="@{/css/demo.css}" />
</head>

<body>
	<p th:text="'Time on the server is ' + ${theDate}" class="funny" />
</body>

</html>
```

`class="funny"` memakai gaya `.funny` dari `demo.css`.

## ▶️ Hasil

Restart aplikasi, lalu:

```bash
curl -s http://localhost:8080/hello | grep -E "link|class"
curl -s -w "[%{http_code} %{content_type}]\n" http://localhost:8080/css/demo.css
```

```text title="Output"
<link rel="stylesheet" href="/css/demo.css" />
<p class="funny" >Time on the server is Wed Dec 02 16:20:00 WITA 2026</p>

.funny {
	font-style: italic;
	color: green;
}
[200 text/css]
```

* Tautan CSS diterjemahkan menjadi `/css/demo.css`.
* Berkas CSS tersaji dengan tipe `text/css`.
* Di browser, tulisan waktu tampil **miring dan hijau**.

Bagian terakhir (tampilan di browser) mengikuti CSS di atas dan tidak diperiksa secara visual pada percobaan. Yang diperiksa adalah HTML hasil dan penyajian berkas CSS.

## 📁 Lokasi Static Resources

Selain `static`, Spring Boot mencari berkas statis di folder berikut, semua di bawah `src/main/resources`, dengan urutan dari atas ke bawah:

| Folder |
| --- |
| `META-INF/resources` |
| `resources` |
| `static` |
| `public` |

Pada proyek nyata, yang paling umum adalah **`static`** atau **`public`**.

## 🅱️ CSS Pihak Ketiga: Bootstrap

Dua cara memakai pustaka seperti Bootstrap:

**1. Instalasi lokal.** Unduh berkas Bootstrap, taruh di `static/css`, lalu rujuk:

```html
<link rel="stylesheet" th:href="@{/css/bootstrap.min.css}" />
```

**2. Dari CDN** (diakses lewat internet). Cukup beri alamat `href` ke CDN:

```html
<link rel="stylesheet"
	href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
```

Pilih mana yang sesuai: lokal lebih mandiri (tidak butuh internet saat dijalankan), CDN lebih ringkas. Bab Bootstrap nanti memakai CDN.

## ✅ Ringkasan

| Hal | Cara |
| --- | --- |
| Lokasi CSS | `src/main/resources/static/css/` |
| Merujuk dari template | `th:href="@{/css/demo.css}"` |
| Menerapkan gaya | `class="namaKelas"` |
| `@{...}` | Ekspresi link, menambahkan context path |
