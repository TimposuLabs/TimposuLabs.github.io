---
sidebar_position: 5
title: 'CSRF, Aturan Bawaan, dan Test'
---

## 🕵️ Apa itu CSRF?

**Cross-Site Request Forgery** terjadi ketika situs lain membuat browser korban mengirim request ke aplikasi kita, dan browser **otomatis menyertakan kredensialnya**.

Spring Security melindungi request yang mengubah data dengan mewajibkan **token CSRF**. Jika baris `csrf.disable()` dihapus, hasil uji kita berubah:

| User | `GET` | `POST`, `PUT`, `PATCH`, `DELETE` |
| --- | --- | --- |
| Semua user, tanpa token | `200` | `401` |

:::note
Pada percobaan dengan HTTP Basic, penolakan karena token CSRF yang tidak ada muncul sebagai `401`, bukan `403`. Jika `POST` Anda ditolak padahal password dan role benar, periksa konfigurasi CSRF.
:::

## ⚖️ Kapan Boleh Dimatikan?

| Kondisi | CSRF |
| --- | --- |
| Aplikasi web dengan form, login berbasis cookie atau session | **Aktifkan** |
| API *stateless* yang dipakai client bukan browser, misalnya aplikasi lain atau `curl` | Umumnya bisa dimatikan |

:::danger
*Stateless* saja **tidak menjamin aman**. Browser juga bisa menyimpan kredensial **HTTP Basic** dan mengirimnya otomatis. Jika API Anda diakses dari browser dengan kredensial yang terkirim otomatis, jangan mematikan CSRF tanpa pertimbangan.
:::

## 🚪 Tolak Secara Default

`anyRequest().denyAll()` berarti alamat baru **tertutup** sampai kita sengaja membukanya. Hasil uji dengan user `ucup`:

| Request | Status |
| --- | --- |
| `/api/lain`, `/api/pelanggan`, `/test/halo` | `403` |
| `/api/produk/999` | `404` |
| `/api/produk/abc` | `400` |
| `POST /api/produk` dengan data tidak valid | `400` |

Tanpa login, `/api/lain` menghasilkan `401`.

Endpoint latihan dari awal seri REST (`/api/pelanggan` dan `/test/halo`) ikut tertutup. Jika memakai [Swagger UI](/spring/springboot/springboot-rest-crud/openapi-dan-swagger), alamatnya juga perlu aturan tersendiri.

## 📄 Format Response Error

Response `401` dan `403` pada percobaan ini **tidak memiliki body JSON**. [`GlobalExceptionHandler`](/spring/springboot/springboot-rest-crud/global-exception-handling) tidak menanganinya, karena penolakan terjadi di **filter**, sebelum controller.

Cara membuatnya berformat JSON dibahas pada materi [Response 401 dan 403 dalam JSON](/spring/springboot/springboot-rest-security/error-401-403-json).

## 🔒 Wajib HTTPS

HTTP Basic mengirim username dan password dalam bentuk **Base64**, yang bisa dikembalikan ke teks asli oleh siapa pun. Di luar komputer sendiri, gunakan **HTTPS**.

## 🧪 Menguji Aturan Keamanan

Aturan akses sebaiknya diuji otomatis. Tambahkan dependency:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc-test</artifactId>
    <scope>test</scope>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security-test</artifactId>
    <scope>test</scope>
</dependency>
```

`src/test/java/com/timposulabs/restcrud/KeamananProdukTest.java`:

```java
package com.timposulabs.restcrud;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class KeamananProdukTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void tanpaLoginDitolak() throws Exception {
        mockMvc.perform(get("/api/produk")).andExpect(status().isUnauthorized());
    }

    @Test
    void stafBolehMembaca() throws Exception {
        mockMvc.perform(get("/api/produk").with(user("aco").roles("STAF")))
                .andExpect(status().isOk());
    }

    @Test
    void manajerTidakBolehMenghapus() throws Exception {
        mockMvc.perform(delete("/api/produk/1").with(user("ade").roles("STAF", "MANAJER")))
                .andExpect(status().isForbidden());
    }

    @Test
    void pathLainDitolak() throws Exception {
        mockMvc.perform(get("/api/lain").with(user("ucup").roles("STAF", "MANAJER", "ADMIN")))
                .andExpect(status().isForbidden());
    }
}
```

`.with(user(...))` meniru user yang sudah login, jadi test ini memeriksa **aturan akses**, bukan password.

:::warning
Test ini memuat seluruh aplikasi, sehingga membutuhkan MySQL dan `DB_PASSWORD`. Arahkan ke database latihan. Untuk memisahkan database test, lihat materi [Properties Test yang Aman](/spring/springboot-unit-test/halaman-detail-anggota/properties-test-yang-aman).
:::
