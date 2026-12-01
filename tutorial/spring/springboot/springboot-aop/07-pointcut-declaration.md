---
sidebar_position: 7
title: 'Pointcut Declaration'
---

Bagaimana jika dua advice memakai pointcut yang sama? Menyalin teksnya berarti setiap perubahan harus dilakukan di banyak tempat.

## 🏷️ Beri Nama pada Pointcut

`@Pointcut` memberi nama pada sebuah ekspresi. Nama method menjadi nama pointcut, dan isi method dibiarkan kosong.

```java title="aspect/LoggingAspect.java"
package com.timposulabs.perpustakaan.aspect;

import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.annotation.Pointcut;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class LoggingAspect {

    @Pointcut("execution(* com.timposulabs.perpustakaan.repository.*.*(..))")
    private void lapisanRepository() {}

    @Before("lapisanRepository()")
    public void catatLog() {
        System.out.println(">> Log");
    }

    @Before("lapisanRepository()")
    public void catatStatistik() {
        System.out.println(">> Statistik");
    }
}
```

Isi runner:

```java title="Isi runner"
bukuRepository.tambah();
```

Kedua advice berjalan sebelum method target:

```text title="Output"
>> Log
>> Statistik
  [BukuRepository] tambah()
```

:::warning
Jangan mengandalkan urutan dua advice **sejenis** dalam satu aspect, seperti dua `@Before` di atas. Output di komputer Anda bisa saja berbeda urutannya. [Bab urutan aspect](/spring/springboot/springboot-aop/urutan-aspect) menjelaskan cara mengaturnya.
:::

## ✅ Manfaat

* Cukup mengubah satu tempat.
* Nama pointcut menjelaskan maksudnya.
* Bisa [digabungkan](/spring/springboot/springboot-aop/kombinasi-pointcut) dengan pointcut lain.
* Bisa dipakai oleh aspect lain jika dibuat `public`, dibahas di [bab urutan aspect](/spring/springboot/springboot-aop/urutan-aspect).
