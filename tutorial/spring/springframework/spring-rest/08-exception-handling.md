---
sidebar_position: 8
title: 'Penanganan Exception'
---

## 😱 Masalah

Pada bab sebelumnya, ID yang buruk menghasilkan halaman HTML galat yang menakutkan, lengkap dengan informasi internal. Yang kita inginkan:

```bash
curl -i http://localhost:8080/api/students/999
```

```text title="Respons yang diinginkan"
HTTP/1.1 404 Not Found
Content-Type: application/json

{"status":404,"message":"Student id not found - 999","timeStamp":1796192984642}
```

Yaitu **JSON** yang rapi, berisi kode status, pesan galat, dan waktu kejadian, dengan kode status HTTP yang tepat.

## 🗺️ Langkah

1. Buat class **error response** kustom.
2. Buat class **exception** kustom.
3. Ubah REST service agar **melempar exception** bila student tidak ditemukan.
4. Tambahkan **exception handler** dengan `@ExceptionHandler`.

## 1️⃣ Error Response Kustom

Ini POJO biasa yang nantinya dikirim ke klien sebagai JSON. Isinya bebas. Kita pakai tiga field: status, pesan, dan *timestamp*.

```java title="rest/StudentErrorResponse.java"
package com.timposulabs.restdemo.rest;

public class StudentErrorResponse {

    private int status;
    private String message;
    private long timeStamp;

    public StudentErrorResponse() {
    }

    public StudentErrorResponse(int status, String message, long timeStamp) {
        this.status = status;
        this.message = message;
        this.timeStamp = timeStamp;
    }

    public int getStatus() {
        return status;
    }

    public void setStatus(int status) {
        this.status = status;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public long getTimeStamp() {
        return timeStamp;
    }

    public void setTimeStamp(long timeStamp) {
        this.timeStamp = timeStamp;
    }
}
```

Jackson-lah yang mengubahnya menjadi JSON, seperti pada POJO `Student`.

## 2️⃣ Exception Kustom

Exception ini dilempar oleh REST service ketika student tidak ditemukan. Cukup turunan `RuntimeException` dengan konstruktor yang meneruskan ke class induk:

```java title="rest/StudentNotFoundException.java"
package com.timposulabs.restdemo.rest;

public class StudentNotFoundException extends RuntimeException {

    public StudentNotFoundException(String message) {
        super(message);
    }

    public StudentNotFoundException(String message, Throwable cause) {
        super(message, cause);
    }

    public StudentNotFoundException(Throwable cause) {
        super(cause);
    }
}
```

## 3️⃣ Melempar Exception

Ubah `getStudent` pada `StudentRestController`: periksa dulu ID terhadap ukuran list.

```java title="rest/StudentRestController.java"
@GetMapping("/students/{studentId}")
public Student getStudent(@PathVariable int studentId) {

    // periksa studentId terhadap ukuran list
    if (studentId >= theStudents.size() || studentId < 0) {
        throw new StudentNotFoundException("Student id not found - " + studentId);
    }

    return theStudents.get(studentId);
}
```

Jika ID di luar rentang, exception dilempar. Jika aman, student dikembalikan (*happy path*). Dengan database, pemeriksaannya cukup melihat apakah query mengembalikan hasil.

Sampai di sini exception sudah dilempar, tetapi **belum ada yang menangani** dan mengirim JSON-nya. Itu langkah berikutnya.

## 4️⃣ Exception Handler

Tambahkan method penangan pada controller yang sama:

```java title="rest/StudentRestController.java (tambahan)"
// handler untuk StudentNotFoundException
@ExceptionHandler
public ResponseEntity<StudentErrorResponse> handleException(StudentNotFoundException exc) {

    StudentErrorResponse error = new StudentErrorResponse(
            HttpStatus.NOT_FOUND.value(), exc.getMessage(), System.currentTimeMillis());

    return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
}
```

Impor yang dibutuhkan:

```java
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
```

Bagian-bagiannya:

| Bagian | Arti |
| --- | --- |
| `@ExceptionHandler` | Menandai method ini sebagai penangan exception |
| `ResponseEntity<StudentErrorResponse>` | Pembungkus respons HTTP. Memberi kendali atas **kode status**, **header**, dan **body**. Tipe di dalam `<>` adalah tipe body |
| `StudentNotFoundException exc` | Jenis exception yang ditangani. Spring memilih handler dari **tipe parameter** ini |
| `new ResponseEntity<>(error, HttpStatus.NOT_FOUND)` | Argumen pertama = body (nanti dijadikan JSON oleh Jackson), kedua = kode status (404) |

## ▶️ Uji

```bash
curl -s http://localhost:8080/api/students/1
curl -i http://localhost:8080/api/students/999
curl -s http://localhost:8080/api/students/-5
```

```text title="Output"
{"firstName":"Mario","lastName":"Rossi"}

HTTP/1.1 404 Not Found
Content-Type: application/json
{"status":404,"message":"Student id not found - 999","timeStamp":1796192984642}

{"status":404,"message":"Student id not found - -5","timeStamp":1796192984688}
```

ID yang benar tetap berjalan normal, ID yang tidak ada menghasilkan JSON galat dengan status **404**, termasuk angka negatif. Pada Postman, kode `404 Not Found` terlihat di kanan atas dan JSON galat di bagian bawah.

### Kasus yang Belum Tertangani

Bagaimana dengan teks, bukan angka?

```bash
curl -i http://localhost:8080/api/students/abc
```

```text title="Output"
HTTP/1.1 400 Bad Request
Content-Type: text/html;charset=iso-8859-1
```

Masih halaman **HTML**, karena handler kita hanya menangani `StudentNotFoundException`. Penyebabnya konversi `abc` menjadi `int` gagal (`MethodArgumentTypeMismatchException`), exception yang berbeda.

## 5️⃣ Handler Catch-all

Tambahkan handler kedua untuk **semua jenis exception**:

```java title="rest/StudentRestController.java (tambahan)"
// handler tambahan: menangkap semua jenis exception
@ExceptionHandler
public ResponseEntity<StudentErrorResponse> handleException(Exception exc) {

    StudentErrorResponse error = new StudentErrorResponse(
            HttpStatus.BAD_REQUEST.value(), exc.getMessage(), System.currentTimeMillis());

    return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
}
```

Bedanya hanya dua: parameter bertipe `Exception` (induk dari semuanya), dan status **400 Bad Request**, karena klien yang mengirim data buruk. Spring memilih handler **yang paling spesifik**, sehingga `StudentNotFoundException` tetap ditangani handler pertama.

```bash
curl -i http://localhost:8080/api/students/abc
```

```text title="Output"
HTTP/1.1 400 Bad Request
Content-Type: application/json

{"status":400,"message":"Method parameter 'studentId': Failed to convert value of type 'java.lang.String' to required type 'int'; For input string: \"abc\"","timeStamp":1796192999016}
```

Sekarang galatnya berupa JSON. Pesannya diambil langsung dari `exc.getMessage()`, dan Anda boleh menggantinya dengan kalimat yang lebih ramah:

```java
error.setMessage("Permintaan tidak valid");
```

Tinggal mengubah satu baris itu.

## ✅ Ringkasan

| Langkah | Kode |
| --- | --- |
| Error response | POJO `StudentErrorResponse` |
| Exception kustom | `StudentNotFoundException extends RuntimeException` |
| Melempar | `throw new StudentNotFoundException(...)` |
| Menangani | `@ExceptionHandler` yang mengembalikan `ResponseEntity` |
| Catch-all | `@ExceptionHandler` dengan parameter `Exception`, status 400 |

Handler ini masih tertanam di **satu controller**, sehingga tidak bisa dipakai controller lain. Bab berikutnya memindahkannya menjadi global.
