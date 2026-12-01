---
sidebar_position: 14
title: '@Around dan Exception'
---

Exception dari `proceed()` bisa **ditangani** atau **diteruskan**. Inilah yang tidak bisa dilakukan `@AfterThrowing`.

Hapus `WaktuAspect`.

## 🛟 Menangani: Beri Nilai Cadangan

Jika rekomendasi gagal, pengguna tetap bisa diberi pilihan cadangan.

```java title="aspect/CadanganAspect.java"
package com.timposulabs.perpustakaan.aspect;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class CadanganAspect {

    @Around("execution(String com.timposulabs.perpustakaan.service.RekomendasiService.*(..))")
    public Object beriCadangan(ProceedingJoinPoint joinPoint) throws Throwable {
        try {
            return joinPoint.proceed();
        } catch (IllegalStateException e) {
            System.out.println(">> Ditangani: " + e.getMessage());
            return "Laskar Pelangi (cadangan)";
        }
    }
}
```

Isi runner:

```java title="Isi runner"
System.out.println("Rekomendasi: " + rekomendasiService.rekomendasiTidakStabil());
```

```text title="Output"
>> Ditangani: Mesin rekomendasi sedang gangguan
Rekomendasi: Laskar Pelangi (cadangan)
```

Pemanggil **tidak tahu** bahwa ada error.

## 🔁 Meneruskan: Catat lalu Lempar Ulang

Ganti blok `catch`:

```java
} catch (IllegalStateException e) {
    System.out.println(">> Dicatat: " + e.getMessage());
    throw e;
}
```

Isi runner:

```java title="Isi runner"
try {
    rekomendasiService.rekomendasiTidakStabil();
} catch (IllegalStateException e) {
    System.out.println("Runner menangkap: " + e.getMessage());
}
```

```text title="Output"
>> Dicatat: Mesin rekomendasi sedang gangguan
Runner menangkap: Mesin rekomendasi sedang gangguan
```

## ⚖️ Pilih yang Mana?

| Pilihan | Cocok jika |
| --- | --- |
| Tangani | Ada nilai cadangan yang **benar-benar aman**, dan kegagalan memang boleh tidak diketahui pemanggil |
| Teruskan | Pemanggil perlu tahu operasinya gagal |

:::danger Jangan menelan semua error
Menangkap `Throwable` lalu mengembalikan nilai biasa bisa **menyembunyikan bug**. Contoh paling berbahaya: operasi simpan gagal, tetapi pemanggil mengira berhasil. Tangkap tipe exception yang **spesifik**, selalu catat penyebabnya, dan jika ragu, **lempar ulang**.
:::

:::tip
Untuk mengubah exception menjadi response HTTP pada REST API, gunakan [global exception handler](/spring/springboot/springboot-rest-crud/global-exception-handling). Itu alat yang dibuat khusus untuk kebutuhan tersebut.
:::
