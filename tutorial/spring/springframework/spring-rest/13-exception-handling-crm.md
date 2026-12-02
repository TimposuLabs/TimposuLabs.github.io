---
sidebar_position: 13
title: 'Penanganan Exception pada Proyek CRM'
---

## 🎯 Sasaran

Menangani dua kasus buruk dari bab sebelumnya dengan JSON galat yang rapi:

| Request | Yang diinginkan |
| --- | --- |
| `GET /api/customers/9999` (ID tidak ada) | `404` dengan JSON galat |
| `GET /api/customers/abcd` (bukan angka) | `400` dengan JSON galat |

Ini langkah yang sama dengan [bab penanganan exception](/spring/springframework/spring-rest/exception-handling) dan [bab `@ControllerAdvice`](/spring/springframework/spring-rest/controlleradvice), kini untuk `Customer`.

## 🗺️ Langkah

1. Buat class **error response** kustom.
2. Buat class **exception** kustom.
3. Ubah REST controller agar **melempar exception** bila customer tidak ditemukan.
4. Buat `@ControllerAdvice` dengan dua **exception handler**.

## 1️⃣ Error Response

```java title="rest/CustomerErrorResponse.java"
package com.timposulabs.crmrest.rest;

public class CustomerErrorResponse {

    private int status;
    private String message;
    private long timeStamp;

    public CustomerErrorResponse() {
    }

    public CustomerErrorResponse(int status, String message, long timeStamp) {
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

Tiga field: `status`, `message`, dan `timeStamp`, lengkap dengan konstruktor dan getter/setter.

## 2️⃣ Exception Kustom

```java title="rest/CustomerNotFoundException.java"
package com.timposulabs.crmrest.rest;

public class CustomerNotFoundException extends RuntimeException {

    public CustomerNotFoundException(String message) {
        super(message);
    }

    public CustomerNotFoundException(String message, Throwable cause) {
        super(message, cause);
    }

    public CustomerNotFoundException(Throwable cause) {
        super(cause);
    }
}
```

## 3️⃣ Melempar Exception

Ubah `getCustomer` pada `CustomerRestController`. Sebelumnya, `null` dikembalikan apa adanya:

```java title="rest/CustomerRestController.java"
@GetMapping("/customers/{customerId}")
public Customer getCustomer(@PathVariable int customerId) {

    Customer theCustomer = customerService.getCustomer(customerId);

    if (theCustomer == null) {
        throw new CustomerNotFoundException("Customer id not found - " + customerId);
    }

    return theCustomer;
}
```

Jika `null`, exception dilempar. Jika ditemukan, customer dikembalikan (*happy path*).

## 4️⃣ Exception Handler Global

Buat class advice. Handler pertama untuk `CustomerNotFoundException`, handler kedua catch-all:

```java title="rest/CustomerRestExceptionHandler.java"
package com.timposulabs.crmrest.rest;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

@ControllerAdvice
public class CustomerRestExceptionHandler {

    // handler untuk CustomerNotFoundException
    @ExceptionHandler
    public ResponseEntity<CustomerErrorResponse> handleException(CustomerNotFoundException exc) {
        CustomerErrorResponse error = new CustomerErrorResponse(
                HttpStatus.NOT_FOUND.value(), exc.getMessage(), System.currentTimeMillis());
        return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
    }

    // handler tambahan: menangkap semua jenis exception
    @ExceptionHandler
    public ResponseEntity<CustomerErrorResponse> handleException(Exception exc) {
        CustomerErrorResponse error = new CustomerErrorResponse(
                HttpStatus.BAD_REQUEST.value(), exc.getMessage(), System.currentTimeMillis());
        return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
    }
}
```

Handler pertama menghasilkan **404 Not Found**. Handler kedua menangkap sisanya dan menjawab **400 Bad Request**, karena klien mengirim data yang buruk. Salinan dari kode student, hanya nama class yang berganti. Karena memakai `@ControllerAdvice`, handler ini berlaku untuk **semua** controller pada aplikasi, bukan hanya `CustomerRestController`.

## ▶️ Uji

```bash
curl -i http://localhost:8080/api/customers/9999
curl -i http://localhost:8080/api/customers/abcd
```

```text title="Output"
HTTP/1.1 404 Not Found
Content-Type: application/json

{"status":404,"message":"Customer id not found - 9999","timeStamp":1796193144207}

HTTP/1.1 400 Bad Request
Content-Type: application/json

{"status":400,"message":"Method parameter 'customerId': Failed to convert value of type 'java.lang.String' to required type 'int'; For input string: \"abcd\"","timeStamp":1796193144289}
```

Tidak ada lagi halaman HTML galat. Kedua kasus kini menghasilkan JSON, dengan kode status yang tepat (404 dan 400). Pada Postman, kode status muncul di kanan atas, sama seperti ini.

## ✅ Ringkasan

| Kasus | Sebelum | Sesudah |
| --- | --- | --- |
| ID tidak ada | `200`, body kosong | `404`, JSON galat |
| ID bukan angka | `400`, halaman HTML | `400`, JSON galat |

Pola ini akan dipakai ulang oleh bab `DELETE`, yang juga melempar `CustomerNotFoundException`.
