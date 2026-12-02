---
sidebar_position: 14
title: 'Menerapkan ke Aplikasi Lain dan Halaman Publik'
---

Kursus menutup bagian ini dengan tiga lecture FAQ: tabel pengguna kustom dan registrasi, menambahkan Spring Security ke aplikasi CRM, dan halaman landing publik. Ketiga lecture itu tidak memiliki caption, sehingga bab ini disusun dari judulnya dan dari hasil percobaan pada bab-bab sebelumnya.

## 🌐 Halaman Landing Publik

Tidak semua halaman harus dikunci. Halaman depan perusahaan, misalnya, harus bisa dibuka siapa saja.

```java title="controller/DemoController.java"
@GetMapping("/publik")
public String tampilkanPublik() {
    return "publik";
}
```

```html title="webapp/WEB-INF/view/publik.jsp"
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html>
<body>
    <h2>Selamat Datang</h2>
    <p>Halaman ini terbuka untuk semua orang.</p>
    <a href="${pageContext.request.contextPath}/">Masuk ke beranda karyawan</a>
</body>
</html>
```

```java title="config/KeamananConfig.java"
.requestMatchers("/resources/**", "/publik").permitAll()
```

| Percobaan | Hasil |
| --- | --- |
| `GET /publik` tanpa login | 200 |
| `GET /` tanpa login | 302 ke halaman login |

:::warning Jangan memakai tag principal di halaman publik
Halaman beranda memakai `security:authentication property="principal.username"`. Pengguna yang belum login tidak punya `principal` yang bermakna, sehingga tag itu tidak cocok untuk halaman publik. Gunakan `security:authorize access="isAuthenticated()"` untuk menampilkan bagian khusus pengguna login pada halaman yang terbuka bagi semua.
:::

## 🧰 Menambahkan Spring Security ke Aplikasi yang Sudah Ada

Untuk [proyek manajemen peserta](/spring/springframework/proyek-spring-hibernate) atau aplikasi lain, langkahnya sama dengan seri ini:

1. Tambahkan dependency `spring-security-web`, `spring-security-config`, dan `spring-security-taglibs`.
2. Buat `SecurityWebAppInitializer`.
3. Buat `KeamananConfig`, dan daftarkan pada **konfigurasi root** di initializer.
4. Pakai `DataSource` yang sudah ada untuk `JdbcUserDetailsManager`.
5. Atur aturan akses, dan jangan lupa:
   * `dispatcherTypeMatchers(FORWARD, ERROR)` untuk aplikasi berbasis JSP,
   * `requestMatchers("/resources/**").permitAll()` untuk CSS dan gambar.
6. Periksa **semua formulir**:
   * `form:form` sudah menambahkan token CSRF otomatis.
   * `<form>` HTML biasa, misalnya tombol hapus kecil di tabel, **harus ditambahi token secara manual**. Tanpanya, hasilnya 403, seperti pada [bab CSRF](/spring/springframework/spring-security/csrf).

Konfigurasi keamanan sebaiknya berada di konteks **root**, bukan konteks servlet, karena filter keamanan mencarinya di sana.

## 🗃️ Tabel Pengguna Kustom dan Registrasi

Jika Anda memiliki tabel pengguna sendiri dengan kolom yang berbeda dari skema bawaan, Spring Security tidak tahu cara membacanya. Anda yang harus menulis **`UserDetailsService`** sendiri, yang membaca tabel itu dengan Hibernate atau JDBC, lalu mengembalikan `UserDetails`.

Untuk **registrasi**, prinsip yang sudah Anda lihat di bab bcrypt tetap berlaku: **jangan pernah menyimpan password polos**. Enkripsi dulu dengan `PasswordEncoder`, baru simpan hasilnya:

```java
String hash = passwordEncoder.encode(passwordDariFormulir);
// simpan hash ke kolom password, bukan password aslinya
```

Pola ini dan rancangan tabel kustom tidak dicoba pada seri ini, jadi perlakukan sebagai petunjuk arah, bukan resep yang sudah teruji.
