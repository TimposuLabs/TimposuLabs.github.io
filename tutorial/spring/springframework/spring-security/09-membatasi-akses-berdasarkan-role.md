---
sidebar_position: 9
title: 'Membatasi Akses Berdasarkan Role'
---

## 🎯 Target

| Halaman | Hanya untuk |
| --- | --- |
| `/` (beranda) | Role `KARYAWAN` |
| `/pemimpin` (retret kepemimpinan ke Brasil) | Role `MANAJER` |
| `/sistem` (pelayaran liburan admin) | Role `ADMIN` |

## 🛠️ Langkah

1. Buat controller dan view pendukung.
2. Perbarui role pengguna.
3. Batasi akses pada konfigurasi.

## 1️⃣ Controller dan View

Ini Spring MVC biasa, tanpa kode keamanan.

```java title="controller/DemoController.java"
@Controller
public class DemoController {

    @GetMapping("/")
    public String tampilkanBeranda() {
        return "beranda";
    }

    // untuk MANAJER: retret kepemimpinan
    @GetMapping("/pemimpin")
    public String tampilkanPemimpin() {
        return "pemimpin";
    }

    // untuk ADMIN: pelayaran liburan
    @GetMapping("/sistem")
    public String tampilkanSistem() {
        return "sistem";
    }
}
```

```html title="webapp/WEB-INF/view/pemimpin.jsp"
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html>
<head>
    <title>Retret Kepemimpinan</title>
</head>
<body>
    <h2>Retret Kepemimpinan ke Brasil</h2>
    <hr>
    <p>Halaman ini khusus untuk para manajer. Sampai jumpa di Brasil!</p>
    <p><a href="${pageContext.request.contextPath}/">Kembali ke beranda</a></p>
</body>
</html>
```

```html title="webapp/WEB-INF/view/sistem.jsp"
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html>
<head>
    <title>Pelayaran Liburan Admin</title>
</head>
<body>
    <h2>Pelayaran Liburan Tim Admin</h2>
    <hr>
    <p>Halaman ini khusus untuk admin. Selamat berlibur!</p>
    <p><a href="${pageContext.request.contextPath}/">Kembali ke beranda</a></p>
</body>
</html>
```

## 2️⃣ Memperbarui Role

Pada halaman beranda, `mary` dan `susan` juga karyawan, sehingga masing-masing memiliki **dua role**:

```java title="config/KeamananConfig.java"
UserDetails john = User.withUsername("john")
        .password("{noop}test123")
        .roles("KARYAWAN")
        .build();
UserDetails mary = User.withUsername("mary")
        .password("{noop}test123")
        .roles("KARYAWAN", "MANAJER")
        .build();
UserDetails susan = User.withUsername("susan")
        .password("{noop}test123")
        .roles("KARYAWAN", "ADMIN")
        .build();
```

## 3️⃣ Membatasi Akses

Ganti aturan `anyRequest().authenticated()` yang tunggal dengan aturan per URL:

```java title="config/KeamananConfig.java"
.authorizeHttpRequests(auth -> auth
        .dispatcherTypeMatchers(DispatcherType.FORWARD, DispatcherType.ERROR).permitAll()
        .requestMatchers("/resources/**").permitAll()
        .requestMatchers("/").hasRole("KARYAWAN")
        .requestMatchers("/pemimpin/**").hasRole("MANAJER")
        .requestMatchers("/sistem/**").hasRole("ADMIN")
        .anyRequest().authenticated())
```

| Aturan | Arti |
| --- | --- |
| `requestMatchers("/")` | URL yang dituju. Boleh memakai pola, misalnya `/pemimpin/**` untuk semua di bawahnya |
| `hasRole("KARYAWAN")` | Pengguna harus punya role itu. Tulis **tanpa** awalan `ROLE_` |
| `anyRequest().authenticated()` | Sisanya: cukup sudah login. Letakkan **paling akhir** |

Kursus lama menulis `antMatchers(...)`. Pada versi baru, gunakan `requestMatchers(...)`. Untuk beberapa role, tersedia `hasAnyRole("MANAJER", "ADMIN")`.

:::note Urutan aturan penting
Aturan dievaluasi dari atas ke bawah, dan yang **pertama cocok** dipakai. Letakkan aturan khusus lebih dulu dan aturan umum, seperti `anyRequest()`, paling akhir.
:::

## ▶️ Hasil Percobaan

| Pengguna | `/` | `/pemimpin` | `/sistem` |
| --- | --- | --- | --- |
| `john` (KARYAWAN) | 200 | **403** | **403** |
| `mary` (KARYAWAN, MANAJER) | 200 | 200 | **403** |
| `susan` (KARYAWAN, ADMIN) | 200 | **403** | 200 |
| Belum login | 302 ke login | 302 ke login | 302 ke login |

Pengguna yang sudah login tetapi tidak berwenang menerima **403** (*Forbidden*). Pengguna yang belum login diarahkan ke halaman login.

Pesan 403 bawaan tampak menakutkan bagi pengguna biasa. Kita perbaiki pada bab berikutnya.
