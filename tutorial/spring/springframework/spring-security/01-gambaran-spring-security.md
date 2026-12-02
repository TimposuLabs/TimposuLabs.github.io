---
sidebar_position: 1
title: 'Gambaran Spring Security'
---

## 🎯 Yang Akan Dibangun

* Halaman login, bawaan dan kustom.
* Pengguna dan role dengan autentikasi sederhana.
* **Pembatasan URL** berdasarkan role.
* Tag JSP untuk **menampilkan atau menyembunyikan konten** menurut role.
* Pengguna dan role yang tersimpan di **database**, dengan password polos lalu terenkripsi.

Seperti pada seri Maven, ini bukan referensi A sampai Z. Untuk itu, buka [dokumentasi resmi Spring Security](https://docs.spring.io/spring-security/reference/).

## 🧱 Model Spring Security

Spring Security adalah kerangka keamanan yang bekerja lewat **servlet filter**. Filter memproses request sebelum sampai ke aplikasi dan response sebelum sampai ke browser, dan dapat mengarahkan request berdasarkan logika keamanan.

```
Browser ──► [ Filter Spring Security ] ──► Sumber daya yang dilindungi
               │   │                       (halaman rahasia)
               │   └─ memeriksa: sudah login? punya role?
               └─ jika belum: arahkan ke halaman login
```

Dua cara mengamankan aplikasi web:

| Cara | Arti |
| --- | --- |
| **Deklaratif** | Aturan ditulis di konfigurasi: URL ini hanya untuk role itu |
| **Terprogram** | Kode Anda memeriksa pengguna dan role secara langsung |

Seri ini memakai cara deklaratif.

## 🖥️ Demo Aplikasi Akhir

1. **Halaman login kustom.** Jika Anda memasukkan pengguna dan password yang salah, tampil pesan galat.
2. Login sebagai `john` (role `KARYAWAN`). Beranda tampil, lengkap dengan nama pengguna dan rolenya. Hanya ada sedikit tautan.
3. Login sebagai `mary` (`MANAJER`). Muncul tautan baru: **info untuk para pemimpin**, retret kepemimpinan ke Brasil, yang hanya untuk manajer.
4. Login sebagai `susan` (`ADMIN`). Muncul tautan **info untuk admin**, pelayaran liburan tim admin.

Halaman khusus dilindungi di sisi server. Pengguna yang tidak berwenang tidak bisa membukanya meski mengetik alamatnya sendiri.

## 🔑 Istilah

| Istilah | Arti |
| --- | --- |
| **Autentikasi** | Membuktikan **siapa** Anda: nama pengguna dan password |
| **Otorisasi** | Menentukan **apa** yang boleh Anda lakukan: berdasarkan role |
| **Role** | Peran pengguna, misalnya `KARYAWAN`, `MANAJER`, `ADMIN` |
