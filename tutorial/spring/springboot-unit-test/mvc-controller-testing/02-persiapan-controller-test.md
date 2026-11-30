---
sidebar_position: 2
title: 'Persiapan dan Test GET'
---

## 1️⃣ Tambahkan Dependency

Tambahkan ke `pom.xml`:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-thymeleaf</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc-test</artifactId>
    <scope>test</scope>
</dependency>
```

## 2️⃣ Controller Awal

Buat `AnggotaController.java` yang baru menangani `GET`:

```java
package com.timposulabs.toko;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/anggota")
public class AnggotaController {

    private final LayananAnggota layananAnggota;

    public AnggotaController(LayananAnggota layananAnggota) {
        this.layananAnggota = layananAnggota;
    }

    @GetMapping
    public String tampilkan(Model model) {
        model.addAttribute("daftarAnggota", layananAnggota.semuaAnggota());
        return "anggota";
    }
}
```

## 3️⃣ View

`src/main/resources/templates/anggota.html`:

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <title>Anggota Toko</title>
</head>
<body>
    <h2>Anggota Toko</h2>

    <form th:action="@{/anggota}" method="post">
        <input type="text" name="nama" placeholder="Nama" required />
        <input type="email" name="email" placeholder="Email" required />
        <button type="submit">Daftar</button>
    </form>

    <table>
        <tr th:each="a : ${daftarAnggota}">
            <td th:text="${a.nama}"></td>
            <td th:text="${a.email}"></td>
            <td>
                <form th:action="@{/anggota/{id}/hapus(id=${a.id})}" method="post">
                    <button type="submit">Hapus</button>
                </form>
            </td>
        </tr>
    </table>
</body>
</html>
```

## 4️⃣ Class Test

Buat `AnggotaControllerTest.java`. Persiapan dan pembersihan datanya sama dengan materi [Setup dan Cleanup Data](/spring/springboot-unit-test/database-integration-testing/setup-dan-cleanup-data):

```java
package com.timposulabs.toko;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.ModelAndViewAssert;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.web.servlet.ModelAndView;

@SpringBootTest
@AutoConfigureMockMvc
@TestPropertySource(locations = "classpath:application-integrasi.properties")
class AnggotaControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private AnggotaRepository repository;

    @Autowired
    private JdbcTemplate jdbc;

    @BeforeEach
    void siapkanData() {
        jdbc.update("INSERT INTO anggota (nama, email) VALUES (?, ?)",
                "Aco", "aco@example.com");
    }

    @AfterEach
    void bersihkanData() {
        jdbc.update("DELETE FROM anggota");
        jdbc.execute("ALTER TABLE anggota ALTER COLUMN id RESTART WITH 1");
    }

    @Test
    void halamanAnggota() throws Exception {
        MvcResult hasil = mockMvc.perform(get("/anggota"))
                .andExpect(status().isOk())
                .andReturn();

        ModelAndView modelAndView = hasil.getModelAndView();

        ModelAndViewAssert.assertViewName(modelAndView, "anggota");
    }
}
```

:::warning
**Spring Boot 4:** `AutoConfigureMockMvc` berada di package `org.springframework.boot.webmvc.test.autoconfigure`. Import lama dari `org.springframework.boot.test.autoconfigure.web.servlet`, yang banyak ditemukan pada tutorial lama, tidak bisa dikompilasi pada Spring Boot 4.0.1.
:::

Tanpa `@AutoConfigureMockMvc`, bean `MockMvc` tidak tersedia dan test gagal dengan `NoSuchBeanDefinitionException`.

## 5️⃣ Memeriksa Model dan Isi Halaman

Harapan bisa dirangkai langsung tanpa `andReturn()`:

```java
@Test
void halamanBerisiDataAnggota() throws Exception {
    mockMvc.perform(get("/anggota"))
            .andExpect(status().isOk())
            .andExpect(view().name("anggota"))
            .andExpect(model().attribute("daftarAnggota", hasSize(1)))
            .andExpect(content().string(containsString("aco@example.com")));
}
```

Import tambahan:

```java
import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.model;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.view;
```

| Matcher | Yang diperiksa |
| --- | --- |
| `status()` | Status HTTP |
| `view()` | Nama view |
| `model()` | Isi atribut model |
| `content()` | Isi response, di sini HTML hasil render Thymeleaf |

Jika nama view tidak sesuai, pesannya jelas:

```
View name expected:<index> but was:<anggota>
```

:::tip
Tambahkan `.andDo(print())` (dari `MockMvcResultHandlers`) untuk menampilkan detail request dan response di console saat mencari penyebab test gagal.
:::
