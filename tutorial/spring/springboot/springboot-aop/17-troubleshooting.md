---
sidebar_position: 17
title: 'Troubleshooting dan Ringkasan'
---

## 🔇 Advice Tidak Berjalan, Tanpa Error

Ini masalah yang paling membingungkan. Periksa berurutan:

| Pemeriksaan | Penjelasan |
| --- | --- |
| Ada `@Aspect` **dan** `@Component`? | Keduanya diperlukan |
| Class aspect berada di package yang dipindai? | Lihat [component scanning](/spring/springboot/spring-core/component-scanning) |
| Pointcut dari class lain ditulis dengan nama lengkap? | Nama pendek tidak ditemukan |
| Package, nama class, dan pola parameter benar? | `.` dan `..` berbeda artinya, begitu juga `()` dan `(..)` |
| Nama pada `returning` atau `throwing` sama dengan nama parameter? | Pada percobaan, nama `returning` yang berbeda membuat advice diam saja |
| Tipe parameter `returning` atau `throwing` sesuai? | Tipe yang tidak sesuai menyaring advice |
| Panggilannya melewati proxy? | Lihat [keterbatasan proxy](/spring/springboot/springboot-aop/keterbatasan-proxy) |

## 🪵 Melihat Log AOP

```properties
logging.level.org.springframework.aop=debug
```

Tiga kesalahan berikut dicoba pada aplikasi Spring Boot. Semuanya menghasilkan baris `Pointcut parser rejected expression [...]`, yang diikuti penyebabnya:

| Kesalahan | Penyebab yang tertulis di log |
| --- | --- |
| Nama pointcut tidak ada | `can't find referenced pointcut tidakAda` |
| Sintaks salah, misalnya kurung tidak lengkap | `Pointcut is not well-formed` |
| Tipe ditulis tanpa package | `no match for this type name: Produk` |

Pada ketiganya, **aplikasi tetap start dan melayani request**, hanya advice-nya yang tidak berjalan. Pesan tersebut **tidak terlihat pada level log bawaan**, hanya pada DEBUG.

:::tip Pastikan dengan test
Karena advice bisa gagal tanpa suara, **uji bahwa aspect penting benar-benar berjalan**, terutama untuk keamanan dan audit. Jangan hanya mengandalkan aplikasi yang berhasil start.
:::

## 💥 Aplikasi Gagal Start

Jika muncul `Could not generate CGLIB subclass` disertai `Cannot subclass final class`, periksa apakah pointcut terlalu luas hingga mengenai class framework. [Batasi ke package aplikasi](/spring/springboot/springboot-aop/pointcut-parameter-dan-package).

## 📋 Memilih Advice

| Kebutuhan | Advice |
| --- | --- |
| Memeriksa atau mencatat sebelum method | `@Before` |
| Membaca hasil saat berhasil | `@AfterReturning` |
| Bereaksi terhadap error tanpa menahannya | `@AfterThrowing` |
| Tindakan yang harus terjadi pada sukses maupun gagal | `@After` |
| Mengukur waktu, mengganti hasil, atau menangani error | `@Around` |

## 🗺️ Contekan Pointcut

| Pointcut | Cakupan |
| --- | --- |
| `execution(* com.contoh.service.*.*(..))` | Semua method class di package `service` |
| `execution(* com.contoh..*.*(..))` | Package `contoh` beserta sub-package |
| `execution(* com.contoh.service.BukuService.*(..))` | Semua method satu class |
| `execution(* com.contoh.service.*.cari*(..))` | Method berawalan `cari` |
| `a() && !b()` | Cocok dengan `a`, tetapi bukan `b` |

## ✅ Praktik yang Baik

* Advice **singkat**, tanpa proses berat.
* Pointcut dibatasi ke package aplikasi.
* Aturan bisnis utama tetap di service, bukan di aspect.
* Beri nama aspect yang jelas dan beri tahu tim apa saja yang aktif.
* Pakai fitur bawaan jika sudah tersedia, misalnya `@Transactional`, [Spring Security](/spring/springboot/springboot-rest-security), dan [global exception handler](/spring/springboot/springboot-rest-crud/global-exception-handling).

## 🔗 Referensi

* [Dokumentasi resmi Spring AOP](https://docs.spring.io/spring-framework/reference/core/aop.html)
