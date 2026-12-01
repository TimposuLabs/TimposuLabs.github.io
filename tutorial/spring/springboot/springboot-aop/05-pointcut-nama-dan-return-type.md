---
sidebar_position: 5
title: 'Pointcut: Nama Method dan Tipe Kembalian'
---

## 📐 Bentuk Pointcut `execution`

```
execution(modifier? tipe-kembalian class?.nama-method(parameter) throws?)
```

Bagian bertanda `?` boleh tidak ditulis. Yang **wajib**: tipe kembalian, nama method, dan tanda kurung parameter.

Tanda `*` berarti "apa saja".

## ➕ Tambah Method

Tambahkan method berikut ke `BukuRepository`:

```java title="repository/BukuRepository.java"
package com.timposulabs.perpustakaan.repository;

import org.springframework.stereotype.Repository;

@Repository
public class BukuRepository {

    public void tambah() {
        System.out.println("  [BukuRepository] tambah()");
    }

    public boolean tambahStok() {
        System.out.println("  [BukuRepository] tambahStok()");
        return true;
    }
}
```

## 🎯 Satu Class Tertentu

Tulis nama class **lengkap dengan package-nya** (*fully qualified name*):

```java
@Before("execution(public void com.timposulabs.perpustakaan.repository.BukuRepository.tambah())")
```

Sekarang `AnggotaRepository.tambah()` tidak lagi cocok.

## ⭐ Awalan Nama dan Tipe Kembalian

Ganti pointcut di `LoggingAspect`:

```java title="aspect/LoggingAspect.java"
package com.timposulabs.perpustakaan.aspect;

import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class LoggingAspect {

    @Before("execution(* tambah*())")
    public void sebelumTambah() {
        System.out.println(">> Log: akan menambah data");
    }
}
```

Isi runner:

```java title="Isi runner"
bukuRepository.tambah();
bukuRepository.tambahStok();
anggotaRepository.tambah();
```

```text title="Output"
>> Log: akan menambah data
  [BukuRepository] tambah()
>> Log: akan menambah data
  [BukuRepository] tambahStok()
>> Log: akan menambah data
  [AnggotaRepository] tambah()
```

Modifier tidak ditulis, tipe kembaliannya `*`, dan nama method memakai awalan `tambah`.

## 🧪 Perbandingan

| Pointcut | `Buku.tambah` | `Buku.tambahStok` | `Anggota.tambah` |
| --- | :---: | :---: | :---: |
| `execution(public void tambah())` | ✅ | ❌ nama | ✅ |
| `execution(public void ...BukuRepository.tambah())` | ✅ | ❌ | ❌ class |
| `execution(void tambah*())` | ✅ | ❌ mengembalikan `boolean` | ✅ |
| `execution(* tambah*())` | ✅ | ✅ | ✅ |

`...` pada tabel hanya menyingkat nama package, **bukan sintaks pointcut**.

:::info
Advice berjalan saat method **dipanggil**. Method yang cocok tetapi tidak pernah dipanggil tidak memicu apa pun.
:::
