---
sidebar_position: 17
title: 'Membuat Authorization Server'
---

Buat **project baru** yang terpisah dari API.

| Pilihan Spring Initializr | Nilai |
| --- | --- |
| Group | `com.timposulabs` |
| Artifact | `authserver` |
| Package name | `com.timposulabs.authserver` |
| Spring Boot | Versi 4 yang stabil |
| Java | 21 |

## 1️⃣ Dependency

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security-oauth2-authorization-server</artifactId>
</dependency>
```

Contoh di seri ini sudah dicoba dengan Spring Boot **4.0.1**.

## 2️⃣ Konfigurasi dan Client

`application.properties`:

```properties
spring.application.name=authserver
server.port=9000

spring.security.oauth2.authorizationserver.issuer=http://localhost:9000

# client 1: aplikasi web, mewakili user yang login
spring.security.oauth2.authorizationserver.client.toko-web.registration.client-id=toko-web
spring.security.oauth2.authorizationserver.client.toko-web.registration.client-authentication-methods=none
spring.security.oauth2.authorizationserver.client.toko-web.registration.authorization-grant-types=authorization_code
spring.security.oauth2.authorizationserver.client.toko-web.registration.redirect-uris=http://127.0.0.1:3000/callback
spring.security.oauth2.authorizationserver.client.toko-web.registration.scopes=openid
spring.security.oauth2.authorizationserver.client.toko-web.require-proof-key=true
spring.security.oauth2.authorizationserver.client.toko-web.token.access-token-time-to-live=15m

# client 2: aplikasi laporan, bertindak atas namanya sendiri
spring.security.oauth2.authorizationserver.client.toko-laporan.registration.client-id=toko-laporan
spring.security.oauth2.authorizationserver.client.toko-laporan.registration.client-secret={noop}${LAPORAN_CLIENT_SECRET}
spring.security.oauth2.authorizationserver.client.toko-laporan.registration.client-authentication-methods=client_secret_basic
spring.security.oauth2.authorizationserver.client.toko-laporan.registration.authorization-grant-types=client_credentials
spring.security.oauth2.authorizationserver.client.toko-laporan.registration.scopes=produk.baca
spring.security.oauth2.authorizationserver.client.toko-laporan.token.access-token-time-to-live=15m
```

### Dua Jenis Client

| | `toko-web` | `toko-laporan` |
| --- | --- | --- |
| Jenis | **Public**: tidak bisa menyimpan rahasia | **Confidential**: berjalan di server |
| Autentikasi client | `none`, diamankan dengan **PKCE** | `client_secret_basic` |
| Grant | `authorization_code` | `client_credentials` |

Aplikasi yang kodenya berada di perangkat user, misalnya SPA atau aplikasi mobile, tidak bisa menyembunyikan *client secret*.

* **`redirect-uris`**: alamat yang boleh menerima *authorization code*. Harus didaftarkan lebih dulu.
* **`{noop}`**: secret disimpan tanpa hash, **hanya untuk latihan**.

Buat secret acak sebelum menjalankan:

```bash
export LAPORAN_CLIENT_SECRET=$(openssl rand -hex 24)
```

Catat nilainya, karena akan dipakai saat meminta token dari terminal lain.

## 3️⃣ User Latihan

`PenggunaConfig.java`:

```java
package com.timposulabs.authserver;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;

@Configuration
public class PenggunaConfig {

    @Bean
    UserDetailsService userDetailsService() {
        UserDetails aco = User.builder()
                .username("aco")
                .password("{noop}latihan123")
                .roles("STAF")
                .build();

        UserDetails ade = User.builder()
                .username("ade")
                .password("{noop}latihan123")
                .roles("STAF", "MANAJER")
                .build();

        UserDetails ucup = User.builder()
                .username("ucup")
                .password("{noop}latihan123")
                .roles("STAF", "MANAJER", "ADMIN")
                .build();

        return new InMemoryUserDetailsManager(aco, ade, ucup);
    }
}
```

Di project nyata, data user bisa dimuat dari database dengan [`UserDetailsService` sendiri](/spring/springboot/springboot-rest-security/login-dengan-jpa), dengan password yang [di-hash](/spring/springboot/springboot-rest-security/bcrypt).

## 4️⃣ Menyesuaikan Isi Token

`TokenConfig.java`:

```java
package com.timposulabs.authserver;

import java.util.List;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.core.AuthorizationGrantType;
import org.springframework.security.oauth2.server.authorization.OAuth2TokenType;
import org.springframework.security.oauth2.server.authorization.token.JwtEncodingContext;
import org.springframework.security.oauth2.server.authorization.token.OAuth2TokenCustomizer;

@Configuration
public class TokenConfig {

    @Bean
    OAuth2TokenCustomizer<JwtEncodingContext> tokenCustomizer() {
        return context -> {
            if (!OAuth2TokenType.ACCESS_TOKEN.equals(context.getTokenType())) {
                return;
            }
            // token ini ditujukan untuk API toko
            context.getClaims().audience(List.of("toko-api"));

            // role hanya untuk token yang mewakili user
            if (AuthorizationGrantType.AUTHORIZATION_CODE.equals(context.getAuthorizationGrantType())) {
                List<String> roles = context.getPrincipal().getAuthorities().stream()
                        .map(GrantedAuthority::getAuthority)
                        .filter(authority -> authority.startsWith("ROLE_"))
                        .sorted()
                        .toList();
                context.getClaims().claim("roles", roles);
            }
        };
    }
}
```

* **`aud`** (*audience*) menyatakan **untuk API mana** token dibuat. API kita akan menolak token dengan audience lain.
* Claim **`roles`** hanya ditambahkan untuk token yang mewakili user.

Tidak ada konfigurasi `SecurityFilterChain` yang perlu ditulis. Spring Boot menyiapkan endpoint OAuth dan halaman login secara otomatis.

## 5️⃣ Jalankan dan Periksa

```bash
./mvnw spring-boot:run
curl http://localhost:9000/.well-known/openid-configuration
```

Potongan hasilnya:

| Properti | Nilai |
| --- | --- |
| `issuer` | `http://localhost:9000` |
| `authorization_endpoint` | `http://localhost:9000/oauth2/authorize` |
| `token_endpoint` | `http://localhost:9000/oauth2/token` |
| `jwks_uri` | `http://localhost:9000/oauth2/jwks` |
| `code_challenge_methods_supported` | `S256` |

`grant_types_supported` menampilkan grant yang **didukung server**. Setiap client hanya bisa memakai grant yang didaftarkan untuknya.

`/oauth2/jwks` berisi **kunci publik** untuk memeriksa tanda tangan. Kunci privatnya tetap di server.

:::note
Dengan konfigurasi bawaan ini, pasangan kunci dibuat **baru setiap kali server dijalankan**.
:::
