---
sidebar_position: 3
title: 'Test POST dengan JSON'
---

## 1️⃣ DTO Request

```java
package com.timposulabs.toko.api;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record AnggotaRequest(
        @NotBlank String nama,
        @NotBlank @Email String email) {
}
```

## 2️⃣ Method Bantu untuk Mengirim JSON

`jsonMapper.writeValueAsString()` mengubah objek Java menjadi teks JSON. Agar tidak ditulis berulang, buat satu method bantu di class test:

```java
private ResultActions kirimJson(String url, Object isi, Object... variabel) throws Exception {
    return mockMvc.perform(post(url, variabel)
            .contentType(MediaType.APPLICATION_JSON)
            .content(jsonMapper.writeValueAsString(isi)));
}
```

## 🔴 Red

```java
@Test
void daftarAnggotaBaru() throws Exception {
    kirimJson("/api/anggota", new AnggotaRequest("Ade", "ade@example.com"))
            .andExpect(status().isCreated())
            .andExpect(header().string("Location", matchesPattern("/api/anggota/\\d+")))
            .andExpect(jsonPath("$.id").isNumber())
            .andExpect(jsonPath("$.nama").value("Ade"));

    assertTrue(anggotaRepository.findByEmail("ade@example.com").isPresent());
}
```

Test memeriksa **response** sekaligus **data di database**. Nilai ID tidak ditulis sebagai angka pasti karena dibuat oleh database.

## 🟢 Green

Response `201 Created` membutuhkan ID data yang baru. Ubah `daftar()` pada `LayananAnggota` agar mengembalikan hasil simpan:

```java
public Anggota daftar(String nama, String email) {
    return repository.save(new Anggota(nama, email));
}
```

Pemanggil lama yang tidak memakai nilai kembaliannya tidak perlu diubah.

Tambahkan endpoint pada controller:

```java
@PostMapping("/anggota")
public ResponseEntity<AnggotaResponse> daftar(@Valid @RequestBody AnggotaRequest request) {
    Anggota anggota = layananAnggota.daftar(request.nama(), request.email());
    return ResponseEntity
            .created(URI.create("/api/anggota/" + anggota.getId()))
            .body(AnggotaResponse.dari(anggota));
}
```

* `@RequestBody`: mengubah JSON dari request menjadi objek.
* `@Valid`: menjalankan aturan validasi pada `AnggotaRequest`.
* `created(...)`: mengirim status `201` beserta header `Location`.

Contoh response dari aplikasi:

```
HTTP/1.1 201
Location: /api/anggota/1

{"id":1,"nama":"Aco","email":"aco@example.com"}
```

:::note
Validasi anggota yang tidak valid dan email ganda diuji pada materi [berikutnya](/spring/springboot-unit-test/rest-api-testing/penanganan-error), setelah format error dibuat.
:::
