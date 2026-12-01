---
sidebar_position: 15
title: 'Keterbatasan Proxy'
---

Advice dijalankan oleh **proxy**. Panggilan yang tidak melewati proxy tidak mendapat advice.

Hapus `CadanganAspect`.

## 🔁 Self-Invocation

Tambahkan class berikut:

```java title="service/PeminjamanService.java"
package com.timposulabs.perpustakaan.service;

import org.springframework.stereotype.Service;

@Service
public class PeminjamanService {

    private String cabang = "Pusat";

    public void pinjamDuaBuku() {
        System.out.println("  pinjamDuaBuku()");
        pinjam();
        pinjam();
    }

    public void pinjam() {
        System.out.println("  pinjam()");
    }

    public final String namaCabang() {
        return "Cabang " + cabang;
    }
}
```

```java title="aspect/PemantauAspect.java"
package com.timposulabs.perpustakaan.aspect;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class PemantauAspect {

    @Before("execution(* com.timposulabs.perpustakaan.service.PeminjamanService.*(..))")
    public void pantau(JoinPoint joinPoint) {
        System.out.println(">> " + joinPoint.getSignature().getName());
    }
}
```

Tambahkan parameter `PeminjamanService peminjamanService` pada method `demo`. Isi runner:

```java title="Isi runner"
peminjamanService.pinjamDuaBuku();
```

```text title="Output"
>> pinjamDuaBuku
  pinjamDuaBuku()
  pinjam()
  pinjam()
```

`pinjam` cocok dengan pointcut, tetapi **tidak diberi advice**. Panggilan `pinjam()` di dalam class sama dengan `this.pinjam()`: langsung ke object asli, tanpa melewati proxy.

```
runner ──▶ [Proxy] ──▶ pinjamDuaBuku() ──▶ this.pinjam()
              ▲ advice                          ▲ tidak lewat proxy
```

:::danger Berlaku juga untuk @Transactional
`@Transactional` pada mode bawaan memakai proxy. Memanggil method `@Transactional` dari method lain **di class yang sama** tidak menjalankan pengaturan transaksinya.
:::

**Solusi yang paling jelas:** pindahkan method tersebut ke **bean lain**, lalu injeksikan. Panggilannya akan melewati proxy.

## 🔒 Method private dan final

* Method **`private`** tidak diberi advice oleh Spring AOP.
* Method **`final`** tidak bisa dicegat oleh proxy berbasis subclass.

Method `final` bukan hanya kehilangan advice. Isi runner:

```java title="Isi runner"
System.out.println(peminjamanService.namaCabang());
```

```text title="Output"
Cabang null
```

Padahal field `cabang` bernilai `"Pusat"`, dan tanpa aspect hasilnya `Cabang Pusat`.

Proxy adalah object **subclass** yang field-nya tidak diisi. Method biasa diteruskan ke object asli. Method `final` tidak bisa diteruskan, sehingga berjalan **pada object proxy** dan membaca field yang kosong.

:::warning
Jangan memberi `final` pada method bean yang bisa dibuatkan proxy. Masalah ini mudah muncul **setelah** sebuah aspect atau `@Transactional` ditambahkan, pada class yang sebelumnya baik-baik saja.
:::

## 📋 Ringkasan

| Situasi | Diberi advice? |
| --- | --- |
| Method `public` pada bean, dipanggil dari bean lain | ✅ |
| Dipanggil dari method lain di object yang sama | ❌ |
| Method `private` atau `final` | ❌ |
| Object dibuat dengan `new` | ❌ |

Jika kebutuhan Anda melewati batas ini, pertimbangkan weaving AspectJ.
