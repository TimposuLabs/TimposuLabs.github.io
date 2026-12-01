---
sidebar_position: 13
title: 'Membuat Token Saat Login'
---

Materi ini melanjutkan project dengan [login JPA](/spring/springboot/springboot-rest-security/login-dengan-jpa) dan [response error JSON](/spring/springboot/springboot-rest-security/error-401-403-json).

:::note
Setelah materi ini selesai, endpoint login sudah ada, tetapi token baru **bisa dipakai** setelah materi berikutnya. Selesaikan keduanya sebelum menguji hak akses.
:::

## 1️⃣ Dependency

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security-oauth2-resource-server</artifactId>
</dependency>
```

Dependency ini membawa dukungan resource server dan library **Nimbus** untuk membuat serta memeriksa JWT.

## 2️⃣ Kunci Rahasia

Buat kunci acak **32 byte** dalam format Base64:

```bash
# macOS, Linux, atau Git Bash
export JWT_SECRET=$(openssl rand -base64 32)
```

```powershell
# PowerShell 7
$env:JWT_SECRET = [Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

Tambahkan ke `application.properties`:

```properties
app.jwt.secret=${JWT_SECRET}
app.jwt.issuer=toko-api
app.jwt.masa-berlaku=15m
```

:::danger
Jangan menulis kunci di source code atau menyimpannya di Git. Kunci buatan manusia seperti `rahasia123` mudah ditebak. Di produksi, gunakan penyimpanan *secret*.
:::

:::note
Perintah di atas membuat kunci **baru** setiap dijalankan. Jika aplikasi dijalankan ulang dengan kunci berbeda, token lama tidak berlaku.
:::

## 3️⃣ Properties

`security/JwtProperties.java`:

```java
package com.timposulabs.restcrud.security;

import java.time.Duration;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app.jwt")
public record JwtProperties(String secret, String issuer, Duration masaBerlaku) {
}
```

`15m` otomatis dikonversi menjadi `Duration` 15 menit. Lihat [Custom Properties](/spring/springboot/springboot-quickstart/custom-properties).

## 4️⃣ Konfigurasi JWT

`security/JwtConfig.java`:

```java
package com.timposulabs.restcrud.security;

import com.nimbusds.jose.jwk.source.ImmutableSecret;
import java.util.Base64;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtValidators;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;

@Configuration
@EnableConfigurationProperties(JwtProperties.class)
public class JwtConfig {

    @Bean
    SecretKey jwtSecretKey(JwtProperties properties) {
        byte[] kunci = Base64.getDecoder().decode(properties.secret());
        if (kunci.length < 32) {
            throw new IllegalStateException("JWT secret minimal 32 byte");
        }
        return new SecretKeySpec(kunci, "HmacSHA256");
    }

    @Bean
    JwtEncoder jwtEncoder(SecretKey jwtSecretKey) {
        return new NimbusJwtEncoder(new ImmutableSecret<>(jwtSecretKey));
    }

    @Bean
    JwtDecoder jwtDecoder(SecretKey jwtSecretKey, JwtProperties properties) {
        NimbusJwtDecoder decoder = NimbusJwtDecoder.withSecretKey(jwtSecretKey)
                .macAlgorithm(MacAlgorithm.HS256)
                .build();
        decoder.setJwtValidator(JwtValidators.createDefaultWithIssuer(properties.issuer()));
        return decoder;
    }

    @Bean
    JwtAuthenticationConverter jwtAuthenticationConverter() {
        JwtGrantedAuthoritiesConverter authorities = new JwtGrantedAuthoritiesConverter();
        authorities.setAuthoritiesClaimName("roles");
        authorities.setAuthorityPrefix("");

        JwtAuthenticationConverter converter = new JwtAuthenticationConverter();
        converter.setJwtGrantedAuthoritiesConverter(authorities);
        return converter;
    }

    @Bean
    AuthenticationManager authenticationManager(AuthenticationConfiguration configuration)
            throws Exception {
        return configuration.getAuthenticationManager();
    }
}
```

| Bean | Tugas |
| --- | --- |
| `JwtEncoder` | **Membuat** token |
| `JwtDecoder` | **Memeriksa** tanda tangan, algoritma, masa berlaku, dan penerbit |
| `JwtAuthenticationConverter` | Mengubah claim `roles` menjadi authority |
| `AuthenticationManager` | Memeriksa username dan password |

Converter diperlukan karena secara bawaan Spring Security membaca claim *scope* dan menambahkan awalan `SCOPE_`. Kita membaca claim `roles` tanpa awalan tambahan, sebab nilainya sudah berawalan `ROLE_`.

## 5️⃣ Pembuat Token

`security/TokenService.java`:

```java
package com.timposulabs.restcrud.security;

import java.time.Instant;
import java.util.List;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;

@Service
public class TokenService {

    private final JwtEncoder encoder;
    private final JwtProperties properties;

    public TokenService(JwtEncoder encoder, JwtProperties properties) {
        this.encoder = encoder;
        this.properties = properties;
    }

    public String buatToken(Authentication authentication) {
        Instant sekarang = Instant.now();

        List<String> roles = authentication.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .filter(authority -> authority.startsWith("ROLE_"))
                .sorted()
                .toList();

        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer(properties.issuer())
                .subject(authentication.getName())
                .issuedAt(sekarang)
                .expiresAt(sekarang.plus(properties.masaBerlaku()))
                .claim("roles", roles)
                .build();

        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();

        return encoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
    }

    public long masaBerlakuDetik() {
        return properties.masaBerlaku().toSeconds();
    }
}
```

:::note
Filter `ROLE_` diperlukan. Pada percobaan tanpa filter ini, claim `roles` untuk `aco` berisi `["FACTOR_PASSWORD", "ROLE_STAF"]`. Spring Security 7 menambahkan authority yang menandai cara login, dan itu bukan role.
:::

## 6️⃣ Request dan Response

`security/LoginRequest.java`:

```java
package com.timposulabs.restcrud.security;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record LoginRequest(
        @NotBlank(message = "Username wajib diisi")
        @Size(max = 50, message = "Username maksimal 50 karakter")
        String username,

        @NotBlank(message = "Password wajib diisi")
        @Size(max = 72, message = "Password maksimal 72 karakter")
        String password) {
}
```

BCrypt hanya memproses sampai **72 byte**. `@Size` menghitung karakter, sehingga password dengan karakter non-ASCII bisa melebihi 72 byte walaupun lolos validasi ini.

`security/TokenResponse.java`:

```java
package com.timposulabs.restcrud.security;

public record TokenResponse(String accessToken, String tokenType, long expiresIn) {
}
```

## 7️⃣ Endpoint Login

`security/AuthController.java`:

```java
package com.timposulabs.restcrud.security;

import jakarta.validation.Valid;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final TokenService tokenService;

    public AuthController(AuthenticationManager authenticationManager, TokenService tokenService) {
        this.authenticationManager = authenticationManager;
        this.tokenService = tokenService;
    }

    @PostMapping("/login")
    public ResponseEntity<TokenResponse> login(@Valid @RequestBody LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                UsernamePasswordAuthenticationToken.unauthenticated(
                        request.username(), request.password()));

        TokenResponse response = new TokenResponse(
                tokenService.buatToken(authentication), "Bearer",
                tokenService.masaBerlakuDetik());

        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(response);
    }
}
```

* `AuthenticationManager` memakai [`UserDetailsService`](/spring/springboot/springboot-rest-security/login-dengan-jpa) kita. **Kita tidak membandingkan password sendiri.**
* `Cache-Control: no-store` meminta agar response berisi token tidak disimpan di cache.

## 8️⃣ Jebakan: Password Salah Menjadi `500`

Jika password salah, `authenticate` melempar `AuthenticationException` **di dalam controller**. Handler `Exception.class` di `GlobalExceptionHandler` menangkapnya, sehingga hasilnya:

```json
{"status":500,"pesan":"Terjadi kesalahan pada server","waktu":"..."}
```

Tambahkan handler khusus di `GlobalExceptionHandler`:

```java
@ExceptionHandler(AuthenticationException.class)
public ResponseEntity<ErrorResponse> gagalLogin(AuthenticationException e) {
    return buat(HttpStatus.UNAUTHORIZED, "Username atau password salah");
}
```

Import: `org.springframework.security.core.AuthenticationException`.

Pesannya sama untuk username yang tidak ada dan password yang salah.
