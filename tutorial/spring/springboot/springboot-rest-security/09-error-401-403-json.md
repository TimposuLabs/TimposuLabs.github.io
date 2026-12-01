---
sidebar_position: 9
title: 'Response 401 dan 403 dalam JSON'
---

Penolakan dari Spring Security tidak melewati [`GlobalExceptionHandler`](/spring/springboot/springboot-rest-crud/global-exception-handling), karena terjadi di **filter**. Pada percobaan sebelumnya, response `401` dan `403` tidak memiliki body JSON. Kita samakan formatnya dengan error lain.

## 🧩 Dua Komponen

| Interface | Dipanggil ketika | Status |
| --- | --- | --- |
| `AuthenticationEntryPoint` | Belum terautentikasi, atau kredensial salah | `401` |
| `AccessDeniedHandler` | Sudah terautentikasi, tetapi tidak berhak | `403` |

## 1️⃣ Class Penulis Response

`security/ResponKeamananJson.java`:

```java
package com.timposulabs.restcrud.security;

import com.timposulabs.restcrud.rest.ErrorResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.time.Instant;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.stereotype.Component;
import tools.jackson.databind.json.JsonMapper;

@Component
public class ResponKeamananJson implements AuthenticationEntryPoint, AccessDeniedHandler {

    private final JsonMapper jsonMapper;

    public ResponKeamananJson(JsonMapper jsonMapper) {
        this.jsonMapper = jsonMapper;
    }

    // belum terautentikasi
    @Override
    public void commence(HttpServletRequest request, HttpServletResponse response,
            AuthenticationException exception) throws IOException {
        response.setHeader(HttpHeaders.WWW_AUTHENTICATE, "Basic realm=\"Realm\"");
        tulis(response, HttpStatus.UNAUTHORIZED, "Autentikasi diperlukan atau tidak valid");
    }

    // sudah terautentikasi, tetapi tidak berhak
    @Override
    public void handle(HttpServletRequest request, HttpServletResponse response,
            AccessDeniedException exception) throws IOException {
        tulis(response, HttpStatus.FORBIDDEN, "Akses ditolak");
    }

    private void tulis(HttpServletResponse response, HttpStatus status, String pesan)
            throws IOException {
        response.setStatus(status.value());
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        response.setCharacterEncoding("UTF-8");
        jsonMapper.writeValue(response.getOutputStream(),
                new ErrorResponse(status.value(), pesan, Instant.now()));
    }
}
```

:::tip
Pesannya sengaja **tetap**. Jangan mengirim `exception.getMessage()`, dan jangan membedakan "username tidak ada" dengan "password salah". Perbedaan itu membantu penyerang menebak akun.
:::

## 2️⃣ Pasang di Konfigurasi

Ubah parameter `filterChain`:

```java
@Bean
SecurityFilterChain filterChain(HttpSecurity http, ResponKeamananJson responJson)
        throws Exception {
```

Ganti baris `http.httpBasic(Customizer.withDefaults());` dengan:

```java
http.httpBasic(basic -> basic.authenticationEntryPoint(responJson));
http.exceptionHandling(handling -> handling
        .authenticationEntryPoint(responJson)
        .accessDeniedHandler(responJson));
```

Entry point dipasang di dua tempat: `httpBasic` menangani **kredensial yang salah**, sedangkan `exceptionHandling` menangani request yang ditolak karena **belum login**.

Header `WWW-Authenticate` ditulis ulang karena entry point bawaan HTTP Basic kita ganti.

## 3️⃣ Uji Coba

| Percobaan | Status | Pesan |
| --- | --- | --- |
| Tanpa login | `401` | `Autentikasi diperlukan atau tidak valid` |
| Password salah | `401` | Sama |
| Username tidak ada | `401` | Sama |
| `aco` menghapus produk | `403` | `Akses ditolak` |
| `ucup` membuka `/api/lain` | `403` | `Akses ditolak` |

Contoh:

```
HTTP/1.1 401
WWW-Authenticate: Basic realm="Realm"
Content-Type: application/json;charset=UTF-8
```

```json
{"status":401,"pesan":"Autentikasi diperlukan atau tidak valid","waktu":"2026-12-01T04:41:49.293859600Z"}
```

Hak akses tidak berubah. Yang berubah hanya bentuk response penolakannya.
