---
sidebar_position: 3
title: 'Formulir Registrasi dan Validasi'
---

## 🎯 Sasaran

Membuat halaman `/daftar` dengan tiga isian dan aturan validasi:

| Isian | Aturan |
| --- | --- |
| Username | Wajib, 3 sampai 20 karakter, hanya huruf dan angka |
| Password | Wajib, minimal 8 karakter |
| Ulangi password | Wajib, harus sama dengan password |

## 1️⃣ Class Form

Data formulir ditampung pada class tersendiri, **bukan** langsung pada entity pengguna. Dengan begitu, field yang tidak ada di tabel (seperti konfirmasi password) tidak mengotori model data.

```java title="form/RegistrasiForm.java"
package com.timposulabs.registrasi.form;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public class RegistrasiForm {

	@NotBlank(message = "Username wajib diisi")
	@Size(min = 3, max = 20, message = "Username 3 sampai 20 karakter")
	@Pattern(regexp = "^[a-zA-Z0-9]*$", message = "Username hanya huruf dan angka")
	private String username;

	@NotBlank(message = "Password wajib diisi")
	@Size(min = 8, message = "Password minimal 8 karakter")
	private String password;

	@NotBlank(message = "Konfirmasi password wajib diisi")
	private String konfirmasiPassword;

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public String getKonfirmasiPassword() {
		return konfirmasiPassword;
	}

	public void setKonfirmasiPassword(String konfirmasiPassword) {
		this.konfirmasiPassword = konfirmasiPassword;
	}
}
```

Anotasi validasinya sama dengan yang dibahas di [seri Spring Boot MVC](/spring/springboot/springboot-mvc/validation). Pembatasan `@Pattern` pada username mencegah karakter aneh yang bisa merepotkan di kemudian hari. Batas 20 karakter juga aman terhadap kolom `username` yang berukuran 50.

## 2️⃣ Menampilkan Formulir

```java title="controller/RegistrasiController.java (bagian GET)"
@GetMapping("/daftar")
public String tampilkanForm(Model model) {
	model.addAttribute("registrasiForm", new RegistrasiForm());
	return "daftar";
}
```

Objek form kosong dikirim ke view, agar `th:object` punya sasaran untuk diikat.

## 3️⃣ Template

```html title="src/main/resources/templates/daftar.html"
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
	<meta charset="UTF-8">
	<title>Daftar</title>
</head>
<body>
	<h2>Daftar Akun</h2>

	<form th:action="@{/daftar}" th:object="${registrasiForm}" method="post">

		<p>
			<label>Username</label>
			<input type="text" th:field="*{username}">
			<span th:if="${#fields.hasErrors('username')}" th:errors="*{username}" class="galat"></span>
		</p>

		<p>
			<label>Password</label>
			<input type="password" th:field="*{password}">
			<span th:if="${#fields.hasErrors('password')}" th:errors="*{password}" class="galat"></span>
		</p>

		<p>
			<label>Ulangi password</label>
			<input type="password" th:field="*{konfirmasiPassword}">
			<span th:if="${#fields.hasErrors('konfirmasiPassword')}" th:errors="*{konfirmasiPassword}" class="galat"></span>
		</p>

		<button type="submit">Daftar</button>
	</form>

	<p>Sudah punya akun? <a th:href="@{/login}">Login</a></p>
</body>
</html>
```

| Atribut | Fungsi |
| --- | --- |
| `th:action="@{/daftar}"` | Alamat tujuan formulir. **Juga menyisipkan token CSRF** secara otomatis |
| `th:object` | Objek yang diikat ke formulir |
| `th:field="*{username}"` | Mengikat input ke field, termasuk nilai awalnya |
| `th:errors` | Menampilkan pesan galat validasi untuk field itu |

Token CSRF tidak perlu ditulis manual. Karena memakai `th:action`, Thymeleaf menambahkan input tersembunyi `_csrf` sendiri.

:::warning Password tidak ikut tampil kembali
`th:field` pada `type="password"` **tidak** mengisi ulang nilainya saat formulir ditampilkan lagi karena ada galat. Itu disengaja demi keamanan. Pengguna perlu mengetik ulang passwordnya.
:::

## 4️⃣ Halaman Login dan Beranda

Dua halaman pendukung:

```java title="controller/HalamanController.java"
package com.timposulabs.registrasi.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HalamanController {

	@GetMapping("/")
	public String beranda() {
		return "beranda";
	}

	@GetMapping("/login")
	public String login() {
		return "login";
	}
}
```

```html title="templates/login.html"
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
	<meta charset="UTF-8">
	<title>Login</title>
</head>
<body>
	<h2>Login</h2>

	<p th:if="${param.terdaftar}" class="sukses">Pendaftaran berhasil. Silakan login.</p>
	<p th:if="${param.error}" class="galat">Username atau password salah.</p>
	<p th:if="${param.logout}" class="info">Anda sudah logout.</p>

	<form th:action="@{/login}" method="post">
		<p><label>Username</label> <input type="text" name="username"></p>
		<p><label>Password</label> <input type="password" name="password"></p>
		<button type="submit">Login</button>
	</form>

	<p>Belum punya akun? <a th:href="@{/daftar}">Daftar</a></p>
</body>
</html>
```

`param.terdaftar` membaca parameter `?terdaftar` pada URL, yang akan dikirim controller setelah registrasi berhasil.

```html title="templates/beranda.html"
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org" xmlns:sec="http://www.thymeleaf.org/extras/spring-security">
<head>
	<meta charset="UTF-8">
	<title>Beranda</title>
</head>
<body>
	<h2>Beranda</h2>

	<p>Halo, <span sec:authentication="name">user</span>!</p>
	<p>Role: <span sec:authentication="principal.authorities">roles</span></p>

	<form th:action="@{/logout}" method="post">
		<button type="submit">Logout</button>
	</form>
</body>
</html>
```

`sec:authentication` memerlukan `thymeleaf-extras-springsecurity6`. Tombol logout memakai formulir POST, karena logout tanpa CSRF tidak diterima.

Controller POST untuk memproses formulir dibuat pada bab berikutnya.
