---
sidebar_position: 3
---

# Spring dengan Anotasi

## 🤔 Apa yang Dipelajari?

Pada [konfigurasi XML](/spring/springframework/spring-xml), setiap bean ditulis satu per satu. Dengan **anotasi**, Spring bisa **menemukan bean sendiri** dan menyambungkan dependency-nya.

**Anotasi** adalah penanda pada kode Java yang memberi informasi tambahan. Contoh yang mungkin sudah Anda kenal adalah `@Override`.

## ✍️ Materi

1. Component scanning.
2. Autowiring lewat constructor.
3. Setter, method, dan field injection.
4. `@Qualifier` dan `@Primary`.
5. Nilai dengan `@Value`.
6. Scope dan lifecycle.

## 💻 Persiapan

Lanjutkan project `spring-dasar` dari seri sebelumnya. Class di seri ini diletakkan pada package **baru**, supaya tidak tercampur dengan class seri XML:

```
src/main/java/com/timposulabs/springdasar/kurir/
```

`Aplikasi.java` tetap di package `com.timposulabs.springdasar`. File XML dan properties tetap di `src/main/resources/`.

Jalankan dengan `mvn -q compile exec:java`. Kode di seri ini dicoba dengan Spring Framework **7.1.0**.
