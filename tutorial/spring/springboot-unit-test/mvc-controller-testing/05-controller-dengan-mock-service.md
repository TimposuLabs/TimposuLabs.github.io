---
sidebar_position: 5
title: 'Test Controller dengan Mock Service'
---

Test sebelumnya adalah **integration test**: controller, service, repository, dan database diuji bersama. Kita juga bisa fokus pada controller saja dengan mengganti service memakai [`@MockitoBean`](/spring/springboot-unit-test/mocking-mockito/mockito-bean).

## 1️⃣ Class Test Terpisah

```java
package com.timposulabs.toko;

import static org.hamcrest.Matchers.containsString;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.model;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class AnggotaControllerMockTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private LayananAnggota layananAnggota;

    @Test
    void menampilkanDataDariService() throws Exception {
        List<Anggota> daftar = List.of(
                new Anggota("Ucup", "ucup@example.com"),
                new Anggota("Inaya", "inaya@example.com"));

        when(layananAnggota.semuaAnggota()).thenReturn(daftar);

        mockMvc.perform(get("/anggota"))
                .andExpect(status().isOk())
                .andExpect(model().attribute("daftarAnggota", daftar))
                .andExpect(content().string(containsString("inaya@example.com")));

        verify(layananAnggota).semuaAnggota();
    }

    @Test
    void tidakMenghapusJikaTidakTerdaftar() throws Exception {
        when(layananAnggota.terdaftar(99)).thenReturn(false);

        mockMvc.perform(post("/anggota/{id}/hapus", 99))
                .andExpect(status().isNotFound());

        verify(layananAnggota, never()).hapus(anyInt());
    }
}
```

## ⚠️ Dua Jebakan

**1. Hanya menguji mock.** Test seperti ini tidak membuktikan apa pun:

```java
when(layananAnggota.semuaAnggota()).thenReturn(daftar);

assertIterableEquals(daftar, layananAnggota.semuaAnggota()); // hanya menguji Mockito
```

Test yang berguna harus melewati **kode kita**. Pada contoh di atas, data dari mock diteruskan oleh controller ke model, lalu di-*render* oleh Thymeleaf.

**2. Mencampur mock dengan pemeriksaan database.** `@MockitoBean` berlaku untuk **seluruh class test**. Jika `LayananAnggota` di-mock, `POST /anggota` tidak menyimpan apa pun ke database, walaupun response-nya tetap *redirect*. Karena itu test mock dan test database dipisahkan ke class yang berbeda.

## ⚖️ Pilih yang Mana?

| | Integration test | Dengan mock service |
| --- | --- | --- |
| **Yang diuji** | Seluruh alur sampai database | Controller dan view |
| **Menyiapkan data** | SQL | `when(...).thenReturn(...)` |
| **Kondisi sulit** | Lebih susah dibuat | Mudah disimulasikan |

## ✅ Jalankan Semua Test

```bash
mvn clean test
```

```
Tests run: 35, Failures: 0, Errors: 0, Skipped: 0
```

Hasil tersebut terdiri dari 28 test dari materi sebelumnya, 5 test pada `AnggotaControllerTest`, dan 2 test pada `AnggotaControllerMockTest`.

## 🎉 Rangkuman

| Kebutuhan | Cara |
| --- | --- |
| Mengaktifkan MockMvc | `@AutoConfigureMockMvc` |
| Mengirim request | `mockMvc.perform(get(...))` atau `post(...)` |
| Parameter form | `.param("nama", "nilai")` |
| Memeriksa hasil | `status()`, `view()`, `model()`, `content()`, `redirectedUrl()` |
| Mengganti service | `@MockitoBean` |
