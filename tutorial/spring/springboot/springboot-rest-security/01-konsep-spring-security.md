---
sidebar_position: 1
title: 'Konsep Spring Security'
---

## 🔑 Dua Pertanyaan Utama

| Konsep | Pertanyaan | Jika gagal |
| --- | --- | --- |
| **Autentikasi** | Siapa Anda? | `401 Unauthorized` |
| **Otorisasi** | Bolehkah Anda melakukan ini? | `403 Forbidden` |

Ibarat gedung kantor, kartu identitas membuktikan siapa Anda. Namun kartu yang sah belum tentu membuka semua ruangan.

:::note
Nama status `401` adalah *Unauthorized*, tetapi artinya **belum terautentikasi**.
:::

## 🧱 Cara Kerja: Filter

Pada aplikasi web berbasis servlet, Spring Security bekerja lewat **servlet filter**, yaitu komponen yang memproses request **sebelum** sampai ke controller.

```
Client → Filter Spring Security → Controller
```

Untuk setiap request, alurnya secara sederhana:

1. Apakah alamat ini perlu dilindungi?
2. Apakah pengirimnya sudah terautentikasi? Jika kredensial tidak ada atau salah, balas `401`.
3. Apakah role-nya diizinkan? Jika tidak, balas `403`.
4. Jika lolos, request diteruskan ke controller.

## 🧭 Dua Gaya Konfigurasi

| Gaya | Keterangan |
| --- | --- |
| **Declarative** | Aturan ditulis di class konfigurasi atau anotasi, terpisah dari logika bisnis. Dipakai di seri ini |
| **Programmatic** | Keamanan diatur lewat kode dengan API Spring Security, untuk kebutuhan khusus |

## 👥 Sumber Data Pengguna

Spring Security mendukung banyak sumber, misalnya **in-memory**, **JDBC**, **LDAP**, atau implementasi buatan sendiri. Seri ini membahas in-memory dan JDBC.

:::info
Seri ini dimulai dengan **HTTP Basic** karena sederhana. Di bagian akhir, kita beralih ke token dengan [JWT](/spring/springboot/springboot-rest-security/konsep-jwt).
:::
