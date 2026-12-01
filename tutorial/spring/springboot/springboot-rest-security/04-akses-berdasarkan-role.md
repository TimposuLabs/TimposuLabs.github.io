---
sidebar_position: 4
title: 'Membatasi Akses Berdasarkan Role'
---

## 🎯 Aturan yang Diinginkan

| Request | Role yang dibutuhkan |
| --- | --- |
| `GET /api/produk`, `GET /api/produk/{id}` | `STAF` |
| `POST /api/produk` | `MANAJER` |
| `PUT /api/produk/{id}` | `MANAJER` |
| `PATCH /api/produk/{id}` | `MANAJER` |
| `DELETE /api/produk/{id}` | `ADMIN` |
| Alamat lainnya | **Ditolak** |

## 1️⃣ `SecurityFilterChain`

Tambahkan method berikut ke `KeamananConfig`:

```java
@Bean
SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    http.authorizeHttpRequests(auth -> auth
            .requestMatchers(HttpMethod.GET, "/api/produk/**").hasRole("STAF")
            .requestMatchers(HttpMethod.POST, "/api/produk").hasRole("MANAJER")
            .requestMatchers(HttpMethod.PUT, "/api/produk/**").hasRole("MANAJER")
            .requestMatchers(HttpMethod.PATCH, "/api/produk/**").hasRole("MANAJER")
            .requestMatchers(HttpMethod.DELETE, "/api/produk/**").hasRole("ADMIN")
            .anyRequest().denyAll());

    http.httpBasic(Customizer.withDefaults());
    http.csrf(csrf -> csrf.disable());
    http.sessionManagement(session ->
            session.sessionCreationPolicy(SessionCreationPolicy.STATELESS));

    return http.build();
}
```

Import:

```java
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
```

| Bagian | Fungsi |
| --- | --- |
| `requestMatchers(method, pola)` | Mencocokkan method **dan** path |
| `hasRole("STAF")` | Satu role. Spring menambahkan awalan `ROLE_` |
| `hasAnyRole("A", "B")` | Cukup salah satu role |
| `anyRequest().denyAll()` | Menolak semua yang tidak cocok |
| `httpBasic(...)` | Mengaktifkan HTTP Basic. Harus ditulis karena kita membuat chain sendiri |
| `csrf(...)` | Dibahas di materi berikutnya |
| `STATELESS` | Aplikasi tidak memakai session untuk menyimpan status login |

**Urutan penting.** Aturan pertama yang cocok yang dipakai, sehingga `anyRequest()` selalu paling akhir.

## ⭐ Arti `/**`

`/api/produk/**` mencakup `/api/produk` dan semua path di bawahnya, misalnya `/api/produk/2`.

:::warning
Karena `PUT`, `PATCH`, dan `DELETE` membawa ID di path, aturannya **harus** memakai `/**`. Dalam percobaan, aturan `PUT` yang hanya `"/api/produk"` membuat `PUT /api/produk/2` oleh manajer ditolak dengan `403`.

Hal yang sama berlaku pada [Spring Data REST](/spring/springboot/springboot-rest-crud/spring-data-rest), yang juga memakai ID di path.
:::

## 2️⃣ Hasil Uji

| User | `GET` daftar dan satu | `POST` | `PUT` | `PATCH` | `DELETE` |
| --- | --- | --- | --- | --- | --- |
| Tanpa login | `401` | `401` | `401` | `401` | `401` |
| `aco` | `200` | `403` | `403` | `403` | `403` |
| `ade` | `200` | `201` | `200` | `200` | `403` |
| `ucup` | `200` | `201` | `200` | `200` | `204` |

## 💡 Role Tidak Otomatis Bertingkat

`ADMIN` **tidak** otomatis memiliki hak `STAF`. Karena itu `ucup` diberi ketiga role. Ketika `ROLE_STAF` milik `ucup` dihapus (dicoba dengan data di database), `GET` menghasilkan `403`.

Jika ingin hubungan bertingkat, Spring Security menyediakan fitur **role hierarchy**.
