---
sidebar_position: 4
title: 'Thymeleaf dan Bootstrap'
---

## 🎯 Sasaran

Tabel bab sebelumnya berfungsi, tetapi polos. Kita percantik dengan **Bootstrap**, kerangka CSS populer.

## 🗺️ Langkah

1. Ambil tautan berkas Bootstrap jarak jauh.
2. Tambahkan tautan itu pada template.
3. Terapkan kelas CSS Bootstrap.

## 1️⃣ Mengambil Tautan Bootstrap

Kunjungi [getbootstrap.com](https://getbootstrap.com/) dan buka bagian *Get started*. Di sana tersedia *starter template* berisi tag `meta` dan tautan CSS. Tag `meta viewport` membuat halaman **responsif** (menyesuaikan lebar layar).

Nomor versi bergantung pada saat Anda membacanya. Pada seri ini dipakai **Bootstrap 5.3.3** lewat CDN jsDelivr.

## 2️⃣ Menambahkan pada Template

Letakkan pada bagian `head`:

```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">

<link rel="stylesheet"
	href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
```

## 3️⃣ Menerapkan Gaya

```html title="templates/list-employees.html"
<!DOCTYPE HTML>
<html xmlns:th="http://www.thymeleaf.org">

<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>Employee Directory</title>

	<link rel="stylesheet"
		href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
</head>

<body>

	<div class="container">

		<h3>Employee Directory</h3>
		<hr>

		<table class="table table-bordered table-striped">
			<thead class="table-dark">
				<tr>
					<th>First name</th>
					<th>Last name</th>
					<th>Email</th>
				</tr>
			</thead>

			<tbody>
				<tr th:each="tempEmployee : ${employees}">
					<td th:text="${tempEmployee.firstName}" />
					<td th:text="${tempEmployee.lastName}" />
					<td th:text="${tempEmployee.email}" />
				</tr>
			</tbody>
		</table>

	</div>

</body>

</html>
```

Perubahannya:

| Perubahan | Fungsi |
| --- | --- |
| `<div class="container">` membungkus seluruh isi | Memberi margin dan lebar yang rapi |
| `border="1"` diganti `class="table table-bordered table-striped"` | Tabel bergaya Bootstrap, bergaris tepi, dan baris berselang-seling |
| `<thead class="table-dark">` | Kepala tabel berwarna gelap |

:::info Beda dari kursus: Bootstrap 4 dan 5
Kursus memakai Bootstrap 4, dengan kelas `thead-dark` untuk kepala gelap. Pada **Bootstrap 5**, namanya `table-dark`. Jika Anda memakai versi lain, sesuaikan nama kelasnya dengan dokumentasi Bootstrap versi itu.
:::

## ▶️ Hasil

```bash
curl -s http://localhost:8080/employees/list | head -12
```

```html title="Output (bagian atas)"
<!DOCTYPE HTML>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Employee Directory</title>
<link rel="stylesheet"
href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
</head>
<body>
<div class="container">
<h3>Employee Directory</h3>
```

HTML hasil memuat tautan Bootstrap dan kelas-kelasnya. Karena Bootstrap diambil lewat internet (CDN), perubahan tampilannya hanya terlihat di browser yang tersambung ke internet. **Tampilan visualnya tidak diperiksa** pada percobaan. Yang diperiksa adalah HTML yang dihasilkan.

## ✅ Ringkasan

* Tambahkan `meta viewport` dan tautan CSS Bootstrap pada `head`.
* Bungkus isi dengan `div class="container"`.
* Pada tabel: `table table-bordered table-striped`, dan `table-dark` pada `thead`.
* Daftar kelas Bootstrap lengkap ada di getbootstrap.com.
