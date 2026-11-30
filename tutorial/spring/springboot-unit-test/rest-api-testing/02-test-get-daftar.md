---
sidebar_position: 2
title: 'Persiapan dan Test GET'
---

## 1️⃣ Dependency

Tambahkan starter validation, yang akan dipakai pada materi berikutnya:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>
```

## 2️⃣ DTO untuk Response

Semua class API diletakkan di package baru, `com.timposulabs.toko.api`.

```java
package com.timposulabs.toko.api;

import com.timposulabs.toko.Anggota;

public record AnggotaResponse(int id, String nama, String email) {

    static AnggotaResponse dari(Anggota anggota) {
        return new AnggotaResponse(anggota.getId(), anggota.getNama(), anggota.getEmail());
    }
}
```

Entity tidak dikembalikan langsung. Dengan **DTO**, bentuk JSON tidak ikut berubah ketika struktur tabel berubah, dan field yang bersifat rahasia tidak ikut terkirim tanpa sengaja.

## 3️⃣ Controller

`AnggotaApiController.java`, dimulai dari satu endpoint:

```java
@RestController
@RequestMapping("/api")
public class AnggotaApiController {

    private final LayananAnggota layananAnggota;
    private final LayananTransaksi layananTransaksi;

    public AnggotaApiController(LayananAnggota layananAnggota,
                                LayananTransaksi layananTransaksi) {
        this.layananAnggota = layananAnggota;
        this.layananTransaksi = layananTransaksi;
    }

    @GetMapping("/anggota")
    public List<AnggotaResponse> semua() {
        return layananAnggota.semuaAnggota().stream()
                .map(AnggotaResponse::dari)
                .toList();
    }
}
```

## 4️⃣ Class Test

Buat `AnggotaApiControllerTest.java` di `src/test/java/com/timposulabs/toko`. Anotasi, data uji (`@Value` untuk SQL), `@BeforeEach`, dan `@AfterEach` sama dengan [DetailAnggotaControllerTest](/spring/springboot-unit-test/halaman-detail-anggota/test-halaman-detail). Field yang di-*inject*:

```java
@Autowired
private MockMvc mockMvc;

@Autowired
private JsonMapper jsonMapper;

@Autowired
private AnggotaRepository anggotaRepository;

@Autowired
private TransaksiRepository transaksiRepository;

@Autowired
private JdbcTemplate jdbc;
```

`JsonMapper` dipakai pada materi berikutnya.

:::warning
**Spring Boot 4 memakai Jackson 3.** Gunakan `tools.jackson.databind.json.JsonMapper`. Kode lama yang mengimpor `com.fasterxml.jackson.databind.ObjectMapper` tidak bisa dikompilasi pada project contoh ini (Spring Boot 4.0.1). Anotasi Jackson, seperti `@JsonIgnore`, tetap memakai package `com.fasterxml.jackson.annotation`.
:::

## 5️⃣ Test GET

```java
@Test
void daftarSemuaAnggota() throws Exception {
    mockMvc.perform(get("/api/anggota"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON))
            .andExpect(jsonPath("$", hasSize(1)))
            .andExpect(jsonPath("$[0].nama").value("Aco"))
            .andExpect(jsonPath("$[0].email").value("aco@example.com"));
}
```

Jangan hanya memeriksa **ukuran** array. Periksa juga **isinya**, karena array berukuran 1 yang berisi data keliru tetap lolos dari pemeriksaan ukuran.

## 📦 Import

Daftar ini sudah mencakup seluruh test pada seri ini:

```java
import static org.hamcrest.Matchers.contains;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.matchesPattern;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.timposulabs.toko.api.AnggotaRequest;
import com.timposulabs.toko.api.TransaksiRequest;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import tools.jackson.databind.json.JsonMapper;
```

:::note
Dua import `AnggotaRequest` dan `TransaksiRequest` baru bisa dipakai setelah class-nya dibuat pada materi berikutnya.
:::
