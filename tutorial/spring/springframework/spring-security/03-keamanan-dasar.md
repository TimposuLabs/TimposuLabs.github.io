---
sidebar_position: 3
title: 'Keamanan Dasar'
---

## 🛠️ Langkah

1. Menambahkan dependency Spring Security.
2. Membuat *security initializer*, agar filter keamanan aktif.
3. Membuat konfigurasi keamanan dengan pengguna, password, dan role.
4. Menghubungkan konfigurasi ke aplikasi.

## 1️⃣ Dependency

```xml title="pom.xml"
<dependency>
    <groupId>org.springframework.security</groupId>
    <artifactId>spring-security-web</artifactId>
    <version>7.2.0</version>
</dependency>
<dependency>
    <groupId>org.springframework.security</groupId>
    <artifactId>spring-security-config</artifactId>
    <version>7.2.0</version>
</dependency>
```

Cari koordinatnya dengan cara pada [bab Maven](/spring/springframework/maven/mencari-dependency). Dua dependency ini cukup untuk keamanan dasar.

## 2️⃣ Security Initializer

Spring menyediakan *initializer* yang **mendaftarkan filter keamanan** ke servlet container. Tanpanya, filter tidak aktif, dan keamanan tidak berjalan sama sekali.

```java title="config/SecurityWebAppInitializer.java"
package com.timposulabs.keamanan.config;

import org.springframework.security.web.context.AbstractSecurityWebApplicationInitializer;

public class SecurityWebAppInitializer extends AbstractSecurityWebApplicationInitializer {
}
```

Cukup mewarisi class itu. Tidak ada method yang perlu ditimpa dan tidak ada yang perlu dikonfigurasi. Nama class-nya panjang dan tampak menakutkan, tetapi isinya kosong.

## 3️⃣ Konfigurasi Keamanan

```java title="config/KeamananConfig.java"
package com.timposulabs.keamanan.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class KeamananConfig {

    @Bean
    public UserDetailsService userDetailsService() {
        UserDetails john = User.withUsername("john")
                .password("{noop}test123")
                .roles("KARYAWAN")
                .build();
        UserDetails mary = User.withUsername("mary")
                .password("{noop}test123")
                .roles("MANAJER")
                .build();
        UserDetails susan = User.withUsername("susan")
                .password("{noop}test123")
                .roles("ADMIN")
                .build();
        return new InMemoryUserDetailsManager(john, mary, susan);
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .authorizeHttpRequests(auth -> auth.anyRequest().authenticated())
                .formLogin(Customizer.withDefaults());
        return http.build();
    }
}
```

| Bagian | Arti |
| --- | --- |
| `@EnableWebSecurity` | Mengaktifkan dukungan keamanan web Spring Security |
| `UserDetailsService` | Sumber data pengguna. Di sini disimpan **di memori** (*in-memory*), sekadar untuk memulai |
| `InMemoryUserDetailsManager` | Implementasi `UserDetailsService` yang menyimpan pengguna di memori |
| `{noop}` | Awalan format password: **tanpa enkripsi** (*no operation*). Hanya untuk belajar |
| `roles("KARYAWAN")` | Role pengguna. Spring menyimpannya sebagai `ROLE_KARYAWAN` |
| `SecurityFilterChain` | Aturan keamanan HTTP |
| `anyRequest().authenticated()` | **Semua** request harus dari pengguna yang sudah login |
| `formLogin(Customizer.withDefaults())` | Memakai halaman login **bawaan** Spring |

:::danger Peringatan: kode kursus sudah tidak berlaku
Kursus ini menulis `class DemoSecurityConfig extends WebSecurityConfigurerAdapter` dan menimpa `configure(AuthenticationManagerBuilder auth)`, lalu `auth.inMemoryAuthentication().withUser(...)`. Class `WebSecurityConfigurerAdapter` sudah **dihapus** pada Spring Security versi baru, sehingga kode itu tidak bisa dikompilasi. Lecture "HEADS UP" pada kursus membahas hal ini. Padanannya adalah dua bean seperti di atas: `UserDetailsService` dan `SecurityFilterChain`.
:::

### Format Password

Spring Security mengharapkan password berformat `{id}passwordTerenkripsi`. `{noop}` berarti teks polos. Pada [bab bcrypt](/spring/springframework/spring-security/enkripsi-password-bcrypt), kita memakai `{bcrypt}`.

## 4️⃣ Menghubungkan Konfigurasi

Beri tahu Spring bahwa `KeamananConfig` adalah konfigurasi **root**:

```java title="config/WebAppInitializer.java"
@Override
protected Class<?>[] getRootConfigClasses() {
    return new Class<?>[] {KeamananConfig.class};
}
```

Filter keamanan mencari konfigurasinya di konteks root, sehingga di sinilah tempatnya.

## ▶️ Uji

```bash
mvn jetty:run
```

Buka `http://localhost:8080/`. Anda dialihkan ke `/login`, halaman login bawaan Spring. Pada percobaan, `GET /` tanpa login menghasilkan HTTP 302 dengan `Location: /login`, dan halaman login memuat kolom `username`, `password`, serta kolom tersembunyi `_csrf`.

| Percobaan | Hasil |
| --- | --- |
| Login `john` dengan password salah | Dialihkan ke `/login?error` |
| Login `john` dengan `test123` | Dialihkan ke `/`, beranda tampil |

Anda baru saja mengamankan seluruh aplikasi dengan sekitar 40 baris kode.

:::note Satu context root per aplikasi
Kursus meminta Anda mengganti *context root* untuk setiap salinan project di Eclipse, karena Tomcat menolak dua aplikasi dengan path yang sama. Pada plugin Jetty, aplikasi berjalan di `/` dan tidak ada masalah itu, selama hanya satu yang berjalan pada satu port.
:::
