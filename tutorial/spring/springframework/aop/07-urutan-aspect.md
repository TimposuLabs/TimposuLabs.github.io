---
sidebar_position: 7
title: 'Mengatur Urutan Aspect'
---

## 😕 Masalah

Jika beberapa advice cocok dengan method yang sama, **urutan** jalannya tidak ditentukan oleh spesifikasi. Spring hanya memilih satu, lalu yang lain. Pada bab sebelumnya Anda sudah melihatnya: advice yang ditulis belakangan justru berjalan lebih dulu.

Jika urutan penting, misalnya log ke cloud harus mendahului analitik, Anda perlu mengaturnya.

## 🛠️ Cara Mengaturnya

1. **Pisahkan** advice ke **aspect yang berbeda**, satu class per aspect.
2. Beri setiap aspect anotasi **`@Order`**. Angka **lebih kecil berjalan lebih dulu**.

Memisahkan aspect memberi kendali yang halus, karena `@Order` berlaku pada **class**, bukan pada method.

## 1️⃣ Pointcut Bersama

Pointcut tidak boleh lagi `private` di dalam satu aspect, karena dipakai oleh tiga aspect. Pindahkan ke class sendiri, dengan method `public`:

```java title="aspect/DeklarasiPointcut.java"
package com.timposulabs.aopdemo.aspect;

import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Pointcut;

@Aspect
public class DeklarasiPointcut {

    @Pointcut("execution(* com.timposulabs.aopdemo.dao.*.*(..))")
    public void paketDao() {
    }

    @Pointcut("execution(* com.timposulabs.aopdemo.dao.*.get*(..))")
    public void getter() {
    }

    @Pointcut("execution(* com.timposulabs.aopdemo.dao.*.set*(..))")
    public void setter() {
    }

    @Pointcut("paketDao() && !(getter() || setter())")
    public void paketDaoTanpaGetterSetter() {
    }
}
```

Class ini hanya menyimpan deklarasi, jadi tidak perlu `@Component`.

## 2️⃣ Tiga Aspect

Setiap aspect memakai pointcut dengan **nama lengkap**: nama class, titik, nama method.

```java title="aspect/LogCloudAspect.java"
@Aspect
@Component
@Order(1)
public class LogCloudAspect {

    @Before("com.timposulabs.aopdemo.aspect.DeklarasiPointcut.paketDaoTanpaGetterSetter()")
    public void catatKeCloud() {
        System.out.println("=====>>> [Order 1] Log ke cloud");
    }
}
```

```java title="aspect/DemoLoggingAspect.java"
@Aspect
@Component
@Order(2)
public class DemoLoggingAspect {

    @Before("com.timposulabs.aopdemo.aspect.DeklarasiPointcut.paketDaoTanpaGetterSetter()")
    public void sebelumMethodDao() {
        System.out.println("=====>>> [Order 2] Logging demo");
    }
}
```

```java title="aspect/AnalitikApiAspect.java"
@Aspect
@Component
@Order(3)
public class AnalitikApiAspect {

    @Before("com.timposulabs.aopdemo.aspect.DeklarasiPointcut.paketDaoTanpaGetterSetter()")
    public void catatAnalitikApi() {
        System.out.println("=====>>> [Order 3] Analitik API");
    }
}
```

Import untuk `@Order` adalah `org.springframework.core.annotation.Order`.

## ▶️ Uji

```java title="Aplikasi.java"
akunDao.tambahAkun();
System.out.println("\nPanggil lagi:");
akunDao.tambahAkun();
```

```text title="Output"
=====>>> [Order 1] Log ke cloud
=====>>> [Order 2] Logging demo
=====>>> [Order 3] Analitik API
class com.timposulabs.aopdemo.dao.AkunDao: MENGERJAKAN DATABASE: menambah akun

Panggil lagi:
=====>>> [Order 1] Log ke cloud
=====>>> [Order 2] Logging demo
=====>>> [Order 3] Analitik API
class com.timposulabs.aopdemo.dao.AkunDao: MENGERJAKAN DATABASE: menambah akun
```

Urutannya kini pasti: 1, 2, 3.

:::tip Nilai @Order
Yang menentukan adalah **urutan angkanya**, bukan selisihnya. Anda boleh memakai 10, 20, 30 untuk memberi ruang jika kelak perlu menyisipkan aspect di antaranya.
:::

:::note Urutan hanya antar-aspect
`@Order` mengatur urutan **antar aspect**. Dua advice di **dalam satu aspect** tetap tidak memiliki urutan yang terjamin. Itu sebabnya advice dipisah ke aspect berbeda.
:::
