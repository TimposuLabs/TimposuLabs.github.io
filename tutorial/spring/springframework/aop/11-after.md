---
sidebar_position: 11
title: '@After'
---

`@After` berjalan setelah method selesai, **baik berhasil maupun gagal**. Cara kerjanya seperti blok `finally` pada `try-catch-finally`.

## 🧰 Kegunaan

* **Logging** atau audit yang harus tercatat apa pun hasilnya.
* **Membersihkan** sumber daya.

`@After` **tidak bisa membaca** hasil maupun exception dari method. Jika Anda membutuhkannya, pakai `@AfterReturning` atau `@AfterThrowing`.

## 🧩 Aspect

Agar urutannya terlihat, kita pasang ketiganya pada method yang sama:

```java title="aspect/DemoLoggingAspect.java"
package com.timposulabs.aopdemo.aspect;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.After;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.AfterThrowing;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class DemoLoggingAspect {

    @AfterThrowing(
            pointcut = "execution(* com.timposulabs.aopdemo.dao.AkunDao.cariAkun(..))",
            throwing = "pengecualian")
    public void setelahMelemparException(Throwable pengecualian) {
        System.out.println("=====>>> @AfterThrowing: " + pengecualian.getMessage());
    }

    @AfterReturning(
            pointcut = "execution(* com.timposulabs.aopdemo.dao.AkunDao.cariAkun(..))",
            returning = "hasil")
    public void setelahMengembalikan(Object hasil) {
        System.out.println("=====>>> @AfterReturning");
    }

    @After("execution(* com.timposulabs.aopdemo.dao.AkunDao.cariAkun(..))")
    public void setelahSelesai(JoinPoint joinPoint) {
        System.out.println("=====>>> @After (finally) pada method: " + joinPoint.getSignature());
    }
}
```

## ▶️ Uji

Panggil `cariAkun(false)` untuk kasus **sukses**, lalu `cariAkun(true)` untuk kasus **gagal**:

```java title="Aplikasi.java"
akunDao.cariAkun(false);

try {
    akunDao.cariAkun(true);
} catch (Exception e) {
    System.out.println("\nProgram utama menangkap: " + e);
}
```

```text title="Output"
-- cariAkun(false)
=====>>> @AfterReturning
=====>>> @After (finally) pada method: List com.timposulabs.aopdemo.dao.AkunDao.cariAkun(boolean)

-- cariAkun(true)
=====>>> @AfterThrowing: Ada masalah! Tripwire aktif.
=====>>> @After (finally) pada method: List com.timposulabs.aopdemo.dao.AkunDao.cariAkun(boolean)

Program utama menangkap: java.lang.RuntimeException: Ada masalah! Tripwire aktif.
```

* `@After` berjalan pada **kedua** kasus.
* `@AfterReturning` hanya pada sukses, dan `@AfterThrowing` hanya pada gagal.
* Pada percobaan ini, `@After` berjalan **setelah** `@AfterReturning` dan `@AfterThrowing`. Jangan menulis kode yang bergantung pada urutan sebaliknya.
* Exception tetap sampai ke program utama.

:::info Catatan dari kursus
Kursus ini memiliki lecture khusus berjudul "HEADS UP" tentang `@After` yang berjalan **setelah** `@AfterThrowing`. Percobaan di atas menunjukkan urutan yang sama pada Spring 7.1.
:::
