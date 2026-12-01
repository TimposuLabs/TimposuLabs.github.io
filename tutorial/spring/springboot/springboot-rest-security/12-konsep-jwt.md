---
sidebar_position: 12
title: 'Konsep JWT'
---

## 🤔 Mengapa Beralih dari HTTP Basic?

Dengan HTTP Basic, **username dan password dikirim di setiap request**. Dengan **token**, password hanya dikirim saat login. Request berikutnya membawa token yang **masa berlakunya terbatas**.

```
1. POST /api/auth/login  (username + password)
2. Server memeriksa password, lalu mengirim token
3. GET /api/produk       Authorization: Bearer <token>
4. Server memeriksa token, lalu memeriksa hak akses
```

## 🧾 Struktur JWT

**JWT** (*JSON Web Token*) yang ditandatangani terdiri dari tiga bagian, dipisahkan titik:

```
header.payload.signature
```

| Bagian | Isi |
| --- | --- |
| Header | Algoritma tanda tangan |
| Payload | **Claim**, yaitu data tentang token dan pemiliknya |
| Signature | Tanda tangan atas header dan payload |

Contoh isi header dan payload token yang akan kita buat:

```json
{"alg":"HS256"}
```

```json
{
  "iss": "toko-api",
  "sub": "ade",
  "iat": 1796100738,
  "exp": 1796101638,
  "roles": ["ROLE_MANAJER", "ROLE_STAF"]
}
```

| Claim | Arti |
| --- | --- |
| `iss` | Penerbit token |
| `sub` | Subjek, di sini username |
| `iat` | Waktu diterbitkan (detik sejak 1970) |
| `exp` | Waktu kedaluwarsa |
| `roles` | Claim buatan kita untuk hak akses |

## 🚨 Ditandatangani, Bukan Dirahasiakan

:::danger
Pada token seperti ini, header dan payload hanya di-encode **Base64URL**. **Siapa pun yang memegang token bisa membaca isinya.** Jangan menaruh password atau data rahasia di payload.
:::

Signature menjamin isi token **tidak diubah** tanpa ketahuan. Signature tidak menyembunyikan isinya.

## 🔑 HS256

Seri ini memakai **HS256**: satu **kunci rahasia** yang sama dipakai untuk membuat dan memeriksa tanda tangan. Cocok jika penerbit dan pemeriksa token adalah aplikasi yang sama, seperti contoh kita.

:::warning
Siapa pun yang memegang kunci ini **bisa membuat token sendiri**, termasuk token ber-role `ADMIN`. Jika banyak service perlu memeriksa token, pertimbangkan algoritma asimetris (misalnya RS256), atau server otorisasi dengan OAuth 2.0 dan OpenID Connect.
:::

## 🧩 Pendekatan di Seri Ini

Kita memakai **dukungan JWT bawaan Spring Security** (*OAuth2 Resource Server*). Pembacaan header `Authorization`, pemeriksaan tanda tangan, dan pemeriksaan masa berlaku dikerjakan framework, sehingga **kita tidak menulis filter sendiri**.

Pendekatan lain, yaitu library JJWT dengan filter buatan sendiri, dibahas di artikel [Spring Boot REST API JWT Authentication](/blog/spring-boot-rest-api-jwt-authentication).

:::info
Endpoint login yang kita buat adalah cara sederhana untuk satu aplikasi. Ini **bukan** implementasi server otorisasi OAuth 2.0.
:::
