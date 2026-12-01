---
sidebar_position: 11
title: 'Swagger UI dan CORS'
---

Dua kebutuhan ini sering muncul setelah API diamankan: dokumentasinya ikut terkunci, dan aplikasi frontend di alamat lain tidak bisa mengaksesnya.

## 📘 Bagian 1: Swagger UI

Pasang dependency springdoc seperti pada materi [OpenAPI dan Swagger UI](/spring/springboot/springboot-rest-crud/openapi-dan-swagger):

```xml
<dependency>
    <groupId>org.springdoc</groupId>
    <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
    <version>3.2.1</version>
</dependency>
```

Karena aturan kita `denyAll`, alamat dokumentasi seperti `/swagger-ui/index.html` dan `/v3/api-docs` menghasilkan **`401`** untuk pengunjung tanpa login.

### 1️⃣ Izinkan Alamat Dokumentasi

Tambahkan sebagai aturan **pertama** di `authorizeHttpRequests`:

```java
.requestMatchers("/swagger-ui.html", "/swagger-ui/**",
        "/v3/api-docs", "/v3/api-docs/**", "/v3/api-docs.yaml").permitAll()
```

Endpoint `/api/produk` **tetap** membutuhkan login. Jika alamat dokumentasi Anda [diubah](/spring/springboot/springboot-rest-crud/openapi-dan-swagger), sesuaikan aturan ini.

:::warning
Dengan `permitAll`, siapa pun bisa melihat struktur API Anda. Ini cocok untuk development. Di produksi, matikan dokumentasi atau batasi aksesnya.
:::

### 2️⃣ Tombol Authorize

Agar kredensial bisa diisi di Swagger UI, deskripsikan skema keamanannya. `security/OpenApiConfig.java`:

```java
package com.timposulabs.restcrud.security;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(security = @SecurityRequirement(name = "basicAuth"))
@SecurityScheme(name = "basicAuth", type = SecuritySchemeType.HTTP, scheme = "basic")
public class OpenApiConfig {
}
```

Dokumen `/v3/api-docs` sekarang memuat skema `basicAuth`. Di Swagger UI, klik **Authorize**, isi username dan password, lalu coba endpoint.

Anotasi ini hanya **mendeskripsikan** keamanan. Yang melindungi API tetap `SecurityFilterChain`.

## 🌍 Bagian 2: CORS

### Apa itu CORS?

Browser membatasi JavaScript untuk membaca response dari **origin lain**. Origin ditentukan oleh skema, host, dan port. Jadi frontend di `http://localhost:3000` dan API di `http://localhost:8080` **berbeda origin**.

**CORS** adalah cara server menyatakan origin mana yang diizinkan.

Sebelum request tertentu, misalnya yang membawa header `Authorization`, browser mengirim **preflight**: request `OPTIONS` **tanpa kredensial**. Tanpa konfigurasi CORS, preflight kita ditolak `401`, sehingga request asli tidak pernah dikirim browser.

### 1️⃣ Konfigurasi

Tambahkan di `KeamananConfig`:

```java
@Bean
CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration config = new CorsConfiguration();
    config.setAllowedOrigins(List.of("http://localhost:3000"));
    config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE"));
    config.setAllowedHeaders(List.of("Authorization", "Content-Type"));

    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/api/**", config);
    return source;
}
```

Lalu aktifkan di `filterChain`:

```java
http.cors(Customizer.withDefaults());
```

Import:

```java
import java.util.List;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
```

### 2️⃣ Uji Preflight

Perilaku preflight bisa ditiru dengan `curl`:

```bash
curl -i -X OPTIONS http://localhost:8080/api/produk \
  -H 'Origin: http://localhost:3000' \
  -H 'Access-Control-Request-Method: GET' \
  -H 'Access-Control-Request-Headers: authorization'
```

| Percobaan | Sebelum konfigurasi | Sesudah konfigurasi |
| --- | --- | --- |
| Preflight dari `http://localhost:3000` | `401` | `200` dengan header `Access-Control-Allow-*` |
| Preflight dari origin lain | `401` | `403`, `Invalid CORS request` |

Setelah dikonfigurasi, response `GET`, termasuk yang `401`, memuat `Access-Control-Allow-Origin` untuk origin yang diizinkan. Dengan begitu, frontend bisa membaca pesan errornya.

:::danger
**CORS bukan pengamanan API.** CORS hanya mengatur perilaku browser. `curl` tanpa header `Origin` tetap bisa mengakses API selama kredensialnya benar. Autentikasi dan otorisasi tetap wajib.
:::

:::warning
Daftarkan origin secara **spesifik**. Hindari mengizinkan semua origin, apalagi bersama pengiriman kredensial otomatis. Perhatikan juga catatan [CSRF](/spring/springboot/springboot-rest-security/csrf-aturan-bawaan-dan-test) jika API diakses dari browser.
:::

## 🎉 Selanjutnya

REST API sekarang punya autentikasi, otorisasi per role, password yang di-hash, response error yang konsisten, dan dokumentasi yang bisa dipakai. Selama ini password dikirim di setiap request. Berikutnya kita beralih ke token, dimulai dari [Konsep JWT](/spring/springboot/springboot-rest-security/konsep-jwt).
