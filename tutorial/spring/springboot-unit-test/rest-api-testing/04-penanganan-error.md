---
sidebar_position: 4
title: 'Menguji Response Error'
---

REST API yang baik mengembalikan error dengan **status yang tepat** dan **format yang konsisten**.

## 1️⃣ Format Error

```java
package com.timposulabs.toko.api;

import java.time.Instant;

public record ErrorResponse(int status, String pesan, Instant waktu) {
}
```

Dua exception khusus, masing-masing di file sendiri dalam package `api`:

```java
public class DataTidakDitemukanException extends RuntimeException {

    public DataTidakDitemukanException(String pesan) {
        super(pesan);
    }
}
```

```java
public class DataTidakValidException extends RuntimeException {

    public DataTidakValidException(String pesan) {
        super(pesan);
    }
}
```

## 2️⃣ Exception Handler

`ApiExceptionHandler.java`:

```java
package com.timposulabs.toko.api;

import java.time.Instant;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

@RestControllerAdvice(annotations = RestController.class)
public class ApiExceptionHandler {

    @ExceptionHandler(DataTidakDitemukanException.class)
    public ResponseEntity<ErrorResponse> tidakDitemukan(DataTidakDitemukanException e) {
        return buat(HttpStatus.NOT_FOUND, e.getMessage());
    }

    @ExceptionHandler(DataTidakValidException.class)
    public ResponseEntity<ErrorResponse> tidakValid(DataTidakValidException e) {
        return buat(HttpStatus.BAD_REQUEST, e.getMessage());
    }

    @ExceptionHandler({
            MethodArgumentNotValidException.class,
            MethodArgumentTypeMismatchException.class,
            HttpMessageNotReadableException.class
    })
    public ResponseEntity<ErrorResponse> requestSalah(Exception e) {
        return buat(HttpStatus.BAD_REQUEST, "Format request tidak valid");
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<ErrorResponse> dataBentrok(DataIntegrityViolationException e) {
        return buat(HttpStatus.CONFLICT, "Data bentrok dengan data yang sudah ada");
    }

    private ResponseEntity<ErrorResponse> buat(HttpStatus status, String pesan) {
        return ResponseEntity.status(status)
                .body(new ErrorResponse(status.value(), pesan, Instant.now()));
    }
}
```

* `annotations = RestController.class`: handler ini **hanya berlaku untuk REST controller**, sehingga controller halaman web tidak terpengaruh.
* Untuk error dari framework atau database, pesan yang dikirim adalah pesan **tetap**.

:::warning
Hindari handler yang menangkap `Exception.class` lalu mengirim `e.getMessage()` ke client. Pesan tersebut bisa membocorkan detail internal, seperti nama tabel atau query SQL, dan kesalahan server ikut dilaporkan sebagai kesalahan client.
:::

:::note
`DataIntegrityViolationException` mencakup pelanggaran aturan database apa pun, bukan hanya email ganda. Karena itu pesannya dibuat umum.
:::

## 3️⃣ Test Menghapus Anggota

Test berhasil:

```java
@Test
void hapusAnggota() throws Exception {
    assertTrue(anggotaRepository.existsById(1), "Data awal harus ada");

    mockMvc.perform(delete("/api/anggota/{id}", 1))
            .andExpect(status().isNoContent())
            .andExpect(content().string(""));

    assertTrue(anggotaRepository.findById(1).isEmpty());
    assertEquals(0, transaksiRepository.count());
}
```

Sebelum endpoint dibuat, test ini gagal:

```
Status expected:<204> but was:<405>
```

Endpoint-nya:

```java
@DeleteMapping("/anggota/{id}")
@ResponseStatus(HttpStatus.NO_CONTENT)
public void hapus(@PathVariable("id") int id) {
    pastikanAda(id);
    layananAnggota.hapus(id);
}

private void pastikanAda(int id) {
    if (!layananAnggota.terdaftar(id)) {
        throw new DataTidakDitemukanException("Anggota tidak ditemukan");
    }
}
```

## 4️⃣ Test Skenario Gagal

Endpoint `DELETE /api/transaksi/{id}` baru dibuat pada [materi terakhir](/spring/springboot-unit-test/rest-api-testing/test-transaksi-api). Karena itu, bagian `/api/transaksi/0` pada test berikut belum akan lulus sampai endpoint tersebut ada.

```java
@ParameterizedTest
@ValueSource(strings = {"/api/anggota/0", "/api/transaksi/0"})
void hapusDataYangTidakAda(String url) throws Exception {
    mockMvc.perform(delete(url))
            .andExpect(status().isNotFound())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON))
            .andExpect(jsonPath("$.status").value(404))
            .andExpect(jsonPath("$.pesan").isNotEmpty())
            .andExpect(jsonPath("$.waktu").exists());

    assertEquals(1, anggotaRepository.count());
    assertEquals(3, transaksiRepository.count());
}

@ParameterizedTest(name = "nama=''{0}'', email=''{1}''")
@CsvSource({
        "'',  ade@example.com",
        "Ade, bukan-email"
})
void dataAnggotaTidakValid(String nama, String email) throws Exception {
    kirimJson("/api/anggota", new AnggotaRequest(nama, email))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.status").value(400));

    assertEquals(1, anggotaRepository.count());
}

@Test
void emailSudahTerdaftar() throws Exception {
    kirimJson("/api/anggota", new AnggotaRequest("Aco Dua", "aco@example.com"))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.status").value(409));

    assertEquals(1, anggotaRepository.count());
}

@Test
void jsonRusak() throws Exception {
    mockMvc.perform(post("/api/anggota")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("{ bukan json"))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.pesan").value("Format request tidak valid"));
}
```

Nilai `waktu` selalu berubah, jadi cukup dipastikan **ada** dengan `exists()`.

## ⚖️ Status yang Dipakai

| Status | Kondisi |
| --- | --- |
| `400 Bad Request` | Format atau isi request tidak valid |
| `404 Not Found` | Data tidak ditemukan |
| `409 Conflict` | Bentrok dengan data yang sudah ada |

:::tip
Periksa status yang **spesifik**, misalnya `isNotFound()`. Pemeriksaan `is4xxClientError()` tetap lulus ketika yang dikirim `400` atau `405`, padahal penyebabnya sama sekali berbeda.
:::
