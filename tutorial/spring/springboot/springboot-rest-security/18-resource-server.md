---
sidebar_position: 18
title: 'API sebagai Resource Server'
---

Sekarang API katalog produk **berhenti menerbitkan token** dan hanya memeriksanya.

:::tip
Salin project API Anda sebelum memulai, agar versi [JWT](/spring/springboot/springboot-rest-security/memvalidasi-token) tetap tersimpan.
:::

## 1️⃣ Hapus yang Tidak Dipakai

Dari package `security`:

* `AuthController`, `LoginRequest`, `TokenResponse`
* `TokenService`, `JwtConfig`, `JwtProperties`
* `AkunUserDetailsService`

Hapus juga:

* `entity/Akun` dan `dao/AkunRepository`.
* Method `gagalLogin` di `GlobalExceptionHandler`, beserta import `AuthenticationException`.
* Semua properti `app.jwt.*`.

Di `KeamananConfig`, hapus aturan `permitAll` untuk `/api/auth/login`.

Dependency `spring-boot-starter-security-oauth2-resource-server` **tetap dipakai**. Tabel `akun` tidak lagi dibaca oleh API.

## 2️⃣ Konfigurasi

Tambahkan ke `application.properties`:

```properties
spring.security.oauth2.resourceserver.jwt.issuer-uri=http://localhost:9000
spring.security.oauth2.resourceserver.jwt.audiences=toko-api
```

| Properti | Fungsi |
| --- | --- |
| `issuer-uri` | Alamat Authorization Server. Dari sini API menemukan kunci publik, dan nilai `iss` token diperiksa |
| `audiences` | Menolak token yang tidak ditujukan untuk API ini |

API **tidak lagi menyimpan kunci rahasia**. `JWT_SECRET` tidak diperlukan.

:::warning
Jangan lewatkan `audiences`. Tanpanya, token dari penerbit yang sama tetapi dimaksudkan untuk API lain bisa ikut diterima.
:::

## 3️⃣ Menerjemahkan Claim

Token bisa membawa **scope** dan **role**. `security/OtoritasTokenConfig.java`:

```java
package com.timposulabs.restcrud.security;

import java.util.ArrayList;
import java.util.List;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;

@Configuration
public class OtoritasTokenConfig {

    @Bean
    JwtAuthenticationConverter jwtAuthenticationConverter() {
        // claim "scope" menjadi authority berawalan SCOPE_
        JwtGrantedAuthoritiesConverter dariScope = new JwtGrantedAuthoritiesConverter();

        JwtAuthenticationConverter converter = new JwtAuthenticationConverter();
        converter.setJwtGrantedAuthoritiesConverter(jwt -> {
            List<GrantedAuthority> authorities = new ArrayList<>(dariScope.convert(jwt));

            List<String> roles = jwt.getClaimAsStringList("roles");
            if (roles != null) {
                roles.forEach(role -> authorities.add(new SimpleGrantedAuthority(role)));
            }
            return authorities;
        });
        return converter;
    }
}
```

## 4️⃣ Aturan Akses

Hanya aturan `GET` yang berubah, agar aplikasi laporan bisa membaca data:

```java
.requestMatchers(HttpMethod.GET, "/api/produk/**")
        .hasAnyAuthority("ROLE_STAF", "SCOPE_produk.baca")
```

| Request | Boleh |
| --- | --- |
| `GET` | User ber-role `STAF`, **atau** client dengan scope `produk.baca` |
| `POST`, `PUT`, `PATCH` | User ber-role `MANAJER` |
| `DELETE` | User ber-role `ADMIN` |

:::warning
Berikan scope seperlunya. Jika `toko-web` boleh meminta `produk.baca`, user **tanpa** role `STAF` bisa membaca data lewat scope tersebut, karena aturan di atas memakai "atau". Karena itu `toko-web` di latihan ini hanya meminta `openid`.
:::

Konfigurasi `oauth2ResourceServer`, response error JSON, CORS, dan `STATELESS` **tidak berubah**.

## 5️⃣ Swagger UI

Anotasi `bearerAuth` pada `OpenApiConfig` tetap bisa dipakai: tempel access token pada tombol **Authorize**.

## 6️⃣ Jalankan

Jalankan Authorization Server (port `9000`) dan API (port `8080`) di dua terminal.

| Kondisi yang dicoba | Hasil |
| --- | --- |
| API dijalankan saat Authorization Server **mati** | API tetap start |
| Request dengan token pada kondisi tersebut | `401`. Log memuat `Unable to resolve the Configuration with the provided Issuer` |
| Authorization Server menyusul dijalankan | Token bisa divalidasi |
| Authorization Server dimatikan setelah API pernah memvalidasi token | Token yang diuji **masih diterima** |

API menyimpan kunci publik untuk sementara, sehingga tidak menghubungi Authorization Server pada setiap request.

:::tip
Jika semua token ditolak `401`, periksa: Authorization Server berjalan, `issuer-uri` sama persis dengan claim `iss`, dan `aud` cocok.
:::
