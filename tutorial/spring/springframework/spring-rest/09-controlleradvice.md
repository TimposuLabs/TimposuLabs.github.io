---
sidebar_position: 9
title: 'Exception Global dengan @ControllerAdvice'
---

## 🤔 Masalah

Handler pada bab sebelumnya berada **di dalam satu controller**, sehingga hanya berlaku untuk controller itu. Proyek nyata biasanya punya banyak REST controller, dan menyalin handler ke setiap controller membuang waktu dan sulit dirawat.

Kita butuh **penanganan exception global**: ditulis sekali, berlaku untuk semuanya. Itu juga memusatkan penanganan galat di satu tempat.

## 🎀 @ControllerAdvice

Spring menyediakan **`@ControllerAdvice`**. Mirip *interceptor* atau *filter*:

* bisa **pra-proses** request ke controller,
* bisa **pasca-proses** respons, termasuk menangani exception.

Ini pas untuk penanganan exception global.

:::tip AOP sungguhan
Nama *advice* itu bukan kebetulan. `@ControllerAdvice` adalah **penerapan nyata AOP** yang pernah Anda pelajari pada [seri AOP](/spring/springframework/aop). Ingat *before advice* dan *after advice*? Di sini Spring menerapkan konsep sama pada controller.
:::

Sebelum dan sesudah:

```
Sebelum:  Klien ──► Controller (ada @ExceptionHandler di dalamnya)

Sesudah:  Klien ──► Controller ──(lempar exception)──► @ControllerAdvice (handler global) ──► JSON
```

## 🗺️ Langkah

1. Buat class `@ControllerAdvice` baru.
2. **Pindahkan** kode handler dari REST controller ke sana.

## 1️⃣ Class Advice

```java title="rest/StudentRestExceptionHandler.java"
package com.timposulabs.restdemo.rest;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

@ControllerAdvice
public class StudentRestExceptionHandler {

    // handler untuk StudentNotFoundException
    @ExceptionHandler
    public ResponseEntity<StudentErrorResponse> handleException(StudentNotFoundException exc) {
        StudentErrorResponse error = new StudentErrorResponse(
                HttpStatus.NOT_FOUND.value(), exc.getMessage(), System.currentTimeMillis());
        return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
    }

    // handler tambahan: menangkap semua jenis exception
    @ExceptionHandler
    public ResponseEntity<StudentErrorResponse> handleException(Exception exc) {
        StudentErrorResponse error = new StudentErrorResponse(
                HttpStatus.BAD_REQUEST.value(), exc.getMessage(), System.currentTimeMillis());
        return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
    }
}
```

## 2️⃣ Bersihkan REST Controller

Hapus kedua method `@ExceptionHandler` dari `StudentRestController`, dan juga impor `HttpStatus`, `ResponseEntity`, dan `ExceptionHandler` yang tidak terpakai. Kodenya **sama persis**, hanya pindah tempat. Controller kembali ringkas:

```java title="rest/StudentRestController.java"
@GetMapping("/students/{studentId}")
public Student getStudent(@PathVariable int studentId) {

    if (studentId >= theStudents.size() || studentId < 0) {
        throw new StudentNotFoundException("Student id not found - " + studentId);
    }

    return theStudents.get(studentId);
}
```

Tidak ada lagi kode penanganan galat di sini. Controller hanya melempar exception, dan advice yang menanganinya.

## ▶️ Uji

```bash
curl -s http://localhost:8080/api/students/0
curl -i http://localhost:8080/api/students/999
curl -i http://localhost:8080/api/students/abc
```

```text title="Output"
{"firstName":"Poornima","lastName":"Patel"}

HTTP/1.1 404 Not Found
Content-Type: application/json
{"status":404,"message":"Student id not found - 999","timeStamp":1796193017710}

HTTP/1.1 400 Bad Request
Content-Type: application/json
{"status":400,"message":"Method parameter 'studentId': Failed to convert value of type 'java.lang.String' to required type 'int'; For input string: \"abc\"","timeStamp":1796193017792}
```

Keluarannya **sama seperti sebelumnya**. Yang berubah hanya letak kodenya. Pendekatan ini praktik terbaik untuk proyek besar.

Karena `@ComponentScan("com.timposulabs.restdemo")` mencakup package `rest`, Spring otomatis menemukan class advice ini. Tidak ada konfigurasi tambahan.

## ⚠️ Waspada: Catch-all Menutupi Galat Lain

Handler `Exception` menangkap **segala hal**, bukan hanya data buruk. Saat dicoba, ia ikut mengubah galat yang sebetulnya bukan 400:

```bash
curl -i http://localhost:8080/api/students/
curl -i http://localhost:8080/api/tidak-ada
curl -i -X POST http://localhost:8080/api/students
```

```text title="Output (isi respons)"
{"status":400,"message":"No endpoint GET /api/students/.","timeStamp":1796193017887}
{"status":400,"message":"No endpoint GET /api/tidak-ada.","timeStamp":1796193017937}
{"status":400,"message":"Request method 'POST' is not supported","timeStamp":1796193017998}
```

Alamat yang tidak ada seharusnya **404**, dan method yang tidak didukung seharusnya **405**. Keduanya kini menjadi **400**, karena catch-all menelannya.

Untuk latihan di kursus ini, itu cukup. Untuk API sungguhan, tambahkan handler yang lebih spesifik untuk jenis galat yang ingin Anda bedakan, supaya kode status klien tepat. Spring memilih handler yang paling spesifik, jadi handler tambahan tidak mengganggu yang sudah ada.

## ✅ Ringkasan

| Hal | Cara |
| --- | --- |
| Handler global | Class dengan `@ControllerAdvice` |
| Isi class | Method `@ExceptionHandler` yang sama seperti sebelumnya |
| Penemuan otomatis | Lewat `@ComponentScan` |
| Manfaat | Satu tempat untuk semua controller, tanpa duplikasi |
| Hati-hati | Catch-all `Exception` juga menutupi 404 dan 405 |
