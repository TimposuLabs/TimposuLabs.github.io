---
sidebar_position: 3
title: 'Test POST dengan TDD'
---

## 🔴 Red: Test Lebih Dulu

Tambahkan ke `AnggotaControllerTest`:

```java
@Test
void daftarAnggotaLewatHttp() throws Exception {
    mockMvc.perform(post("/anggota")
                    .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                    .param("nama", "Ade")
                    .param("email", "ade@example.com"))
            .andExpect(status().is3xxRedirection())
            .andExpect(redirectedUrl("/anggota"));

    Anggota anggota = repository.findByEmail("ade@example.com").orElseThrow();

    assertEquals("Ade", anggota.getNama());
}
```

Import tambahan:

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.redirectedUrl;

import org.springframework.http.MediaType;
```

Test ini memeriksa dua hal: **response HTTP**, dan **data di database** lewat repository.

Jalankan. Test gagal karena belum ada `@PostMapping`:

```
Range for response status value 405 expected:<REDIRECTION> but was:<CLIENT_ERROR>
```

Status **405 Method Not Allowed** berarti URL-nya dikenal, tetapi HTTP method-nya tidak didukung.

## 🟢 Green: Tambahkan `@PostMapping`

Tambahkan ke `AnggotaController`:

```java
@PostMapping
public String daftar(@RequestParam("nama") String nama,
                     @RequestParam("email") String email) {
    layananAnggota.daftar(nama, email);
    return "redirect:/anggota";
}
```

Import:

```java
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
```

Test lulus ✅.

## 💡 Mengapa Database Ikut Diperiksa?

Bayangkan baris `layananAnggota.daftar(...)` terlupa. Response tetap *redirect*, sehingga test yang hanya memeriksa status akan **lulus**. Karena data juga dicari lewat repository, test tetap gagal, karena `orElseThrow()` tidak menemukan data.

## ↪️ Mengapa Redirect?

Jika `POST` langsung mengembalikan halaman, menekan *refresh* di browser akan **mengirim ulang form**. Dengan *redirect*, browser pindah ke `GET /anggota`. Pola ini disebut **Post/Redirect/Get (PRG)**.

:::info
**Parameter form dan `@ModelAttribute`.** Form juga bisa di-*binding* ke sebuah objek dengan `@ModelAttribute`. Jika memakai cara tersebut, gunakan class khusus untuk form, bukan entity. Jika entity di-*binding* langsung, pengirim request bisa ikut mengisi field yang tidak seharusnya, seperti `id`, selama field tersebut punya setter.
:::

:::note
Contoh ini tidak memakai Spring Security. Jika Spring Security aktif dengan proteksi CSRF, request `POST` pada MockMvc perlu menyertakan token, misalnya dengan `.with(csrf())` dari library `spring-security-test`.
:::
