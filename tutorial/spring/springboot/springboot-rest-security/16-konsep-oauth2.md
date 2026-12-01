---
sidebar_position: 16
title: 'Konsep OAuth 2.0 dan OpenID Connect'
---

## 🤔 Apa yang Berubah?

Pada [seri JWT](/spring/springboot/springboot-rest-security/konsep-jwt), **API kita sendiri** menerima password, membuat token, dan memeriksanya. Ini cukup untuk satu aplikasi. Masalah muncul ketika ada banyak aplikasi: setiap aplikasi tidak seharusnya mengelola password sendiri.

**OAuth 2.0** adalah kerangka **otorisasi**: sebuah aplikasi memperoleh akses terbatas ke API lewat token, yang diterbitkan oleh server khusus.

## 👥 Empat Peran

| Peran | Tugas | Di seri ini |
| --- | --- | --- |
| **Resource Owner** | Pemilik data atau akses | User `aco`, `ade`, `ucup` |
| **Client** | Aplikasi yang meminta akses | `toko-web`, `toko-laporan` |
| **Authorization Server** | Memeriksa identitas dan menerbitkan token | Project `authserver`, port `9000` |
| **Resource Server** | API yang menerima token | API katalog produk, port `8080` |

```
Client ──(minta token)──▶ Authorization Server
Client ──(Bearer token)─▶ Resource Server
                          Resource Server memeriksa token
                          dengan kunci publik milik Authorization Server
```

## 🪪 OAuth 2.0 dan OpenID Connect

OAuth 2.0 tidak dirancang untuk memberi tahu client **siapa user yang login**. Itu tugas **OpenID Connect (OIDC)**, lapisan identitas di atas OAuth 2.0.

| Token | Untuk siapa | Fungsi |
| --- | --- | --- |
| **Access token** | Resource Server | Mengakses API |
| **ID token** | Client | Informasi tentang user yang login (OIDC, scope `openid`) |

:::warning
**ID token bukan untuk memanggil API.** Pada percobaan di seri ini, API menolak ID token dengan `401`.
:::

## 🔀 Grant Type

*Grant type* adalah cara client memperoleh token.

| Grant type | Kapan dipakai |
| --- | --- |
| **Authorization Code + PKCE** | Aplikasi yang mewakili **user** (web, mobile, SPA) |
| **Client Credentials** | Aplikasi bertindak **atas namanya sendiri**, tanpa user |
| **Refresh Token** | Meminta access token baru tanpa login ulang |

Dua grant lama sebaiknya tidak dipakai lagi:

| Grant lama | Masalah |
| --- | --- |
| *Resource Owner Password Credentials* | Password user diberikan langsung ke client |
| *Implicit* | Token dikirim lewat URL, lebih mudah bocor |

## 🏷️ Scope dan Role

| | Scope | Role |
| --- | --- | --- |
| Menggambarkan | Akses yang diberikan kepada **client** | Peran **user** |
| Contoh | `produk.baca` | `ROLE_ADMIN` |

## 🧪 Cakupan Latihan

Kita membangun Authorization Server sendiri dengan **dukungan bawaan Spring**, agar semua bisa dicoba di satu komputer.

:::danger
Authorization Server di seri ini **untuk belajar**: user ada di memori, password tanpa hash, kunci dibuat ulang setiap start, dan memakai HTTP. Untuk produksi, gunakan konfigurasi yang diperkeras atau produk yang sudah matang, misalnya Keycloak atau layanan identitas terkelola.
:::

Login memakai akun Google atau GitHub (*social login*) **tidak** dibahas di seri ini.
