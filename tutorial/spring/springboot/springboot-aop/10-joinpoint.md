---
sidebar_position: 10
title: 'Informasi Method dengan JoinPoint'
---

Log "akan menambah data" kurang berguna. Method mana yang dipanggil, dan dengan data apa? Jawabannya ada di **`JoinPoint`**: tambahkan sebagai parameter advice, dan Spring mengisinya.

:::info Mulai dari sini
Agar output setiap bab mudah dibaca, **hapus semua aspect dari bab sebelumnya**, termasuk `Pointcuts`. Setiap bab membuat aspect-nya sendiri.
:::

## 🔍 Membaca Signature dan Argumen

```java title="aspect/DetailAspect.java"
package com.timposulabs.perpustakaan.aspect;

import com.timposulabs.perpustakaan.model.Buku;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.reflect.MethodSignature;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class DetailAspect {

    @Before("execution(* com.timposulabs.perpustakaan.repository.*.*(..))")
    public void tampilkanDetail(JoinPoint joinPoint) {
        MethodSignature signature = (MethodSignature) joinPoint.getSignature();

        System.out.println(">> Signature : " + signature);
        System.out.println(">> Singkat   : " + signature.toShortString());

        for (Object argumen : joinPoint.getArgs()) {
            if (argumen instanceof Buku buku) {
                System.out.println(">> Buku      : " + buku.getJudul());
            } else {
                System.out.println(">> Argumen   : " + argumen);
            }
        }
    }
}
```

Isi runner:

```java title="Isi runner"
bukuRepository.tambah(new Buku("Cantik Itu Luka", "Eka Kurniawan"), true);
```

```text title="Output"
>> Signature : void com.timposulabs.perpustakaan.repository.BukuRepository.tambah(Buku,boolean)
>> Singkat   : BukuRepository.tambah(..)
>> Buku      : Cantik Itu Luka
>> Argumen   : true
  [BukuRepository] tambah(buku, referensi)
```

| Method | Isi |
| --- | --- |
| `getSignature()` | Informasi method |
| `getArgs()` | Nilai argumen, berupa `Object[]` |
| `getTarget()` | Object asli di balik proxy |

:::danger Hati-hati mencatat argumen
Argumen bisa berisi **password, token, atau data pribadi**. Logging otomatis untuk semua method bisa membocorkannya ke file log. Catat hanya yang aman.
:::

:::note
Argumen yang berupa object bisa diubah isinya oleh advice, dan perubahan itu dilihat oleh method target. Hindari mengubah data di advice logging.
:::
