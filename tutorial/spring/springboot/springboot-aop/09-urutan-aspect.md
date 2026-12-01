---
sidebar_position: 9
title: 'Urutan Aspect dengan @Order'
---

Jika beberapa advice cocok dengan method yang sama, mana yang berjalan lebih dulu?

Urutan antar-**aspect** tidak ditentukan, **kecuali** Anda mengaturnya. Pengaturan dilakukan **per class aspect**, bukan per method. Jadi advice yang perlu diurutkan harus dipisah ke aspect berbeda.

## 🗃️ Pointcut Bersama

Karena akan dipakai beberapa aspect, pindahkan pointcut ke satu class dan jadikan `public`:

```java title="aspect/Pointcuts.java"
package com.timposulabs.perpustakaan.aspect;

import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Pointcut;

@Aspect
public class Pointcuts {

    @Pointcut("execution(* com.timposulabs.perpustakaan.repository.*.*(..))")
    public void lapisanRepository() {}

    @Pointcut("execution(* com.timposulabs.perpustakaan.repository.*.get*(..))")
    public void getter() {}

    @Pointcut("execution(* com.timposulabs.perpustakaan.repository.*.set*(..))")
    public void setter() {}

    @Pointcut("lapisanRepository() && !(getter() || setter())")
    public void repositoryTanpaAksesor() {}
}
```

Class ini hanya berisi pointcut, sehingga tidak perlu `@Component`.

## ✂️ Pisahkan Aspect

**Hapus `LoggingAspect` versi sebelumnya**, lalu buat tiga aspect:

```java title="aspect/KeamananAspect.java"
package com.timposulabs.perpustakaan.aspect;

import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Aspect
@Component
@Order(1)
public class KeamananAspect {

    @Before("com.timposulabs.perpustakaan.aspect.Pointcuts.repositoryTanpaAksesor()")
    public void periksaAkses() {
        System.out.println(">> 1. Periksa akses");
    }
}
```

```java title="aspect/LoggingAspect.java"
package com.timposulabs.perpustakaan.aspect;

import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Aspect
@Component
@Order(2)
public class LoggingAspect {

    @Before("com.timposulabs.perpustakaan.aspect.Pointcuts.repositoryTanpaAksesor()")
    public void catatLog() {
        System.out.println(">> 2. Log");
    }
}
```

```java title="aspect/StatistikAspect.java"
package com.timposulabs.perpustakaan.aspect;

import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Aspect
@Component
@Order(3)
public class StatistikAspect {

    @Before("com.timposulabs.perpustakaan.aspect.Pointcuts.repositoryTanpaAksesor()")
    public void hitungPemakaian() {
        System.out.println(">> 3. Statistik");
    }
}
```

:::danger Gunakan nama lengkap
Untuk pointcut dari class lain, contoh di sini menulis **nama package dan class-nya**. Menulis `"repositoryTanpaAksesor()"` saja membuat pointcut tidak ditemukan. Pada percobaan, **aplikasi tetap berjalan tanpa error, tetapi advice tidak dijalankan**. Cara melacaknya ada di [troubleshooting](/spring/springboot/springboot-aop/troubleshooting).
:::

## ▶️ Hasil

Isi runner:

```java title="Isi runner"
bukuRepository.tambah();
```

```text title="Output"
>> 1. Periksa akses
>> 2. Log
>> 3. Statistik
  [BukuRepository] tambah()
```

## 🔢 Aturan `@Order`

* Angka **lebih kecil** berarti prioritas **lebih tinggi**.
* Angka negatif diperbolehkan, dan tidak harus berurutan.
* Dua aspect dengan angka yang sama tidak punya urutan pasti di antara keduanya.

## 🧅 Seperti Lapisan

Aspect berprioritas tinggi berada di lapisan **paling luar**. Ia berjalan **pertama** sebelum method, dan **terakhir** setelahnya. Pada percobaan dua aspect yang masing-masing punya `@Before` dan `@After`:

```text
Order(1) before
  Order(2) before
    method
  Order(2) after
Order(1) after
```
