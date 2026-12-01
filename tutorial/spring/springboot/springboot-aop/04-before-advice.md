---
sidebar_position: 4
title: 'Advice @Before'
---

`@Before` menjalankan kode **sebelum** sebuah method dieksekusi. Contoh pemakaiannya: logging, pemeriksaan hak akses, dan audit.

## ✍️ Aspect Pertama

Buat sub-package `aspect`:

```java title="aspect/LoggingAspect.java"
package com.timposulabs.perpustakaan.aspect;

import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class LoggingAspect {

    @Before("execution(public void tambah())")
    public void sebelumTambah() {
        System.out.println(">> Log: akan menambah data");
    }
}
```

| Bagian | Fungsi |
| --- | --- |
| `@Aspect` | Menandai class sebagai aspect |
| `@Component` | Menjadikannya bean. **`@Aspect` saja tidak membuat class ditemukan** oleh component scanning |
| `@Before(...)` | Jenis advice beserta pointcut-nya |
| `sebelumTambah` | Nama method bebas |

Pointcut `execution(public void tambah())` dibaca: method `public`, tipe kembalian `void`, bernama `tambah`, tanpa parameter, **di class mana pun**.

## ▶️ Jalankan

Isi runner:

```java title="Isi runner"
bukuRepository.tambah();
System.out.println("--- panggil lagi ---");
bukuRepository.tambah();
```

```text title="Output"
>> Log: akan menambah data
  [BukuRepository] tambah()
--- panggil lagi ---
>> Log: akan menambah data
  [BukuRepository] tambah()
```

Advice berjalan **setiap kali** method dipanggil, padahal `BukuRepository` tidak diubah sama sekali.

## 🔎 Melihat Proxy

Ganti isi runner:

```java title="Isi runner"
System.out.println(bukuRepository.getClass().getSimpleName());
```

```text title="Output"
BukuRepository$$SpringCGLIB$$0
```

Yang diterima runner adalah **proxy**, yaitu subclass yang dibuat saat aplikasi berjalan. Tanpa aspect yang cocok, hasilnya hanya `BukuRepository`.

## 🛑 Jika Advice Melempar Exception

Jika advice `@Before` melempar exception, **method target tidak dijalankan** dan exception diteruskan ke pemanggil. Sifat ini bisa dipakai untuk menolak akses.

:::warning
Object yang dibuat sendiri dengan `new BukuRepository()` **tidak diberi advice**. Spring AOP hanya bekerja pada bean yang diambil dari Spring container.
:::
