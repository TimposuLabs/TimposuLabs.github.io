---
sidebar_position: 6
title: 'Pointcut: Parameter dan Package'
---

## 🧮 Pola Parameter

| Pola | Artinya |
| --- | --- |
| `()` | Tanpa parameter |
| `(*)` | Tepat **satu** parameter, tipe apa pun |
| `(..)` | Nol atau lebih parameter |
| `(com.contoh.Buku)` | Tepat satu parameter bertipe `Buku` |
| `(com.contoh.Buku, ..)` | Parameter pertama `Buku`, sisanya bebas |

## 📘 Class Buku

```java title="model/Buku.java"
package com.timposulabs.perpustakaan.model;

public class Buku {

    private String judul;
    private final String penulis;

    public Buku(String judul, String penulis) {
        this.judul = judul;
        this.penulis = penulis;
    }

    public String getJudul() {
        return judul;
    }

    public void setJudul(String judul) {
        this.judul = judul;
    }

    public String getPenulis() {
        return penulis;
    }

    @Override
    public String toString() {
        return judul + " (" + penulis + ")";
    }
}
```

Tambahkan versi `tambah` yang menerima data (*overload*):

```java title="repository/BukuRepository.java"
package com.timposulabs.perpustakaan.repository;

import com.timposulabs.perpustakaan.model.Buku;
import org.springframework.stereotype.Repository;

@Repository
public class BukuRepository {

    public void tambah() {
        System.out.println("  [BukuRepository] tambah()");
    }

    public void tambah(Buku buku, boolean referensi) {
        System.out.println("  [BukuRepository] tambah(buku, referensi)");
    }

    public boolean tambahStok() {
        System.out.println("  [BukuRepository] tambahStok()");
        return true;
    }
}
```

## 🧪 Perbandingan

`Buku(2)` berarti method `tambah` milik `BukuRepository` yang punya dua parameter. Pada kolom pointcut, `...Buku` menyingkat `com.timposulabs.perpustakaan.model.Buku`.

| Pointcut | `tambah()` Buku dan Anggota | `Buku(2)` | `tambahStok()` |
| --- | :---: | :---: | :---: |
| `execution(* tambah*())` | ✅ | ❌ | ✅ |
| `execution(* tambah*(*))` | ❌ | ❌ | ❌ |
| `execution(* tambah*(..))` | ✅ | ✅ | ✅ |
| `execution(* tambah*(...Buku))` | ❌ | ❌ ada dua parameter | ❌ |
| `execution(* tambah*(...Buku, ..))` | ❌ | ✅ | ❌ |

Yang ditulis hanyalah **tipe**, bukan nama parameter.

:::warning
Tipe harus ditulis **lengkap dengan package**. Pointcut `execution(* tambah*(Buku, ..))` ditolak dengan pesan `no match for this type name: Buku`. Pada percobaan di Spring Boot dengan kesalahan yang sama, **aplikasi tetap start tetapi advice tidak berjalan**, dan pesannya hanya terlihat di [log DEBUG](/spring/springboot/springboot-aop/troubleshooting).
:::

## 🗂️ Semua Method dalam Package

```
execution(* com.timposulabs.perpustakaan.repository.*.*(..))
          │ └──────────────── package ────────────┘ │ │  │
          tipe kembalian                       class method parameter
```

| Pola package | Cakupan |
| --- | --- |
| `...perpustakaan.repository.*.*(..)` | Class di package `repository` saja |
| `...perpustakaan..*.*(..)` | Package `perpustakaan` **beserta semua sub-package** |

Perhatikan satu titik dan dua titik. Pada percobaan, `...perpustakaan.*.*(..)` **tidak mencakup** class di sub-package `repository`.

## 🚨 Jangan Terlalu Luas

Pointcut tanpa batasan package bisa mengenai class milik **framework**. Dua pointcut ini dicoba pada aplikasi web Spring Boot:

```java
@Before("execution(* get*(..))")
@Before("execution(* *(..))")
```

Keduanya membuat aplikasi **gagal start**:

```
Could not generate CGLIB subclass of class org.springframework.boot.tomcat.autoconfigure.servlet.TomcatServletWebServerAutoConfiguration
...
Cannot subclass final class
```

Spring mencoba membuat proxy untuk bean internal yang tidak bisa dibuatkan proxy.

:::tip
**Selalu batasi pointcut ke package aplikasi Anda.** Pointcut luas di bab ini hanya aman karena aplikasi console contohnya sangat kecil.
:::
