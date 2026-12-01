---
sidebar_position: 14
title: 'Memvalidasi Token'
---

Sekarang API diubah agar menerima **Bearer token**, menggantikan HTTP Basic.

## 1️⃣ `SecurityFilterChain`

Ada dua perubahan di `KeamananConfig`.

**Pertama**, izinkan endpoint login. Tambahkan di dalam `authorizeHttpRequests`, sebelum `anyRequest()`:

```java
.requestMatchers(HttpMethod.POST, "/api/auth/login").permitAll()
```

**Kedua**, ganti baris `http.httpBasic(...)` dengan:

```java
http.oauth2ResourceServer(oauth2 -> oauth2
        .jwt(Customizer.withDefaults())
        .authenticationEntryPoint(responJson)
        .accessDeniedHandler(responJson));
```

Aturan role, `exceptionHandling`, CORS, CSRF, dan `STATELESS` **tidak berubah**. `.jwt(...)` otomatis memakai bean `JwtDecoder` dan `JwtAuthenticationConverter` kita.

## 2️⃣ Header `WWW-Authenticate`

Di `ResponKeamananJson`, ganti skema `Basic` menjadi `Bearer`:

```java
response.setHeader(HttpHeaders.WWW_AUTHENTICATE, "Bearer");
```

## 3️⃣ Swagger UI

Jika memakai [Swagger UI](/spring/springboot/springboot-rest-security/swagger-dan-cors), ubah anotasi `OpenApiConfig`:

```java
@Configuration
@OpenAPIDefinition(security = @SecurityRequirement(name = "bearerAuth"))
@SecurityScheme(name = "bearerAuth", type = SecuritySchemeType.HTTP,
        scheme = "bearer", bearerFormat = "JWT")
public class OpenApiConfig {
}
```

Lakukan login lewat endpoint `/api/auth/login`, salin `accessToken`, lalu tempel pada tombol **Authorize**.

## 🛡️ CSRF dengan Bearer Token

CSRF tetap dimatikan. Pada seri ini token dikirim lewat header `Authorization` yang **ditambahkan oleh kode client**, bukan dikirim otomatis oleh browser.

:::warning
Jika token disimpan di **cookie**, browser mengirimnya otomatis, sehingga **perlindungan CSRF diperlukan kembali**. Menyimpan token di `localStorage` membuatnya bisa dibaca script apa pun di halaman, termasuk script hasil serangan XSS. Tentukan tempat penyimpanan token dengan mempertimbangkan kedua risiko ini.
:::

## 4️⃣ Coba Login

```bash
curl -i -X POST http://localhost:8080/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"username":"ade","password":"latihan123"}'
```

Response `200`:

```json
{"accessToken":"eyJhbGciOiJIUzI1NiJ9....","tokenType":"Bearer","expiresIn":900}
```

Nilai token dipersingkat. `expiresIn` dalam detik.

## 5️⃣ Pakai Token

```bash
TOKEN='tempel-token-di-sini'
curl -i http://localhost:8080/api/produk -H "Authorization: Bearer $TOKEN"
```

Di Postman: **Authorization → Bearer Token**.

## 6️⃣ Hasil Uji

Hak akses sama seperti [tabel role](/spring/springboot/springboot-rest-security/akses-berdasarkan-role):

| User | `GET` | `POST`, `PUT`, `PATCH` | `DELETE` |
| --- | --- | --- | --- |
| Tanpa token | `401` | `401` | `401` |
| `aco` | `200` | `403` | `403` |
| `ade` | `200` | `201` untuk `POST`, `200` lainnya | `403` |
| `ucup` | `200` | `201` untuk `POST`, `200` lainnya | `204` |

| Percobaan | Hasil |
| --- | --- |
| Login dengan password salah atau username tidak ada | `401` |
| Login dengan body kosong | `400` |
| HTTP Basic seperti sebelumnya | `401`, sudah tidak diterima |
| Token sembarang, misalnya `abc.def.ghi` | `401` |
| [Test keamanan](/spring/springboot/springboot-rest-security/csrf-aturan-bawaan-dan-test) yang lama | 4 test lulus |

:::note
Test MockMvc kini juga membutuhkan `JWT_SECRET`, karena seluruh aplikasi dimuat.
:::

## 🐞 Masalah Saat Start

| Pesan di log | Penyebab |
| --- | --- |
| `Illegal base64 character 24` | `JWT_SECRET` **belum diisi**. Teks `${JWT_SECRET}` terbaca apa adanya, dan `24` adalah kode karakter `$` |
| `JWT secret minimal 32 byte` | Kunci terlalu pendek |
