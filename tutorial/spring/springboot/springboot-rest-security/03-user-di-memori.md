---
sidebar_position: 3
title: 'User di Memori'
---

## 🧑‍🤝‍🧑 User Latihan

| User | Password latihan | Role |
| --- | --- | --- |
| `aco` | `latihan123` | `STAF` |
| `ade` | `latihan123` | `STAF`, `MANAJER` |
| `ucup` | `latihan123` | `STAF`, `MANAJER`, `ADMIN` |

Nama role bebas ditentukan sendiri.

## 🔐 Format Password

Spring Security menyimpan password dengan pola:

```
{id}hasilEncode
```

| Contoh | Arti |
| --- | --- |
| `{noop}latihan123` | Teks biasa, tanpa pengamanan |
| `{bcrypt}$2a$10$...` | Hash BCrypt |

:::danger
`{noop}` **hanya untuk latihan**. Password tersimpan apa adanya.
:::

## 1️⃣ Class Konfigurasi

Buat package `security`, lalu `KeamananConfig.java`:

```java
package com.timposulabs.restcrud.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;

@Configuration
public class KeamananConfig {

    @Bean
    InMemoryUserDetailsManager userDetailsManager() {
        UserDetails aco = User.builder()
                .username("aco")
                .password("{noop}latihan123")
                .roles("STAF")
                .build();

        UserDetails ade = User.builder()
                .username("ade")
                .password("{noop}latihan123")
                .roles("STAF", "MANAJER")
                .build();

        UserDetails ucup = User.builder()
                .username("ucup")
                .password("{noop}latihan123")
                .roles("STAF", "MANAJER", "ADMIN")
                .build();

        return new InMemoryUserDetailsManager(aco, ade, ucup);
    }
}
```

## 2️⃣ Uji Coba

```bash
curl -u aco:latihan123 http://localhost:8080/api/produk
```

:::note
Menulis password di perintah memudahkan latihan, tetapi tersimpan di riwayat terminal. Jangan lakukan untuk password sungguhan.
:::

| Percobaan | Hasil `GET /api/produk` |
| --- | --- |
| `aco`, `ade`, atau `ucup` dengan password benar | `200` |
| Password salah | `401` |
| User dari `spring.security.user.*` | `401`, karena sudah digantikan |

Saat ini setiap user yang berhasil login bisa membaca data. Role belum diperiksa. Itu tugas materi berikutnya.
