---
sidebar_position: 9
title: 'HTTP Interface Client'
---

Untuk memanggil API lain, Anda cukup menulis **interface**. Spring membuat implementasinya. Fitur `@HttpExchange` sudah ada sebelum versi 4. Spring Framework 7 menambahkan **`@ImportHttpServices`** untuk mendaftarkannya secara ringkas.

Agar mudah dicoba, client di bab ini memanggil API katalog **pada aplikasi yang sama**.

**Hapus `VersiConfig`** dari bab sebelumnya. `BukuController` boleh tetap memakai `2+`.

## 📦 Dependency

`spring-boot-starter-webmvc` tidak membawa dukungan client ini. Tambahkan:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-restclient</artifactId>
</dependency>
```

## 📝 Interface Client

```java title="BukuClient.java"
package com.timposulabs.katalog;

import java.util.List;
import org.springframework.web.service.annotation.GetExchange;
import org.springframework.web.service.annotation.HttpExchange;

@HttpExchange("/api/buku")
public interface BukuClient {

    @GetExchange(version = "2")
    List<BukuV2> daftar();
}
```

Client juga memakai atribut `version`.

## 🔌 Daftarkan

```java title="KlienConfig.java"
package com.timposulabs.katalog;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.service.registry.ImportHttpServices;

@Configuration
@ImportHttpServices(group = "katalog", types = BukuClient.class)
public class KlienConfig {
}
```

## ▶️ Pemakai

```java title="CobaController.java"
package com.timposulabs.katalog;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class CobaController {

    private final BukuClient bukuClient;

    public CobaController(BukuClient bukuClient) {
        this.bukuClient = bukuClient;
    }

    @GetMapping("/coba")
    public List<BukuV2> coba() {
        return bukuClient.daftar();
    }
}
```

## ⚙️ Konfigurasi

Dua baris pertama untuk **server**, dua baris berikutnya untuk **client** pada group `katalog`:

```properties
spring.mvc.apiversion.use.header=X-API-Version
spring.mvc.apiversion.default=1

spring.http.serviceclient.katalog.base-url=http://localhost:8080
spring.http.serviceclient.katalog.apiversion.insert.header=X-API-Version
```

```bash
curl http://localhost:8080/coba
```

```text title="Response"
[{"judul":"Bumi Manusia","penulis":"Pramoedya Ananta Toer"}]
```

## 🔇 Jebakan: Versi Tidak Terkirim

`version = "2"` hanya menyatakan versi yang diinginkan. **Cara mengirimnya** ditentukan oleh `apiversion.insert`.

Hapus baris `apiversion.insert.header`, lalu panggil `/coba` lagi. Pada percobaan:

```text title="Response"
[{"judul":"Bumi Manusia","penulis":null}]
```

| Pengaturan client | Header yang diterima server | Data dari server |
| --- | --- | --- |
| Dengan `apiversion.insert.header` | `X-API-Version: 2` | Versi 2 |
| `base-url` saja | **Tidak ada** | Versi 1, **tanpa error** |

Server memakai versi bawaan, dan response tetap `200`. Versi 1 tidak mengirim `penulis`, tetapi client tetap membacanya ke dalam `BukuV2`. Hasilnya object yang **tampak normal dengan `penulis` bernilai `null`**.

:::tip
Uji bahwa client benar-benar memperoleh versi yang diminta. Status `200` saja tidak membuktikannya.
:::

Jika `base-url` juga tidak diatur, panggilan pada percobaan gagal dengan `IllegalStateException` bertuliskan `No ApiVersionInserter configured`.

## 🌐 Memanggil API Lain

Untuk server sungguhan, `base-url` diisi alamat server tersebut, dan cara penyisipan versi **harus cocok** dengan strategi server. Atur juga penanganan error dan *timeout* sesuai kebutuhan, yang tidak dibahas di bab ini.

## 🔗 Referensi

* [Panduan migrasi Spring Boot 4.0](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide)
* [API versioning di dokumentasi Spring Framework](https://docs.spring.io/spring-framework/reference/web/webmvc-versioning.html)
