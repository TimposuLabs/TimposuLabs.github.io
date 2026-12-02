---
sidebar_position: 4
title: 'Menyimpan Pengguna dan Mencoba Login'
---

## 🎯 Sasaran

Memproses formulir: validasi, periksa username ganda, periksa konfirmasi password, lalu simpan pengguna dengan password ter-hash.

## 💻 Controller

```java title="controller/RegistrasiController.java"
package com.timposulabs.registrasi.controller;

import com.timposulabs.registrasi.form.RegistrasiForm;
import jakarta.validation.Valid;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.UserDetailsManager;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;

@Controller
public class RegistrasiController {

	private final UserDetailsManager userDetailsManager;
	private final PasswordEncoder passwordEncoder;

	public RegistrasiController(UserDetailsManager userDetailsManager, PasswordEncoder passwordEncoder) {
		this.userDetailsManager = userDetailsManager;
		this.passwordEncoder = passwordEncoder;
	}

	@GetMapping("/daftar")
	public String tampilkanForm(Model model) {
		model.addAttribute("registrasiForm", new RegistrasiForm());
		return "daftar";
	}

	@PostMapping("/daftar")
	public String proses(@Valid @ModelAttribute("registrasiForm") RegistrasiForm form,
			BindingResult hasil) {

		// password dan konfirmasi harus sama
		if (!hasil.hasFieldErrors("password") && !hasil.hasFieldErrors("konfirmasiPassword")
				&& !form.getPassword().equals(form.getKonfirmasiPassword())) {
			hasil.rejectValue("konfirmasiPassword", "tidakSama", "Konfirmasi password tidak sama");
		}

		// username tidak boleh sudah dipakai
		if (!hasil.hasFieldErrors("username") && userDetailsManager.userExists(form.getUsername())) {
			hasil.rejectValue("username", "sudahAda", "Username sudah dipakai");
		}

		if (hasil.hasErrors()) {
			return "daftar";
		}

		// simpan: password di-hash, role bawaan USER
		userDetailsManager.createUser(User.withUsername(form.getUsername())
				.password(passwordEncoder.encode(form.getPassword()))
				.roles("USER")
				.build());

		return "redirect:/login?terdaftar";
	}
}
```

## 🔍 Alurnya

| Langkah | Penjelasan |
| --- | --- |
| `@Valid` dan `BindingResult` | Menjalankan aturan pada `RegistrasiForm`. Galat dikumpulkan di `BindingResult`. Parameter `BindingResult` **harus tepat setelah** objek form |
| Cek konfirmasi | Hanya dilakukan jika kedua field lolos validasi dasar. Jika tidak, `form.getPassword()` bisa `null` |
| `rejectValue` | Menambah galat ke field tertentu, sehingga tampil di samping field itu pada template |
| Cek `userExists` | Mencegah username ganda |
| `passwordEncoder.encode` | Mengubah password menjadi hash `{bcrypt}...` **sebelum** disimpan. Password asli tidak pernah masuk database |
| `.roles("USER")` | Memberi role `ROLE_USER`. Awalan `ROLE_` ditambahkan otomatis |
| `createUser` | Menulis ke tabel `users` dan `authorities` |
| `redirect:/login?terdaftar` | Mengalihkan ke login dengan pesan sukses. Pola ini mencegah formulir terkirim ulang saat halaman di-refresh |

Jika ada galat, controller mengembalikan **view yang sama** (`daftar`) tanpa redirect, sehingga isian dan pesan galat tetap tampil.

## ▶️ Hasil Percobaan

Berikut hasil pengujian dengan `curl` (token CSRF diambil dari formulir terlebih dahulu). Aplikasinya dijalankan dengan MySQL sungguhan.

### Validasi

| Isian yang dikirim | Hasil |
| --- | --- |
| Semua kosong | Tiga pesan: `Username wajib diisi`, `Password wajib diisi`, `Konfirmasi password wajib diisi` |
| `ab` / `123` / `123` | `Username 3 sampai 20 karakter` dan `Password minimal 8 karakter` |
| `ali baba!` | `Username hanya huruf dan angka` |
| Password `rahasia123`, konfirmasi `lainnya123` | `Konfirmasi password tidak sama` |

Semua menghasilkan kode **200** (formulir tampil lagi), dan tidak ada data yang tersimpan.

### Registrasi Berhasil

Mengirim `budi` / `rahasia123` / `rahasia123`:

```text
302 http://localhost:8080/login?terdaftar
```

Pada database:

```sql
select username, password, enabled, char_length(password) as len from users;
select * from authorities;
```

```text title="Output"
username  password                                                              enabled  len
budi      {bcrypt}$2a$10$FIlwLbztTZNVeB0LhrQpD.4deXmFGewnu.kzF/YSVMehuWaACmxeq  1        68

username  authority
budi      ROLE_USER
```

Password tersimpan sebagai hash `{bcrypt}` sepanjang **68** karakter, dan `ROLE_USER` otomatis diberikan.

### Username Ganda

Mendaftar lagi dengan `budi` menghasilkan `Username sudah dipakai`. Mendaftar dengan **`Budi`** (huruf besar) juga ditolak. Itu karena kolasi bawaan MySQL **tidak membedakan huruf besar dan kecil**, jadi `userExists("Budi")` menemukan `budi`. Perilaku ini menguntungkan: dua akun yang hanya beda huruf besar tidak akan lahir.

### Login

| Percobaan | Hasil |
| --- | --- |
| Login `budi` dengan password salah | `302` ke `/login?error` |
| Login `budi` dengan `rahasia123` | `302` ke `/` |
| Membuka `/` setelah login | Menampilkan `Halo, budi!` dan `Role: [ROLE_USER]` |
| Membuka `/` tanpa login | `302` ke `/login` |

Artinya pengguna yang baru terdaftar langsung bisa login, tanpa kode tambahan, karena `JdbcUserDetailsManager` yang menulis juga yang membaca.

### Tanpa Token CSRF

Mengirim `POST /daftar` **tanpa** token `_csrf` tidak membuat data tersimpan. Pada percobaan, hasilnya `302` (dialihkan ke halaman login), bukan `403`, karena pengirimnya belum login. Formulir yang dibuat dengan `th:action` otomatis membawa token, jadi pengguna biasa tidak mengalaminya.

## ✅ Ringkasan

| Hal | Cara |
| --- | --- |
| Menampung isian | Class `RegistrasiForm` dengan anotasi validasi |
| Validasi | `@Valid` dan `BindingResult` |
| Aturan tambahan | `rejectValue` (konfirmasi password, username ganda) |
| Menyimpan | `UserDetailsManager.createUser` |
| Hash password | `PasswordEncoder.encode` |
| Setelah sukses | `redirect:/login?terdaftar` |
