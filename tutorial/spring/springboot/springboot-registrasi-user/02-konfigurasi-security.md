---
sidebar_position: 2
title: 'Konfigurasi Spring Security'
---

## 🎯 Sasaran

Menyiapkan tiga hal:

1. Sumber data pengguna: **database** lewat JDBC, yang bisa **membaca dan menulis**.
2. **Password encoder**: hash bcrypt.
3. Aturan akses: `/daftar` dan `/login` terbuka untuk semua, sisanya harus login.

## 💻 Kode

```java title="config/SecurityConfig.java"
package com.timposulabs.registrasi.config;

import javax.sql.DataSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.factory.PasswordEncoderFactories;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.JdbcUserDetailsManager;
import org.springframework.security.provisioning.UserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

	// pengguna dibaca dari dan ditulis ke database lewat JDBC
	@Bean
	public UserDetailsManager userDetailsManager(DataSource dataSource) {
		return new JdbcUserDetailsManager(dataSource);
	}

	// menghasilkan hash berawalan {bcrypt}
	@Bean
	public PasswordEncoder passwordEncoder() {
		return PasswordEncoderFactories.createDelegatingPasswordEncoder();
	}

	@Bean
	public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
		http
				.authorizeHttpRequests(auth -> auth
						.requestMatchers("/daftar", "/login").permitAll()
						.anyRequest().authenticated())
				.formLogin(form -> form
						.loginPage("/login")
						.permitAll())
				.logout(logout -> logout.permitAll());
		return http.build();
	}
}
```

## 🔍 Bagian-bagiannya

### UserDetailsManager

`JdbcUserDetailsManager` adalah implementasi `UserDetailsManager` yang bekerja dengan tabel `users` dan `authorities`. Kita memilih tipe **`UserDetailsManager`**, bukan `UserDetailsService` biasa, karena pengelola ini bisa **menulis**, bukan hanya membaca. Dua method yang akan kita pakai:

| Method | Fungsi |
| --- | --- |
| `userExists(username)` | Memeriksa apakah username sudah ada |
| `createUser(user)` | Menyimpan pengguna baru beserta role-nya |

Karena bean ini juga sebuah `UserDetailsService`, Spring Boot memakainya otomatis untuk **login**. Tidak perlu konfigurasi autentikasi tambahan.

### PasswordEncoder

`PasswordEncoderFactories.createDelegatingPasswordEncoder()` menghasilkan hash **bcrypt** dengan awalan `{bcrypt}`, sesuai format yang dipahami `JdbcUserDetailsManager`, seperti pada [bab bcrypt](/spring/springboot/springboot-mvc-security/jdbc-authentication-bcrypt). Bean yang sama dipakai saat **mendaftar** (membuat hash) dan saat **login** (membandingkan hash).

### Aturan akses

| Alamat | Aturan |
| --- | --- |
| `/daftar`, `/login` | `permitAll()`: terbuka, kalau tidak, pengunjung baru tidak bisa mendaftar |
| Lainnya | `authenticated()`: harus login |

`formLogin` memakai halaman login kustom di `/login`. Pengiriman formulirnya ke alamat yang sama dengan metode POST, ditangani Spring Security, dan tidak butuh controller.

:::info Alamat yang harus terbuka
Jika `/daftar` lupa dimasukkan ke `permitAll()`, pengunjung yang membuka halaman registrasi justru dialihkan ke halaman login, dan tidak pernah bisa mendaftar. Itu salah satu kesalahan paling umum pada fitur ini.
:::

Halaman `/login` dan `/` dibuat pada bab berikutnya.
