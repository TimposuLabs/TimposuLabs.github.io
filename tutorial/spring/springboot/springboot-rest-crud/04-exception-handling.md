---
sidebar_position: 4
title: 'Exception Handling'
---

Target kita: data yang tidak ada menghasilkan `404` dengan pesan JSON yang jelas.

## 1️⃣ Format Error

`rest/ErrorResponse.java`:

```java
package com.timposulabs.restcrud.rest;

import java.time.Instant;

public record ErrorResponse(int status, String pesan, Instant waktu) {
}
```

## 2️⃣ Exception Khusus

`rest/DataTidakDitemukanException.java`:

```java
package com.timposulabs.restcrud.rest;

public class DataTidakDitemukanException extends RuntimeException {

    public DataTidakDitemukanException(String pesan) {
        super(pesan);
    }
}
```

## 3️⃣ Lempar Exception

Ubah method `satu`:

```java
@GetMapping("/pelanggan/{indeks}")
public Pelanggan satu(@PathVariable("indeks") int indeks) {
    if (indeks < 0 || indeks >= daftar.size()) {
        throw new DataTidakDitemukanException("Pelanggan tidak ditemukan: " + indeks);
    }
    return daftar.get(indeks);
}
```

## 4️⃣ `@ExceptionHandler`

Tambahkan di controller yang sama:

```java
@ExceptionHandler
public ResponseEntity<ErrorResponse> tidakDitemukan(DataTidakDitemukanException e) {
    ErrorResponse error = new ErrorResponse(
            HttpStatus.NOT_FOUND.value(), e.getMessage(), Instant.now());
    return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
}
```

Import:

```java
import java.time.Instant;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
```

* Tipe parameter menentukan exception yang ditangani.
* `ResponseEntity` mengatur **status**, header, dan body response.

Hasil `GET /api/pelanggan/999`:

```json
{"status":404,"pesan":"Pelanggan tidak ditemukan: 999","waktu":"2026-12-01T03:27:59.861364500Z"}
```

## ⚠️ Yang Belum Tertangani

`GET /api/pelanggan/abc` masih menghasilkan format bawaan dengan status `400`. Teks `abc` gagal dikonversi ke `int`, bahkan sebelum method kita dijalankan.

Kekurangan lainnya, handler ini **hanya berlaku untuk controller tempatnya ditulis**. Keduanya diselesaikan pada materi berikutnya.
