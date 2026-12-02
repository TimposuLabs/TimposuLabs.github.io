---
sidebar_position: 15
title: 'Tambahan: JWT untuk API'
---

:::info Bab tambahan
Kursus tidak membahas JWT. Bab ini dan bab OAuth2 ditambahkan atas permintaan, dan seluruh kodenya dicoba pada project yang sama dengan bab-bab sebelumnya.
:::

## 🤔 Mengapa JWT?

Login dengan form memakai **sesi**: server mengingat pengguna, dan browser membawa cookie sesi. Itu cocok untuk halaman web. Untuk **API** yang dipakai aplikasi mobile atau layanan lain, pendekatan yang umum adalah **token**:

1. Klien menukar kredensial dengan **token**.
2. Klien mengirim token itu pada setiap request: `Authorization: Bearer <token>`.
3. Server memeriksa token, **tanpa menyimpan sesi** (*stateless*).

**JWT** (*JSON Web Token*) adalah format token yang berisi data pengguna dan **tanda tangan** digital.

## 🧬 Struktur JWT

Tiga bagian dipisahkan titik:

```
eyJhbGciOiJIUzI1NiJ9 . eyJpc3MiOiJrZWFtYW5hbi1kZW1vIiwic3ViIjoi... . <tanda tangan>
        header                         payload (klaim)                 signature
```

Pada percobaan, token milik `mary` berisi:

```json title="Header"
{"alg":"HS256"}
```

```json title="Payload"
{"iss":"keamanan-demo","sub":"mary","exp":1796187002,"iat":1796187001,"roles":["ROLE_KARYAWAN","ROLE_MANAJER"]}
```

| Klaim | Arti |
| --- | --- |
| `iss` | Penerbit token |
| `sub` | Subjek: pengguna |
| `iat`, `exp` | Waktu terbit dan waktu kedaluwarsa |
| `roles` | Klaim buatan kita: role pengguna |

:::danger Payload tidak dienkripsi
Header dan payload hanya di-*encode* dengan Base64, **bukan dienkripsi**. Siapa pun yang memegang token bisa membacanya, seperti yang kita lakukan di atas dengan `base64 -d`. **Jangan menaruh data rahasia di dalam JWT.** Tanda tangan hanya menjamin isinya **tidak diubah**: jika diubah satu huruf, token ditolak.
:::

## 🛠️ Rancangan

| Endpoint | Aturan |
| --- | --- |
| `POST /api/token` | Autentikasi dengan **HTTP Basic**, lalu mengembalikan token |
| `GET /api/saya` | Wajib membawa token |
| `GET /api/manajer` | Wajib token **dan** role `MANAJER` |
| Halaman web lain | Tetap memakai login dan sesi seperti sebelumnya |

Berarti kita butuh **tiga rantai filter** keamanan, masing-masing untuk bagian aplikasi yang berbeda.

## 1️⃣ Dependency

```xml title="pom.xml"
<dependency>
    <groupId>org.springframework.security</groupId>
    <artifactId>spring-security-oauth2-resource-server</artifactId>
    <version>7.2.0</version>
</dependency>
<dependency>
    <groupId>org.springframework.security</groupId>
    <artifactId>spring-security-oauth2-jose</artifactId>
    <version>7.2.0</version>
</dependency>
```

Dua modul ini membawa pustaka Nimbus JOSE untuk membuat dan memverifikasi JWT.

## 2️⃣ Kunci Rahasia

Token ditandatangani dengan algoritma **HS256**: satu kunci rahasia dipakai untuk menandatangani dan memverifikasi. Kunci dibaca dari environment variable, **tidak ditulis di kode**:

```bash
export JWT_SECRET='ganti-dengan-rahasia-acak-minimal-32-karakter'
export JWT_TTL=900
```

| Variabel | Arti |
| --- | --- |
| `JWT_SECRET` | Kunci rahasia. Gunakan nilai acak yang panjang, minimal 32 byte untuk HS256 |
| `JWT_TTL` | Masa berlaku token dalam detik. Bawaan kode: 900 (15 menit) |

## 3️⃣ Konfigurasi JWT dan Rantai Filter

```java title="config/JwtConfig.java"
package com.timposulabs.keamanan.config;

import com.nimbusds.jose.jwk.source.ImmutableSecret;
import jakarta.servlet.DispatcherType;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import org.springframework.core.env.Environment;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.oauth2.core.DelegatingOAuth2TokenValidator;
import org.springframework.security.oauth2.core.OAuth2TokenValidator;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtIssuerValidator;
import org.springframework.security.oauth2.jwt.JwtTimestampValidator;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class JwtConfig {

    public static final String ISSUER = "keamanan-demo";

    @Bean
    public SecretKey kunciJwt(Environment env) {
        byte[] rahasia = env.getRequiredProperty("JWT_SECRET").getBytes(StandardCharsets.UTF_8);
        return new SecretKeySpec(rahasia, "HmacSHA256");
    }

    @Bean
    public JwtEncoder jwtEncoder(SecretKey kunciJwt) {
        return new NimbusJwtEncoder(new ImmutableSecret<>(kunciJwt));
    }

    @Bean
    public JwtDecoder jwtDecoder(SecretKey kunciJwt) {
        NimbusJwtDecoder decoder = NimbusJwtDecoder.withSecretKey(kunciJwt)
                .macAlgorithm(MacAlgorithm.HS256)
                .build();

        OAuth2TokenValidator<Jwt> validator = new DelegatingOAuth2TokenValidator<>(
                new JwtTimestampValidator(Duration.ZERO),
                new JwtIssuerValidator(ISSUER));
        decoder.setJwtValidator(validator);
        return decoder;
    }

    /** Endpoint penukar kredensial menjadi token: memakai HTTP Basic. */
    @Bean
    @Order(1)
    public SecurityFilterChain rantaiToken(HttpSecurity http) throws Exception {
        http
                .securityMatcher("/api/token")
                .csrf(csrf -> csrf.disable())
                .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .dispatcherTypeMatchers(DispatcherType.FORWARD, DispatcherType.ERROR).permitAll()
                        .anyRequest().authenticated())
                .httpBasic(Customizer.withDefaults());
        return http.build();
    }

    /** API lain: wajib membawa token JWT. */
    @Bean
    @Order(2)
    public SecurityFilterChain rantaiApi(HttpSecurity http) throws Exception {
        JwtGrantedAuthoritiesConverter otoritas = new JwtGrantedAuthoritiesConverter();
        otoritas.setAuthoritiesClaimName("roles");
        otoritas.setAuthorityPrefix("");

        JwtAuthenticationConverter konverter = new JwtAuthenticationConverter();
        konverter.setJwtGrantedAuthoritiesConverter(otoritas);

        http
                .securityMatcher("/api/**")
                .csrf(csrf -> csrf.disable())
                .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .dispatcherTypeMatchers(DispatcherType.FORWARD, DispatcherType.ERROR).permitAll()
                        .requestMatchers("/api/manajer").hasRole("MANAJER")
                        .anyRequest().authenticated())
                .oauth2ResourceServer(oauth2 -> oauth2
                        .jwt(jwt -> jwt.jwtAuthenticationConverter(konverter)));
        return http.build();
    }
}
```

Penjelasan:

| Bagian | Arti |
| --- | --- |
| `JwtEncoder` | Membuat dan menandatangani token |
| `JwtDecoder` | Memverifikasi tanda tangan dan masa berlaku token yang masuk |
| `JwtTimestampValidator(Duration.ZERO)` | Toleransi selisih jam **nol**. Lihat bagian *Masa Berlaku* di bawah |
| `JwtIssuerValidator` | Hanya menerima token yang diterbitkan oleh `keamanan-demo` |
| `@Order(1)`, `@Order(2)` | Urutan rantai filter. **Rantai pertama yang cocok dipakai** |
| `securityMatcher(...)` | URL yang menjadi urusan rantai ini |
| `csrf.disable()` | Aman di sini: API ini tanpa cookie, sehingga tidak rentan CSRF. Lihat [bab CSRF](/spring/springframework/spring-security/csrf) |
| `STATELESS` | Spring Security tidak membuat atau memakai sesi |
| `httpBasic` | Autentikasi dengan nama pengguna dan password pada header |
| `oauth2ResourceServer().jwt()` | Menerima dan memverifikasi token Bearer |
| `JwtGrantedAuthoritiesConverter` | Menerjemahkan klaim `roles` menjadi role Spring. `setAuthorityPrefix("")` karena isinya sudah berawalan `ROLE_` |

Rantai ketiga adalah rantai web yang sudah ada. Beri `@Order(3)` agar berada **paling akhir**:

```java title="config/KeamananConfig.java"
@Bean
@Order(3)
public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    // ... aturan web yang sudah ada
}
```

Daftarkan `JwtConfig` pada konfigurasi root:

```java title="config/WebAppInitializer.java"
return new Class<?>[] {KeamananConfig.class, DatabaseConfig.class, JwtConfig.class};
```

## 4️⃣ Controller API

```java title="controller/ApiController.java"
package com.timposulabs.keamanan.controller;

import com.timposulabs.keamanan.config.JwtConfig;
import java.time.Instant;
import org.springframework.core.env.Environment;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ApiController {

    private final JwtEncoder jwtEncoder;
    private final long masaBerlakuDetik;

    public ApiController(JwtEncoder jwtEncoder, Environment env) {
        this.jwtEncoder = jwtEncoder;
        this.masaBerlakuDetik = env.getProperty("JWT_TTL", Long.class, 900L);
    }

    @PostMapping("/api/token")
    public String buatToken(Authentication autentikasi) {
        Instant sekarang = Instant.now();

        JwtClaimsSet klaim = JwtClaimsSet.builder()
                .issuer(JwtConfig.ISSUER)
                .issuedAt(sekarang)
                .expiresAt(sekarang.plusSeconds(masaBerlakuDetik))
                .subject(autentikasi.getName())
                .claim("roles", autentikasi.getAuthorities().stream()
                        .map(GrantedAuthority::getAuthority)
                        .filter(otoritas -> otoritas.startsWith("ROLE_"))
                        .toList())
                .build();

        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
        return jwtEncoder.encode(JwtEncoderParameters.from(header, klaim)).getTokenValue();
    }

    @GetMapping("/api/saya")
    public String saya(Authentication autentikasi) {
        return "Halo " + autentikasi.getName() + ", role: " + autentikasi.getAuthorities();
    }

    @GetMapping("/api/manajer")
    public String manajer() {
        return "Data khusus manajer";
    }
}
```

`@RestController` mengembalikan teks langsung sebagai isi response, tanpa view. Header `JwsHeader.with(MacAlgorithm.HS256)` wajib disebut, karena kita memakai kunci simetris.

:::warning Filter role pada klaim
Pada percobaan, `autentikasi.getAuthorities()` memuat **`FACTOR_PASSWORD`** selain `ROLE_KARYAWAN`. Itu penanda faktor autentikasi yang diperkenalkan Spring Security 7. Tanpa baris `filter(... startsWith("ROLE_"))`, penanda itu ikut tertulis ke klaim `roles`:

```json
"roles":["ROLE_KARYAWAN","FACTOR_PASSWORD"]
```

Masukkan hanya role ke dalam token.
:::

## ▶️ Uji

```bash
# 1. Tanpa token
curl -i http://localhost:8080/api/saya

# 2. Tukar kredensial dengan token
TOKEN=$(curl -s -X POST -u mary:test123 http://localhost:8080/api/token)

# 3. Pakai token
curl -H "Authorization: Bearer $TOKEN" http://localhost:8080/api/saya
curl -H "Authorization: Bearer $TOKEN" http://localhost:8080/api/manajer
```

| Percobaan | Hasil |
| --- | --- |
| `GET /api/saya` tanpa token | **401**, dengan header `WWW-Authenticate: Bearer ...` |
| `POST /api/token` tanpa kredensial | 401 |
| `POST /api/token` dengan password salah | 401 |
| `POST /api/token` dengan `john:test123` | Token, tiga bagian dipisah titik |
| `GET /api/saya` dengan token `john` | 200: `Halo john, role: [...]` |
| `GET /api/manajer` dengan token `john` | **403** |
| `GET /api/manajer` dengan token `mary` | 200: `Data khusus manajer` |
| Token yang satu hurufnya diubah | **401**, `Signed JWT rejected: Invalid signature` |
| `GET /` (halaman web) tanpa login | Tetap 302 ke halaman login |

Halaman web dan API hidup berdampingan, masing-masing dengan rantai filternya sendiri.

## ⏳ Masa Berlaku Token

Pada percobaan dengan `JWT_TTL=1` (1 detik):

| Decoder | 3 detik kemudian |
| --- | --- |
| Dengan `JwtTimestampValidator(Duration.ZERO)` | **401**: `Jwt expired at ...` |
| Decoder **bawaan**, tanpa validator kustom | **200**: token yang sudah kedaluwarsa masih diterima |

Decoder bawaan memberi **toleransi selisih jam (*clock skew*)** sehingga token yang baru kedaluwarsa masih lolos. Itu wajar untuk sistem terdistribusi dengan jam yang tidak persis sama. Karena itu validator pada `JwtConfig` menuliskan toleransi secara eksplisit. Pilih nilainya dengan sadar, jangan mewarisi bawaan tanpa tahu.

## ⚠️ Batasan JWT

| Hal | Penjelasan |
| --- | --- |
| **Tidak bisa dicabut** | Server tidak menyimpan sesi, sehingga token yang sudah terbit tetap sah sampai kedaluwarsa. Pakai masa berlaku **pendek** |
| **Kunci bersama** | HS256 memakai satu rahasia untuk menandatangani dan memverifikasi. Jika banyak layanan harus memverifikasi token, pertimbangkan algoritma asimetris (RS256) agar hanya penerbit yang memegang kunci privat. Pilihan ini tidak dicoba di sini |
| **Jangan simpan di tempat sembarangan** | Token berlaku seperti kata sandi selama belum kedaluwarsa. Kirim hanya lewat HTTPS |
| **Bukan untuk semua kasus** | Untuk aplikasi web berbasis browser, sesi dan cookie biasanya lebih sederhana dan lebih mudah dicabut |
