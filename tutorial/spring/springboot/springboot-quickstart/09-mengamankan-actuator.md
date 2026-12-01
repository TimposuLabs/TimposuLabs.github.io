---
sidebar_position: 9
title: 'Mengamankan Actuator'
---

Target materi ini:

| Alamat | Akses |
| --- | --- |
| `/actuator/health` | Semua orang |
| Alamat Actuator lainnya | Hanya role `ADMIN` |
| Path aplikasi | Semua orang |

## 1️⃣ Tambahkan Dependency

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security-test</artifactId>
    <scope>test</scope>
</dependency>
```

Begitu Spring Security ditambahkan, aturan bawaannya langsung aktif:

| Alamat | Hasil tanpa login |
| --- | --- |
| `/` | `401` |
| `/actuator/health` | `200` |
| `/actuator/info` | `401` |

Spring Boot juga membuat user `user` dengan password acak yang tampil di log (`Using generated security password`).

:::note
Hasil di atas diperoleh dengan `curl`. Di browser, Anda bisa diarahkan ke halaman login.
:::

## 2️⃣ Konfigurasi Keamanan

Buat `KeamananConfig.java`:

```java
package com.timposulabs.quickstart;

import org.springframework.boot.health.actuate.endpoint.HealthEndpoint;
import org.springframework.boot.security.autoconfigure.actuate.web.servlet.EndpointRequest;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class KeamananConfig {

    @Bean
    SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http.authorizeHttpRequests(auth -> auth
                        .requestMatchers(EndpointRequest.to(HealthEndpoint.class)).permitAll()
                        .requestMatchers(EndpointRequest.toAnyEndpoint()).hasRole("ADMIN")
                        .anyRequest().permitAll())
                .httpBasic(Customizer.withDefaults());
        return http.build();
    }
}
```

* **Urutan aturan penting.** Aturan pertama yang cocok yang dipakai, jadi `health` ditulis lebih dulu.
* `EndpointRequest` mengikuti lokasi endpoint, sehingga aturan tetap berlaku jika *base path* diubah.
* `httpBasic` memungkinkan login lewat header, cocok untuk alat pemantau dan `curl`.

:::warning
`anyRequest().permitAll()` dipakai agar latihan tetap sederhana. Pada aplikasi sungguhan, kunci semua path secara default dan buka hanya yang memang untuk umum. Pembahasan keamanan ada di seri [Spring Boot MVC Security](/spring/springboot/springboot-mvc-security).
:::

:::info
Pada Spring Boot 4, package `EndpointRequest` dan `HealthEndpoint` berbeda dari yang banyak ditemukan di tutorial Spring Boot 3. Gunakan import di atas.
:::

## 3️⃣ User Admin

Tambahkan ke `application.properties`:

```properties
spring.security.user.name=admin
spring.security.user.password=${ADMIN_PASSWORD}
spring.security.user.roles=ADMIN
```

Password dibaca dari *environment variable*, sehingga tidak tersimpan di Git. Isi variabel sebelum menjalankan aplikasi:

```bash
# macOS / Linux
export ADMIN_PASSWORD='ganti-password-ini'
```

```powershell
# Windows PowerShell
$env:ADMIN_PASSWORD = "ganti-password-ini"
```

Pada project contoh ini, aplikasi **gagal start** jika variabel belum diisi. Di IDE, isi variabel pada *Run Configuration*.

:::note
User dari properti ini cocok untuk latihan. HTTP Basic hanya meng-*encode* password, bukan mengenkripsinya, sehingga di luar komputer sendiri wajib memakai **HTTPS**.
:::

## 4️⃣ Uji dengan `curl`

```bash
curl -i http://localhost:8080/actuator/health          # 200
curl -i http://localhost:8080/actuator/info            # 401
curl -i -u admin http://localhost:8080/actuator/info   # meminta password, lalu 200
```

## 5️⃣ Uji dengan Test

`src/test/java/com/timposulabs/quickstart/ActuatorSecurityTest.java`:

```java
package com.timposulabs.quickstart;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest(properties = "spring.security.user.password=password-test")
@AutoConfigureMockMvc
class ActuatorSecurityTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void healthTerbuka() throws Exception {
        mockMvc.perform(get("/actuator/health")).andExpect(status().isOk());
    }

    @Test
    void infoTanpaLoginDitolak() throws Exception {
        mockMvc.perform(get("/actuator/info")).andExpect(status().isUnauthorized());
    }

    @Test
    void infoUntukRoleLainDitolak() throws Exception {
        mockMvc.perform(get("/actuator/info").with(user("ade").roles("USERS")))
                .andExpect(status().isForbidden());
    }

    @Test
    void infoUntukAdmin() throws Exception {
        mockMvc.perform(get("/actuator/info").with(user("admin").roles("ADMIN")))
                .andExpect(status().isOk());
    }
}
```

Pada test ini, `401` berarti **belum login**, sedangkan `403` berarti sudah login tetapi **tidak berhak**.

:::tip
Test `contextLoads` bawaan Initializr juga memuat konfigurasi ini. Agar bisa berjalan tanpa `ADMIN_PASSWORD`, ubah anotasinya menjadi `@SpringBootTest(properties = "spring.security.user.password=password-test")`.
:::

## 6️⃣ Mengubah Base Path (Opsional)

```properties
management.endpoints.web.base-path=/kelola
```

Alamatnya menjadi `/kelola/health`. Mengganti path **bukan pengamanan**. Aturan akses tetap diperlukan. Materi selanjutnya tetap memakai `/actuator`.
