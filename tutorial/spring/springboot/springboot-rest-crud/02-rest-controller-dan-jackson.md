---
sidebar_position: 2
title: 'REST Controller dan Jackson'
---

Starter web (`spring-boot-starter-webmvc`) sudah membawa dukungan REST dan konversi JSON.

## 1️⃣ Controller Pertama

`rest/HaloRestController.java`:

```java
package com.timposulabs.restcrud.rest;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/test")
public class HaloRestController {

    @GetMapping("/halo")
    public String halo() {
        return "Halo REST!";
    }
}
```

`@RequestMapping` di class menjadi awalan semua path. Jalankan aplikasi, lalu buka http://localhost:8080/test/halo:

```
Halo REST!
```

## 2️⃣ Data Binding dengan Jackson

**Data binding** adalah konversi antara JSON dan objek Java. Istilah lainnya *serialization* dan *deserialization*. Spring Boot menyerahkan tugas ini kepada library **Jackson** (pada Spring Boot 4 memakai **Jackson 3**).

| Arah | Terjadi saat |
| --- | --- |
| Java → JSON | Method controller mengembalikan objek |
| JSON → Java | Parameter ditandai `@RequestBody` |

Pada class biasa (POJO) seperti contoh di bawah, Jackson membaca nilai lewat **getter**, dan mengisinya lewat **setter** atau constructor yang sesuai. Jackson juga mendukung `record` dan bisa dikonfigurasi membaca field.

## 3️⃣ Class Data

`entity/Pelanggan.java`:

```java
package com.timposulabs.restcrud.entity;

public class Pelanggan {

    private String nama;
    private String kota;

    public Pelanggan() {
    }

    public Pelanggan(String nama, String kota) {
        this.nama = nama;
        this.kota = kota;
    }

    public String getNama() {
        return nama;
    }

    public void setNama(String nama) {
        this.nama = nama;
    }

    public String getKota() {
        return kota;
    }

    public void setKota(String kota) {
        this.kota = kota;
    }
}
```

:::note
`Pelanggan` belum menjadi entity JPA. Datanya hanya disimpan di memori.
:::

## 4️⃣ Mengembalikan Daftar

`rest/PelangganRestController.java`:

```java
package com.timposulabs.restcrud.rest;

import com.timposulabs.restcrud.entity.Pelanggan;
import jakarta.annotation.PostConstruct;
import java.util.ArrayList;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class PelangganRestController {

    private final List<Pelanggan> daftar = new ArrayList<>();

    @PostConstruct
    void muatData() {
        daftar.add(new Pelanggan("Aco", "Makassar"));
        daftar.add(new Pelanggan("Ade", "Bandung"));
        daftar.add(new Pelanggan("Inaya", "Surabaya"));
    }

    @GetMapping("/pelanggan")
    public List<Pelanggan> semua() {
        return daftar;
    }
}
```

Hasil `GET /api/pelanggan`:

```json
[{"nama":"Aco","kota":"Makassar"},{"nama":"Ade","kota":"Bandung"},{"nama":"Inaya","kota":"Surabaya"}]
```

`List` otomatis menjadi array JSON.

## 💡 Mengapa `@PostConstruct`?

Jika daftar dibuat di dalam method `semua()`, data dibuat ulang pada **setiap request**. Dengan [`@PostConstruct`](/spring/springboot/spring-core/bean-lifecycle), data dimuat sekali saat controller disiapkan.

:::warning
Controller adalah *singleton* yang dipakai bersama semua request. Daftar ini aman di contoh karena hanya **dibaca**. Data yang berubah-ubah sebaiknya disimpan di database.
:::
