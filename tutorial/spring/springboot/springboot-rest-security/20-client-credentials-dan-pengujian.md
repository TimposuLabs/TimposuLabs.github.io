---
sidebar_position: 20
title: 'Client Credentials dan Pengujian'
---

## 🤖 Client Credentials

Aplikasi laporan berjalan otomatis, **tanpa user**. Ia meminta token atas namanya sendiri dengan *client ID* dan *client secret*.

Gunakan nilai `LAPORAN_CLIENT_SECRET` yang sama dengan saat Authorization Server dijalankan:

```bash
curl -X POST http://localhost:9000/oauth2/token \
  -u "toko-laporan:$LAPORAN_CLIENT_SECRET" \
  -d grant_type=client_credentials \
  -d scope=produk.baca
```

Response memuat `access_token`, `token_type`, `expires_in`, dan `scope`. **Tidak ada** `id_token`, karena tidak ada user.

Payload access token:

```json
{
  "sub": "toko-laporan",
  "aud": "toko-api",
  "scope": ["produk.baca"],
  "iss": "http://localhost:9000"
}
```

Claim waktu dan `jti` tidak ditampilkan. Tidak ada claim `roles`.

| Percobaan | Hasil |
| --- | --- |
| Secret salah | `401 invalid_client` |
| Meminta scope `produk.hapus` | `400 invalid_scope` |

:::warning
Client Credentials hanya untuk aplikasi yang **bisa menjaga rahasia**, misalnya service di server. Jangan menaruh *client secret* di aplikasi mobile atau JavaScript browser.
:::

## 🧪 Hasil Uji Hak Akses

| Pelaku | `GET` | `POST`, `PUT`, `PATCH` | `DELETE` |
| --- | --- | --- | --- |
| Tanpa token | `401` | `401` | `401` |
| `aco` | `200` | `403` | `403` |
| `ade` | `200` | `201` untuk `POST`, `200` lainnya | `403` |
| `ucup` | `200` | `201` untuk `POST`, `200` lainnya | `204` |
| `toko-laporan` | `200` | `403` | `403` |

| Token yang tidak sah | Hasil |
| --- | --- |
| Teks sembarang | `401` |
| Payload access token diubah | `401` |
| **ID token** dipakai ke API | `401` |
| API disetel dengan `audiences` yang tidak cocok | `401` |

[Test keamanan](/spring/springboot/springboot-rest-security/csrf-aturan-bawaan-dan-test) yang lama tetap lulus (4 test), bahkan ketika Authorization Server tidak dijalankan. Test tersebut memakai user tiruan, sehingga **tidak menguji validasi token**.

## 🔑 Pergantian Kunci

Authorization Server latihan membuat kunci baru setiap start. Hasil percobaan dengan API yang tetap berjalan:

| Urutan kejadian | Token **lama** | Token **baru** |
| --- | --- | --- |
| Sebelum Authorization Server di-restart | `200` | - |
| Setelah di-restart | `200` | - |
| API menerima token baru dengan `kid` baru | - | `200` |
| Token lama dikirim lagi | `401` | - |

Token lama masih diterima setelah restart karena API belum mengambil daftar kunci yang baru. Setelah menerima `kid` yang belum dikenal, API memuat ulang kunci.

:::danger
Artinya, mengganti kunci **belum tentu langsung** membatalkan token lama di semua Resource Server. Perhitungkan hal ini saat menangani kebocoran kunci. Di produksi, kunci harus disimpan tetap dan dirotasi secara terencana.
:::

## ⏳ Pencabutan Akses

API memeriksa JWT **tanpa bertanya** ke Authorization Server untuk setiap request. [Keterbatasan JWT](/spring/springboot/springboot-rest-security/keamanan-dan-keterbatasan-jwt) tetap berlaku: perubahan role atau pemblokiran akun tidak otomatis membatalkan token yang sudah terbit. Gunakan masa berlaku pendek. Jika pencabutan harus langsung berlaku, pertimbangkan *token introspection* dengan token *opaque*.

## ⚖️ Ringkasan Tiga Pendekatan

| | HTTP Basic | JWT buatan API | OAuth 2.0 |
| --- | --- | --- | --- |
| Penerbit token | - | API sendiri | Authorization Server |
| Password diterima API | Setiap request | Saat login | **Tidak pernah** |
| Kunci di API | - | Rahasia (HS256) | Publik saja (RS256) |
| Cocok untuk | Latihan, kebutuhan sederhana | Satu aplikasi sederhana | Banyak aplikasi dan client |

## ✅ Sebelum Produksi

* **HTTPS** di Authorization Server dan API.
* Kunci penanda tangan yang tetap, tersimpan aman, dan dirotasi.
* Data client, user, dan otorisasi disimpan di penyimpanan permanen. Contoh ini memakai memori.
* Password dan *client secret* di-hash, tidak memakai `{noop}`.
* Batasi percobaan login.
* Scope dan `redirect-uris` seperlunya.
* Pertimbangkan produk identitas yang sudah matang daripada mengoperasikan server sendiri.

## 🎉 Selanjutnya

Anda sudah menerapkan HTTP Basic, JWT, dan OAuth 2.0 pada API yang sama. Lanjutkan dengan menguji API lewat seri [REST API Testing](/spring/springboot-unit-test/rest-api-testing/pengenalan-rest-testing), atau pelajari halaman web di [Spring Boot MVC](/spring/springboot/springboot-mvc).
