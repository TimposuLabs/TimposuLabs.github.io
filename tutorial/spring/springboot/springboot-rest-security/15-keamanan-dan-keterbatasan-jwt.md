---
sidebar_position: 15
title: 'Pengujian dan Keterbatasan JWT'
---

Token yang berhasil dipakai belum membuktikan keamanannya. Yang juga penting: **apakah token yang salah ditolak?**

## 🧪 Percobaan Pemalsuan

Hasil `GET /api/produk/1` dengan berbagai token:

| Token | Hasil |
| --- | --- |
| Asli dari endpoint login | `200` |
| Payload diubah menambah role `ADMIN`, signature lama | `401` |
| `"alg":"none"` tanpa signature | `401` |
| Ditandatangani dengan kunci lain | `401` |
| Kunci benar, tetapi `iss` berbeda | `401` |
| Kunci benar, kedaluwarsa 120 detik lalu | `401` |
| Kunci benar, kedaluwarsa **30 detik** lalu | `200` |

Baris terakhir bukan celah yang tidak disengaja. Validator bawaan memberi **toleransi selisih jam**, bawaannya 60 detik. Jadi token tidak ditolak tepat pada detik `exp`.

:::tip
Untuk mencoba sendiri, ubah satu karakter pada bagian payload token, lalu kirim. Hasilnya `401`.
:::

## 🔓 Jika Kunci Bocor

Dalam percobaan, token yang **dibuat sendiri** memakai kunci yang benar dan role `ADMIN` diterima untuk operasi `DELETE`. (Percobaan memakai ID yang tidak ada, sehingga hasilnya `404`: lolos pemeriksaan hak akses, tetapi tidak ada data yang terhapus.)

Jika kunci bocor, **ganti kunci**. Semua token lama otomatis tidak berlaku.

## ⏳ Token Lama Tetap Berlaku

Ini keterbatasan yang **paling penting** untuk dipahami:

| Perubahan di database | Token lama | Login baru |
| --- | --- | --- |
| Akun `aco` dinonaktifkan | Tetap `200` | `401` |
| `ROLE_STAF` milik `aco` dicabut | Tetap `200` | Token baru mendapat `403` |

Saat memvalidasi token, aplikasi **tidak membaca database**. Status akun dan role diambil dari isi token pada waktu diterbitkan.

Bandingkan dengan HTTP Basic pada [login JPA](/spring/springboot/springboot-rest-security/login-dengan-jpa), yang membuat perubahan langsung berlaku.

| Cara mengurangi risiko | Konsekuensi |
| --- | --- |
| Masa berlaku **pendek** | Client lebih sering meminta token baru |
| Daftar token yang dicabut | Perlu penyimpanan yang diperiksa setiap request |
| Versi token di data user | Perlu membaca data user setiap request |

:::note
Logout di sisi client dengan membuang token **tidak membatalkan** token tersebut. Salinannya tetap berlaku sampai kedaluwarsa.
:::

## 🔄 Refresh Token

Dengan masa berlaku 15 menit dan implementasi di seri ini, user harus **login ulang** setelah token habis. Sistem yang lebih lengkap memakai **refresh token** untuk meminta access token baru. Refresh token perlu disimpan, dirotasi, dan bisa dicabut dengan aman. Seri ini **belum** mengimplementasikannya.

Untuk kebutuhan seperti itu, pertimbangkan **server otorisasi** yang sudah teruji, daripada membangun semuanya sendiri.

## ✅ Daftar Periksa Sebelum Produksi

* Gunakan **HTTPS**. Siapa pun yang mendapatkan token bisa memakainya.
* Kunci acak minimal 32 byte, disimpan di luar source code.
* Masa berlaku token pendek.
* Tidak ada data rahasia di payload.
* **Batasi percobaan login**. Implementasi di seri ini belum memiliki pembatasan, sehingga password bisa dicoba berulang kali.
* Jangan menulis token atau header `Authorization` ke log.
* Rencanakan penggantian kunci. Dengan satu kunci seperti contoh ini, menggantinya membuat semua user harus login ulang.

## ⚖️ HTTP Basic atau JWT?

| | HTTP Basic | JWT (seri ini) |
| --- | --- | --- |
| Password dikirim | Setiap request | Hanya saat login |
| Query database | Setiap request, pada login JPA | Saat login. Validasi token tidak membutuhkan database |
| Perubahan akun dan role | Langsung berlaku | Setelah token baru diterbitkan |
| Kerumitan | Rendah | Lebih tinggi |

JWT bukan otomatis lebih aman. JWT menukar sebagian **kendali** dengan **kemudahan memvalidasi tanpa menyimpan session**.

## 🎉 Selanjutnya

REST API Anda sekarang memakai token dengan hak akses per role, tetapi masih menerbitkan tokennya sendiri. Berikutnya, tugas itu dipindahkan ke server khusus, dimulai dari [Konsep OAuth 2.0 dan OpenID Connect](/spring/springboot/springboot-rest-security/konsep-oauth2).
