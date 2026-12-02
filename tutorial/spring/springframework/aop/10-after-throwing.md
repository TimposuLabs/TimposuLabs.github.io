---
sidebar_position: 10
title: '@AfterThrowing'
---

`@AfterThrowing` berjalan **setelah method melempar exception**.

## 🧰 Kegunaan

* **Logging** exception.
* **Audit** kegagalan.
* **Memberi tahu** tim DevOps lewat email atau SMS.

## 🛠️ Langkah

1. Tambahkan `try-catch` pada aplikasi utama.
2. Ubah `AkunDao` agar bisa **mensimulasikan** exception.
3. Tambahkan advice `@AfterThrowing`.

## 1️⃣ Mensimulasikan Exception

Tambahkan versi `cariAkun` dengan parameter **tripwire**, sebuah pemicu untuk sengaja membuat kegagalan:

```java title="dao/AkunDao.java"
public List<Akun> cariAkun(boolean tripwire) {
    if (tripwire) {
        throw new RuntimeException("Ada masalah! Tripwire aktif.");
    }
    return cariAkun();
}
```

Aplikasi utama memanggilnya dengan `try-catch`:

```java title="Aplikasi.java"
try {
    akunDao.cariAkun(true);
} catch (Exception e) {
    System.out.println("\nProgram utama menangkap: " + e);
}
```

## 2️⃣ Advice

```java title="aspect/DemoLoggingAspect.java"
package com.timposulabs.aopdemo.aspect;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.AfterThrowing;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class DemoLoggingAspect {

    @AfterThrowing(
            pointcut = "execution(* com.timposulabs.aopdemo.dao.AkunDao.cariAkun(..))",
            throwing = "pengecualian")
    public void setelahMelemparException(JoinPoint joinPoint, Throwable pengecualian) {
        System.out.println("\n=====>>> Menjalankan @AfterThrowing pada method: " + joinPoint.getSignature());
        System.out.println("=====>>> exception: " + pengecualian);
    }
}
```

| Atribut | Arti |
| --- | --- |
| `throwing` | Nama **parameter advice** yang akan menampung exception |

Pointcut memakai `cariAkun(..)` agar cocok dengan semua versi `cariAkun`.

## ▶️ Hasil

```text title="Output"
=====>>> Menjalankan @AfterThrowing pada method: List com.timposulabs.aopdemo.dao.AkunDao.cariAkun(boolean)
=====>>> exception: java.lang.RuntimeException: Ada masalah! Tripwire aktif.

Program utama menangkap: java.lang.RuntimeException: Ada masalah! Tripwire aktif.
```

Perhatikan baris terakhir: **exception tetap sampai ke program utama**. `@AfterThrowing` hanya mengamati, tidak menelannya. Untuk menangani atau mengganti exception, pakai [`@Around`](/spring/springframework/aop/around).

:::tip Membatasi tipe exception
Tipe parameter pada `throwing` menyaring exception yang diterima. Dengan `Throwable`, semua exception ditangkap. Jika diganti, misalnya `IllegalStateException`, advice hanya berjalan untuk tipe itu.
:::
