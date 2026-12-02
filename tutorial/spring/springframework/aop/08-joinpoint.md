---
sidebar_position: 8
title: 'Membaca Argumen dengan JoinPoint'
---

## 🤔 Masalah

Di dalam aspect untuk logging, bagaimana mengetahui **method apa** yang dipanggil dan **argumen apa** yang dikirim?

Jawabannya: tambahkan parameter bertipe **`JoinPoint`** pada method advice. Spring mengisinya dengan informasi tentang pemanggilan yang sedang terjadi.

## 1️⃣ Signature Method

```java
MethodSignature signature = (MethodSignature) joinPoint.getSignature();
System.out.println("Method: " + signature);
```

`getSignature()` mengembalikan `Signature`, yang di-*cast* menjadi `MethodSignature` agar mudah dipakai.

## 2️⃣ Argumen Method

```java
Object[] argumen = joinPoint.getArgs();
```

Hasilnya array `Object`, sehingga Anda perlu memeriksa tipenya sebelum memakainya.

## 🧩 Aspect Lengkap

```java title="aspect/DemoLoggingAspect.java"
package com.timposulabs.aopdemo.aspect;

import com.timposulabs.aopdemo.Akun;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.annotation.Pointcut;
import org.aspectj.lang.reflect.MethodSignature;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class DemoLoggingAspect {

    @Pointcut("execution(* com.timposulabs.aopdemo.dao.*.*(..))")
    private void paketDao() {
    }

    @Before("paketDao()")
    public void sebelumMethodDao(JoinPoint joinPoint) {
        System.out.println("\n=====>>> Menjalankan @Before");

        MethodSignature signature = (MethodSignature) joinPoint.getSignature();
        System.out.println("Method: " + signature);

        for (Object argumen : joinPoint.getArgs()) {
            System.out.println("Argumen: " + argumen);
            if (argumen instanceof Akun akun) {
                System.out.println("  nama akun: " + akun.getNama());
                System.out.println("  tingkat akun: " + akun.getTingkat());
            }
        }
    }
}
```

`argumen instanceof Akun akun` memeriksa tipe sekaligus membuat variabel `akun`, sehingga kita bisa memanggil `getNama()`.

## ▶️ Uji

```java title="Aplikasi.java"
akunDao.tambahAkun(new Akun("Madu", "Platinum"), true);
akunDao.tambahAkun();
```

```text title="Output"
=====>>> Menjalankan @Before
Method: void com.timposulabs.aopdemo.dao.AkunDao.tambahAkun(Akun,boolean)
Argumen: Akun{nama='Madu', tingkat='Platinum'}
  nama akun: Madu
  tingkat akun: Platinum
Argumen: true
class com.timposulabs.aopdemo.dao.AkunDao: MENGERJAKAN DATABASE: menambah akun Madu

=====>>> Menjalankan @Before
Method: void com.timposulabs.aopdemo.dao.AkunDao.tambahAkun()
class com.timposulabs.aopdemo.dao.AkunDao: MENGERJAKAN DATABASE: menambah akun
```

Signature menampilkan **return type**, **nama lengkap method**, dan **tipe parameter**. Untuk pemanggilan tanpa argumen, array-nya kosong, sehingga tidak ada baris `Argumen`.

## 💡 Kegunaan

| Kebutuhan | Contoh |
| --- | --- |
| Logging | Mencatat method dan argumennya |
| Audit | Mencatat siapa mengubah data apa |
| Validasi | Memeriksa argumen sebelum method berjalan |

:::warning Argumen bisa berisi data rahasia
Jika Anda mencatat semua argumen, password dan data pribadi ikut tercatat di log. Saring argumen yang sensitif sebelum mencatatnya.
:::

`JoinPoint` bisa dipakai pada semua jenis advice, kecuali `@Around` yang memakai `ProceedingJoinPoint`. Keduanya dibahas pada bab-bab berikut.
