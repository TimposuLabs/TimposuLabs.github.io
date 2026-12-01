---
sidebar_position: 19
title: 'Authorization Code dengan PKCE'
---

Alur ini dipakai ketika aplikasi bertindak **mewakili user**. Password user **hanya dimasukkan di halaman Authorization Server**, tidak pernah diterima client.

## 🔄 Alur

```
1. Client membuat code_verifier (acak) dan code_challenge (hash-nya)
2. Browser dibuka ke /oauth2/authorize + code_challenge
3. User login di Authorization Server
4. Browser dialihkan ke redirect_uri dengan ?code=...
5. Client menukar code + code_verifier di /oauth2/token
6. Client menerima access token
```

## 🔐 Fungsi PKCE

**PKCE** (*Proof Key for Code Exchange*) mengikat *authorization code* ke client yang memulai alur. Saat menukar code, client harus menunjukkan `code_verifier` yang cocok. Code yang dicuri tidak bisa ditukar tanpa nilai tersebut.

Parameter lain yang penting adalah **`state`**: nilai acak yang dibuat client, lalu **dicocokkan kembali** saat menerima redirect, untuk mencegah serangan CSRF pada alur login. Authorization Server mengembalikannya, tetapi **client-lah yang wajib memeriksanya**.

## 1️⃣ Buat Verifier dan Challenge

Di Git Bash, macOS, atau Linux:

```bash
CODE_VERIFIER=$(openssl rand -base64 32 | tr '+/' '-_' | tr -d '=')
CODE_CHALLENGE=$(printf '%s' "$CODE_VERIFIER" | openssl dgst -sha256 -binary | openssl base64 | tr '+/' '-_' | tr -d '=')
STATE=$(openssl rand -hex 16)

echo "http://localhost:9000/oauth2/authorize?response_type=code&client_id=toko-web&redirect_uri=http://127.0.0.1:3000/callback&scope=openid&state=$STATE&code_challenge=$CODE_CHALLENGE&code_challenge_method=S256"
```

## 2️⃣ Login di Browser

Buka URL yang tercetak, lalu login sebagai `ade` dengan password `latihan123`.

Browser dialihkan ke alamat seperti ini:

```
http://127.0.0.1:3000/callback?code=cuEMOXqU...&state=...
```

Tidak ada aplikasi di port `3000`, sehingga halaman **gagal dimuat**. Itu wajar untuk latihan. Cocokkan `state` dengan nilai `$STATE`, lalu **salin nilai `code`** dari address bar.

## 3️⃣ Tukar Code dengan Token

Code berlaku singkat, jadi lanjutkan segera di terminal yang sama:

```bash
curl -X POST http://localhost:9000/oauth2/token \
  -d grant_type=authorization_code \
  -d client_id=toko-web \
  -d redirect_uri=http://127.0.0.1:3000/callback \
  -d "code_verifier=$CODE_VERIFIER" \
  -d code=TEMPEL_CODE_DI_SINI
```

Response `200` memuat:

| Field | Nilai |
| --- | --- |
| `access_token` | Dipakai ke API |
| `id_token` | Informasi login untuk client |
| `token_type` | `Bearer` |
| `expires_in` | Sekitar `900` detik |
| `scope` | `openid` |

:::note
Tidak ada `refresh_token`. Pada percobaan ini, public client `toko-web` tidak menerimanya.
:::

## 4️⃣ Isi Access Token

Header memakai `RS256` dan `kid` (ID kunci). Payload-nya:

```json
{
  "sub": "ade",
  "aud": "toko-api",
  "scope": ["openid"],
  "roles": ["ROLE_MANAJER", "ROLE_STAF"],
  "iss": "http://localhost:9000",
  "iat": 1796101260,
  "nbf": 1796101260,
  "exp": 1796102160,
  "jti": "55fa1c22-ba4c-4d55-8300-6428e4d111d6"
}
```

Berbeda dengan [HS256](/spring/springboot/springboot-rest-security/konsep-jwt), **RS256** menandatangani dengan kunci **privat**, dan pemeriksa cukup memiliki kunci **publik**. API bisa memeriksa token, tetapi tidak bisa membuatnya.

## 5️⃣ Panggil API

```bash
ACCESS_TOKEN='tempel-access-token'
curl -i http://localhost:8080/api/produk -H "Authorization: Bearer $ACCESS_TOKEN"
```

## 🧪 Percobaan yang Harus Gagal

| Percobaan | Hasil |
| --- | --- |
| Code yang sama ditukar dua kali | `400 invalid_grant` |
| `code_verifier` salah | `400 invalid_grant` |
| Password salah di halaman login | Tidak ada code yang diterbitkan |
| Request tanpa `code_challenge` | Dialihkan ke `redirect_uri` dengan `error=invalid_request` |
| `redirect_uri` tidak terdaftar, user sudah login | `400`, tidak dialihkan ke alamat tersebut |
| `redirect_uri` tidak terdaftar atau client tidak dikenal, user belum login | Diarahkan ke halaman login |
| `grant_type=password` | Ditolak (`401`) |

:::danger
Pencocokan `redirect_uri` melindungi agar code tidak dikirim ke alamat penyerang. Daftarkan alamat yang **lengkap dan spesifik**.
:::

:::info
Aplikasi sungguhan memakai library OAuth atau OIDC untuk alur ini, termasuk memeriksa `state` dan ID token. Jika client berjalan di browser dan memanggil `/oauth2/token` secara langsung, Authorization Server juga memerlukan konfigurasi CORS, yang tidak dibahas di sini.
:::
