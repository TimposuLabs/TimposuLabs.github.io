---
sidebar_position: 5
title: 'Global Exception Handling'
---

Menyalin handler ke setiap controller membuat kode berulang. **`@RestControllerAdvice`** memindahkannya ke satu tempat yang berlaku untuk banyak controller.

`@RestControllerAdvice` adalah gabungan `@ControllerAdvice` dan `@ResponseBody`.

## 1️⃣ Pindahkan Handler

**Hapus** method `@ExceptionHandler` beserta import-nya dari `PelangganRestController`.

Buat satu exception lagi, `rest/PermintaanTidakValidException.java`. Exception ini dipakai pada materi PATCH:

```java
package com.timposulabs.restcrud.rest;

public class PermintaanTidakValidException extends RuntimeException {

    public PermintaanTidakValidException(String pesan) {
        super(pesan);
    }
}
```

## 2️⃣ Handler Global

`rest/GlobalExceptionHandler.java`:

```java
package com.timposulabs.restcrud.rest;

import java.time.Instant;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

@RestControllerAdvice
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    @ExceptionHandler(DataTidakDitemukanException.class)
    public ResponseEntity<ErrorResponse> tidakDitemukan(DataTidakDitemukanException e) {
        return buat(HttpStatus.NOT_FOUND, e.getMessage());
    }

    @ExceptionHandler(PermintaanTidakValidException.class)
    public ResponseEntity<ErrorResponse> tidakValid(PermintaanTidakValidException e) {
        return buat(HttpStatus.BAD_REQUEST, e.getMessage());
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> takTerduga(Exception e) {
        log.error("Kesalahan tak terduga", e);
        return buat(HttpStatus.INTERNAL_SERVER_ERROR, "Terjadi kesalahan pada server");
    }

    // dipakai untuk error bawaan Spring MVC, misalnya 400, 404, 405, dan 415
    @Override
    protected ResponseEntity<Object> handleExceptionInternal(Exception ex, Object body,
            HttpHeaders headers, HttpStatusCode statusCode, WebRequest request) {
        String pesan = statusCode.is4xxClientError()
                ? "Permintaan tidak dapat diproses"
                : "Terjadi kesalahan pada server";
        ErrorResponse error = new ErrorResponse(statusCode.value(), pesan, Instant.now());
        return ResponseEntity.status(statusCode).headers(headers).body(error);
    }

    private ResponseEntity<ErrorResponse> buat(HttpStatus status, String pesan) {
        return ResponseEntity.status(status)
                .body(new ErrorResponse(status.value(), pesan, Instant.now()));
    }
}
```

## 3️⃣ Hasil

| Request | Status | Pesan |
| --- | --- | --- |
| `GET /api/pelanggan/999` | `404` | `Pelanggan tidak ditemukan: 999` |
| `GET /api/pelanggan/abc` | `400` | `Permintaan tidak dapat diproses` |
| `POST /api/pelanggan` | `405` | `Permintaan tidak dapat diproses` |
| `GET /api/tidak-ada` | `404` | `Permintaan tidak dapat diproses` |

## 🛡️ Mengapa Ditulis Seperti Ini?

Cara singkat yang sering ditemui adalah satu handler `Exception.class` yang mengirim `e.getMessage()` dengan status `400`. Cara itu bermasalah:

* **Membocorkan detail internal**, misalnya nama tabel atau query SQL.
* **Status menjadi salah.** Kesalahan server dilaporkan sebagai kesalahan client, dan `405` atau `415` ikut berubah menjadi `400`.

Solusi di atas:

* Mewarisi `ResponseEntityExceptionHandler`, sehingga error bawaan Spring MVC **mempertahankan statusnya**.
* Untuk kesalahan tak terduga, client menerima `500` dengan pesan **tetap**. Detailnya dicatat di **log server**.

Hasil uji ketika sebuah method melempar exception berisi teks rahasia:

```json
{"status":500,"pesan":"Terjadi kesalahan pada server","waktu":"..."}
```

:::info
Spring juga menyediakan **`ProblemDetail`**, format error standar (RFC 9457). Seri ini memakai `record` sendiri agar mudah dipahami.
:::

:::warning
Jika nanti memakai Spring Security, periksa kembali handler `Exception.class`. Handler seperti ini bisa ikut menangkap `AccessDeniedException` yang dilempar dari keamanan tingkat method.
:::
