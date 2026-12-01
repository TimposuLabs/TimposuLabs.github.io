---
sidebar_position: 12
title: '@AfterThrowing dan @After'
---

Hapus `HasilAspect`. Bab ini membahas apa yang terjadi saat method gagal.

## 💥 @AfterThrowing

Berjalan saat method melempar exception. Cocok untuk mencatat error atau mengirim peringatan.

```java title="aspect/GagalAspect.java"
package com.timposulabs.perpustakaan.aspect;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.After;
import org.aspectj.lang.annotation.AfterThrowing;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class GagalAspect {

    private static final String CARI =
            "execution(* com.timposulabs.perpustakaan.repository.BukuRepository.cariSemua(..))";

    @AfterThrowing(pointcut = CARI, throwing = "kesalahan")
    public void saatGagal(JoinPoint joinPoint, Throwable kesalahan) {
        System.out.println(">> AfterThrowing: " + kesalahan.getMessage());
    }

    @After(CARI)
    public void selaluDijalankan(JoinPoint joinPoint) {
        System.out.println(">> After: " + joinPoint.getSignature().toShortString() + " selesai");
    }
}
```

Nilai `throwing = "kesalahan"` harus sama dengan nama parameternya.

## ▶️ Kasus Gagal

Isi runner:

```java title="Isi runner"
try {
    bukuRepository.cariSemua(true);
} catch (IllegalStateException e) {
    System.out.println("Runner menangkap: " + e.getMessage());
}
```

```text title="Output"
>> AfterThrowing: Koneksi katalog terputus
>> After: BukuRepository.cariSemua(..) selesai
Runner menangkap: Koneksi katalog terputus
```

Perhatikan baris terakhir: `@AfterThrowing` hanya **mengamati**. Exception **tetap sampai ke pemanggil**. Untuk menahannya, gunakan [`@Around`](/spring/springboot/springboot-aop/around-menangani-exception).

## ✅ Kasus Berhasil

```java title="Isi runner"
bukuRepository.cariSemua(false);
System.out.println("Runner selesai");
```

```text title="Output"
>> After: BukuRepository.cariSemua(..) selesai
Runner selesai
```

`@AfterThrowing` tidak berjalan, sedangkan `@After` tetap berjalan.

## 🎚️ Menyaring Jenis Exception

Tipe parameter `throwing` juga menyaring. Jika parameternya `IllegalArgumentException`, advice **tidak berjalan** untuk `IllegalStateException`.

## 🧹 Tentang @After

* Berjalan pada **sukses maupun gagal**, seperti blok `finally`.
* Tidak menerima nilai kembalian maupun exception. Jika membutuhkannya, pakai `@AfterReturning` atau `@AfterThrowing`.
* Kodenya tidak boleh menganggap method pasti berhasil.

:::tip
Saat mengirim peringatan dari `@AfterThrowing`, misalnya email, pilih hanya error yang penting. Satu gangguan database bisa memicu ratusan pesan.
:::
