---
sidebar_position: 3
title: 'Konfigurasi dan Package Test'
---

Bagaimana `@SpringBootTest` tahu aplikasi mana yang harus dimuat?

## 🔍 Cara Pencariannya

Spring mencari class konfigurasi (`@SpringBootApplication`) mulai dari **package class test, lalu naik ke package di atasnya**.

| Package aplikasi | Package test | Ditemukan otomatis? |
| --- | --- | --- |
| `com.timposulabs.toko` | `com.timposulabs.toko` | ✅ Ya |
| `com.timposulabs.toko` | `com.timposulabs.toko.layanan` | ✅ Ya (sub-package) |
| `com.timposulabs.toko` | `com.timposulabs.pengujian` | ❌ Tidak |

## 1️⃣ Cara Termudah: Package yang Sama

Letakkan class test di `src/test/java` dengan package yang sama dengan class utama. Tidak perlu konfigurasi tambahan.

## 2️⃣ Jika Package Berbeda

Misalnya class test berada di `com.timposulabs.pengujian`:

```java
package com.timposulabs.pengujian;

@SpringBootTest
class PackageBedaTest {

    @Test
    void contextTerbaca() {
    }
}
```

Test tersebut gagal dengan pesan:

```
Unable to find a @SpringBootConfiguration by searching packages upwards from the test.
You can use @ContextConfiguration, @SpringBootTest(classes=...) ...
```

Pesan error-nya sudah memberi petunjuk. Tunjuk class utama secara langsung lewat atribut `classes`:

```java
import com.timposulabs.toko.TokoApplication;

@SpringBootTest(classes = TokoApplication.class)
class PackageBedaTest {
    // ...
}
```

:::tip
Ikuti konvensi **package yang sama**. Konfigurasinya lebih sedikit dan test lebih mudah ditemukan. Class `PackageBedaTest` di atas hanya untuk percobaan, jadi boleh dihapus sebelum melanjutkan.
:::
