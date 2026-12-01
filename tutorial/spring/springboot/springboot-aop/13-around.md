---
sidebar_position: 13
title: '@Around'
---

`@Around` **membungkus** method. Advice ini menentukan kapan, bahkan **apakah**, method target dijalankan. Contoh paling umum: mengukur waktu eksekusi.

Hapus `GagalAspect`.

## 🐢 Service yang Lambat

```java title="service/RekomendasiService.java"
package com.timposulabs.perpustakaan.service;

import org.springframework.stereotype.Service;

@Service
public class RekomendasiService {

    public String rekomendasi() {
        return buatRekomendasi(false);
    }

    public String rekomendasiTidakStabil() {
        return buatRekomendasi(true);
    }

    private String buatRekomendasi(boolean gagal) {
        try {
            Thread.sleep(1000);   // simulasi proses lambat
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        if (gagal) {
            throw new IllegalStateException("Mesin rekomendasi sedang gangguan");
        }
        return "Bumi Manusia";
    }
}
```

## ⏱️ Aspect Pengukur Waktu

```java title="aspect/WaktuAspect.java"
package com.timposulabs.perpustakaan.aspect;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class WaktuAspect {

    @Around("execution(* com.timposulabs.perpustakaan.service.*.*(..))")
    public Object ukurWaktu(ProceedingJoinPoint joinPoint) throws Throwable {
        long mulai = System.nanoTime();
        try {
            return joinPoint.proceed();
        } finally {
            long milidetik = (System.nanoTime() - mulai) / 1_000_000;
            System.out.println(">> " + joinPoint.getSignature().toShortString()
                    + " selesai dalam " + milidetik + " ms");
        }
    }
}
```

* **`ProceedingJoinPoint`** adalah pegangan ke method target.
* **`proceed()`** menjalankan method tersebut dan mengembalikan hasilnya.
* **`finally`** membuat waktu tetap tercatat saat method gagal.
* **`System.nanoTime()`** cocok untuk mengukur selang waktu.

Karena `RekomendasiService` belum diinjeksi, tambahkan parameter `RekomendasiService rekomendasiService` pada method `demo`.

Isi runner:

```java title="Isi runner"
System.out.println("Rekomendasi: " + rekomendasiService.rekomendasi());
```

```text title="Output (angka waktu bisa sedikit berbeda)"
>> RekomendasiService.rekomendasi() selesai dalam 1000 ms
Rekomendasi: Bumi Manusia
```

## ⚠️ Tiga Aturan Penting

Karena memegang kendali penuh, kesalahan di `@Around` berdampak langsung ke perilaku aplikasi:

| Kesalahan | Hasil percobaan |
| --- | --- |
| Lupa memanggil `proceed()` | Method target **tidak dijalankan**, tanpa error |
| `proceed()` dipanggil, tetapi advice mengembalikan `null` | Pemanggil menerima `null` |
| Advice bertipe `void` untuk method yang mengembalikan nilai | Pemanggil menerima `null` |
| Mengembalikan `null` untuk method bertipe primitif seperti `int` | `AopInvocationException` |

Pola yang aman: advice bertipe **`Object`** dan **mengembalikan hasil `proceed()`**.

## 🎛️ Mengganti Argumen

`proceed(Object[] argumen)` menjalankan method dengan argumen pengganti:

```java
return joinPoint.proceed(new Object[] {false});
```

Jumlah dan tipe argumen harus sesuai dengan method target. Seperti mengubah hasil, gunakan dengan hati-hati.

## 🧅 Urutan dalam Satu Aspect

Jika **satu aspect** punya kelima jenis advice untuk method yang sama, urutan hasil percobaan (method berhasil):

```text
Around (sebelum proceed)
  Before
    method
  AfterReturning
  After
Around (setelah proceed)
```

:::tip
Pilih advice yang **paling sederhana** yang sudah cukup. Jika hanya perlu berjalan sebelum method, `@Before` tidak punya risiko lupa `proceed()`.
:::
