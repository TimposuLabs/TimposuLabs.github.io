---
sidebar_position: 6
title: 'Test Tambah dan Hapus Transaksi'
---

## 1️⃣ DTO Request

```java
package com.timposulabs.toko.api;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record TransaksiRequest(
        @NotBlank String kategori,
        @NotNull Integer jumlah) {
}
```

DTO ini hanya memastikan data **dikirim**. Aturan nilai, seperti batas jumlah dan daftar kategori, tetap berada di [`LayananTransaksi`](/spring/springboot-unit-test/tdd-transaksi-anggota/validasi-transaksi), sehingga aturannya tidak ditulis di dua tempat.

`jumlah` bertipe `Integer`, bukan `int`. Dengan begitu, field yang tidak dikirim bernilai `null` dan tertangkap oleh `@NotNull`, tidak diam-diam menjadi `0`.

## 🔴 Red

```java
@Test
void tambahTransaksi() throws Exception {
    kirimJson("/api/anggota/{id}/transaksi", new TransaksiRequest("BUKU", 25000), 1)
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.totalBelanja").value(290000))
            .andExpect(jsonPath("$.daftarTransaksi", hasSize(4)));

    assertEquals(2, transaksiRepository.findByAnggotaIdAndKategori(1, Kategori.BUKU).size());
}

@Test
void tambahTransaksiUntukAnggotaYangTidakAda() throws Exception {
    kirimJson("/api/anggota/{id}/transaksi", new TransaksiRequest("BUKU", 25000), 0)
            .andExpect(status().isNotFound())
            .andExpect(jsonPath("$.pesan").value("Anggota tidak ditemukan"));

    assertEquals(3, transaksiRepository.count());
}

@ParameterizedTest(name = "kategori={0}, jumlah={1}")
@CsvSource({
        "BUKU,    0",
        "MAKANAN, 25000"
})
void tambahTransaksiTidakValid(String kategori, int jumlah) throws Exception {
    kirimJson("/api/anggota/{id}/transaksi", new TransaksiRequest(kategori, jumlah), 1)
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.pesan").value("Kategori atau jumlah tidak valid"));

    assertEquals(3, transaksiRepository.count());
}

@Test
void hapusTransaksi() throws Exception {
    assertTrue(transaksiRepository.existsById(1), "Data awal harus ada");

    mockMvc.perform(delete("/api/transaksi/{id}", 1))
            .andExpect(status().isNoContent());

    assertTrue(transaksiRepository.findById(1).isEmpty());
    assertEquals(2, transaksiRepository.count());
}
```

## 🟢 Green

```java
@PostMapping("/anggota/{id}/transaksi")
@ResponseStatus(HttpStatus.CREATED)
public RingkasanAnggota tambahTransaksi(@PathVariable("id") int id,
                                        @Valid @RequestBody TransaksiRequest request) {
    pastikanAda(id);
    if (!layananTransaksi.catat(id, request.kategori(), request.jumlah())) {
        throw new DataTidakValidException("Kategori atau jumlah tidak valid");
    }
    return detail(id);
}

@DeleteMapping("/transaksi/{id}")
@ResponseStatus(HttpStatus.NO_CONTENT)
public void hapusTransaksi(@PathVariable("id") int id) {
    if (layananTransaksi.hapus(id).isEmpty()) {
        throw new DataTidakDitemukanException("Transaksi tidak ditemukan");
    }
}
```

## 📦 Import pada Controller

```java
import com.timposulabs.toko.Anggota;
import com.timposulabs.toko.LayananAnggota;
import com.timposulabs.toko.LayananTransaksi;
import com.timposulabs.toko.RingkasanAnggota;
import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
```

## ✅ Jalankan Semua Test

```bash
mvn clean test
```

```
Tests run: 77, Failures: 0, Errors: 0, Skipped: 0
```

Hasil tersebut terdiri dari 60 test dari materi sebelumnya dan 17 eksekusi test pada `AnggotaApiControllerTest`.

:::warning
Sama seperti halaman web sebelumnya, API ini **belum memiliki autentikasi**. Jangan membukanya untuk umum. Untuk pengamanan REST API, lihat artikel [Spring Boot REST API JWT Authentication](/blog/spring-boot-rest-api-jwt-authentication).
:::

## 🎉 Rangkuman

| Kebutuhan | Cara |
| --- | --- |
| Mengirim JSON | `contentType(APPLICATION_JSON)` + `content(...)` |
| Objek menjadi JSON | `jsonMapper.writeValueAsString()` |
| Memeriksa isi JSON | `jsonPath("$.field")` |
| Memeriksa header | `header().string(...)` |
| Format error konsisten | `@RestControllerAdvice` |
