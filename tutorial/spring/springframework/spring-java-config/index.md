---
sidebar_position: 4
---

# Spring dengan Konfigurasi Java

## 🤔 Apa yang Dipelajari?

Spring container bisa dikonfigurasi **seluruhnya dengan kode Java, tanpa XML**. Konfigurasinya diperiksa oleh compiler dan bisa dipandu IDE.

## 🗺️ Tiga Cara Konfigurasi

| Cara | Bean didaftarkan lewat |
| --- | --- |
| [XML](/spring/springframework/spring-xml) | Tag `<bean>` |
| [XML dan anotasi](/spring/springframework/spring-anotasi) | `<context:component-scan>` dan `@Component` |
| **Java** | `@Configuration`, dengan `@ComponentScan` atau method `@Bean` |

## ✍️ Materi

1. Konfigurasi Java dan component scanning.
2. Mendefinisikan bean dengan `@Bean`.
3. Cara kerja `@Bean`.
4. Nilai dari file properties.
5. Ringkasan dan troubleshooting.

## 💻 Persiapan

Lanjutkan project `spring-dasar`. Class di seri ini memakai package **baru**:

```
src/main/java/com/timposulabs/springdasar/javaconfig/
```

Pahami dulu seri [Spring dengan Anotasi](/spring/springframework/spring-anotasi). Kode di seri ini dicoba dengan Spring Framework **7.1.0**.
