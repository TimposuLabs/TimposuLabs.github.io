---
sidebar_position: 4
title: 'Pointcut: Nama Method dan Return Type'
---

**Pointcut** adalah ekspresi predikat yang memberi tahu Spring: *"jika kondisi ini terpenuhi, terapkan advice."* Spring AOP memakai bahasa pointcut dari AspectJ. Kita mulai dengan pointcut `execution`, yang cocok dengan **eksekusi method**.

## 🧩 Pola Dasar

```
execution(modifiers? return-type declaring-type? method-name(parameters) throws?)
```

| Bagian | Wajib | Contoh |
| --- | --- | --- |
| Modifiers | Tidak | `public` |
| Return type | **Ya** | `void`, `boolean`, `*` |
| Declaring type | Tidak | `com.timposulabs.aopdemo.dao.AkunDao` |
| Nama method | **Ya** | `tambahAkun`, `tambah*` |
| Parameter | **Ya** | `()`, `(..)` |
| Throws | Tidak | |

Tanda tanya berarti bagian itu opsional. Pointcut pada bab sebelumnya, `execution(public void tambahAkun())`, tidak menyebut class sehingga **cocok untuk method bernama itu di class mana pun**.

## ✳️ Wildcard

| Wildcard | Arti |
| --- | --- |
| `*` | Mencocokkan apa pun pada posisi itu, misalnya semua return type, atau `tambah*` untuk nama berawalan `tambah` |

## 🔍 Contoh

Untuk membandingkan, kita siapkan dua class dan beberapa method.

```java title="dao/AkunDao.java"
@Component
public class AkunDao {

    public void tambahAkun() {
        System.out.println(getClass() + ": MENGERJAKAN DATABASE: menambah akun");
    }
}
```

```java title="dao/KeanggotaanDao.java"
package com.timposulabs.aopdemo.dao;

import org.springframework.stereotype.Component;

@Component
public class KeanggotaanDao {

    public boolean tambahAnggota() {
        System.out.println(getClass() + ": MENGERJAKAN DATABASE: menambah anggota");
        return true;
    }

    public void tidur() {
        System.out.println(getClass() + ": saya akan tidur di sini");
    }
}
```

Aspect dengan empat advice, masing-masing memakai pola berbeda dan mencetak labelnya:

```java title="aspect/DemoLoggingAspect.java"
@Aspect
@Component
public class DemoLoggingAspect {

    @Before("execution(public void tambahAkun())")
    public void p1() {
        System.out.println("=====>>> [p1] public void tambahAkun()");
    }

    @Before("execution(void tambah*())")
    public void p2() {
        System.out.println("=====>>> [p2] void tambah*()");
    }

    @Before("execution(* tambah*())")
    public void p3() {
        System.out.println("=====>>> [p3] * tambah*()");
    }

    @Before("execution(boolean tambah*())")
    public void p4() {
        System.out.println("=====>>> [p4] boolean tambah*()");
    }
}
```

Aplikasi utama memanggil lima method:

```java title="Aplikasi.java"
AkunDao akunDao = context.getBean("akunDao", AkunDao.class);
KeanggotaanDao anggotaDao = context.getBean("keanggotaanDao", KeanggotaanDao.class);

akunDao.tambahAkun();
anggotaDao.tambahAnggota();
anggotaDao.tidur();
```

## 📊 Hasil Percobaan

| Method yang dipanggil | Advice yang berjalan |
| --- | --- |
| `AkunDao.tambahAkun()` | p1, p2, p3 |
| `KeanggotaanDao.tambahAnggota()` | p3, p4 |
| `KeanggotaanDao.tidur()` | Tidak ada |

Cara membacanya:

* **p1** menyebut nama persis, sehingga hanya cocok dengan `tambahAkun()`.
* **p2** memakai `tambah*`: semua method berawalan `tambah` yang mengembalikan `void` dan tanpa parameter. `tambahAnggota()` mengembalikan `boolean`, jadi tidak cocok.
* **p3** memakai `*` pada return type: berawalan `tambah`, return type apa pun. Cocok dengan keduanya.
* **p4** hanya cocok dengan method yang mengembalikan `boolean`.
* `tidur()` tidak berawalan `tambah`, sehingga tidak cocok dengan satu pun.

Ketiga pola menyebut `()` pada bagian parameter, sehingga hanya method **tanpa parameter** yang dicocokkan. Parameter dibahas pada [bab berikutnya](/spring/springframework/aop/pointcut-parameter).

## 🎯 Menyebut Class

Agar tidak berlaku untuk semua class, sebutkan class-nya:

```java
@Before("execution(* com.timposulabs.aopdemo.dao.AkunDao.tambahAkun())")
```

Pola `com.timposulabs.aopdemo.dao.*.*(..)` pada bab berikutnya mencocokkan semua method di semua class pada satu paket.
