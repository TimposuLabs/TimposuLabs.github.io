---
sidebar_position: 12
title: '@Around'
---

`@Around` berjalan **sebelum dan sesudah** method target. Ia mirip gabungan `@Before` dan `@After`, tetapi dengan kendali penuh: Andalah yang **memanggil** method target.

## 🧰 Kegunaan

* Logging, audit, dan keamanan.
* Pra-proses dan pasca-proses data.
* **Instrumentasi dan profiling**: berapa lama sebuah method berjalan.
* **Menangani exception** dan mengganti hasilnya.

## 🛠️ Langkah

1. Siapkan service `LayananRamalanLalulintas`.
2. Panggil dari aplikasi utama.
3. Tambahkan advice `@Around`.

## 1️⃣ Service

```java title="service/LayananRamalanLalulintas.java"
package com.timposulabs.aopdemo.service;

import java.util.concurrent.TimeUnit;
import org.springframework.stereotype.Component;

@Component
public class LayananRamalanLalulintas {

    public String ambilRamalan() {
        try {
            TimeUnit.SECONDS.sleep(1);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        return "Lalu lintas lancar hari ini!";
    }
}
```

`sleep` mensimulasikan proses yang lambat, supaya durasinya bisa diukur.

## 2️⃣ Aplikasi Utama

```java title="Aplikasi.java"
LayananRamalanLalulintas ramalan = context.getBean(LayananRamalanLalulintas.class);

System.out.println("\nProgram utama: memanggil ambilRamalan()");
String data = ramalan.ambilRamalan();
System.out.println("Ramalan: " + data);
```

## 3️⃣ Advice: Mengukur Waktu

```java title="aspect/DemoLoggingAspect.java"
package com.timposulabs.aopdemo.aspect;

import java.util.logging.Logger;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class DemoLoggingAspect {

    private final Logger logger = Logger.getLogger(getClass().getName());

    @Around("execution(* com.timposulabs.aopdemo.service.*.ambilRamalan(..))")
    public Object sekitarAmbilRamalan(ProceedingJoinPoint proceedingJoinPoint) throws Throwable {
        String method = proceedingJoinPoint.getSignature().toShortString();
        logger.info("=====>>> Menjalankan @Around pada method: " + method);

        long awal = System.currentTimeMillis();

        Object hasil = proceedingJoinPoint.proceed();

        long akhir = System.currentTimeMillis();
        logger.info("=====>>> Durasi: " + (akhir - awal) / 1000.0 + " detik");

        return hasil;
    }
}
```

| Bagian | Arti |
| --- | --- |
| `ProceedingJoinPoint` | Seperti `JoinPoint`, tetapi punya `proceed()` |
| `proceed()` | **Memanggil method target.** Tanpa ini, method target tidak berjalan |
| `Object` sebagai return type | Hasil method target dikembalikan lewat advice. Anda bisa menggantinya |
| `throws Throwable` | `proceed()` bisa melempar exception apa pun |

Kode **sebelum** `proceed()` berjalan seperti `@Before`, dan kode **sesudahnya** seperti `@After`.

```text title="Output"
Program utama: memanggil ambilRamalan()
INFO: =====>>> Menjalankan @Around pada method: LayananRamalanLalulintas.ambilRamalan()
INFO: =====>>> Durasi: 1.0 detik
Ramalan: Lalu lintas lancar hari ini!
```

Logger bawaan Java mencetak baris tanggal sebelum tiap pesan `INFO`. Baris itu saya hilangkan dari output di atas. Hasil method diteruskan ke program utama, yang tidak tahu ada pengukuran waktu.

## 💥 Menangani Exception

Tambahkan versi dengan tripwire pada service:

```java title="service/LayananRamalanLalulintas.java"
public String ambilRamalan(boolean tripwire) {
    if (tripwire) {
        throw new RuntimeException("Ada kecelakaan besar!");
    }
    return ambilRamalan();
}
```

Pada `@Around`, Anda memilih: **menangani** exception atau **melemparnya kembali**.

### Pilihan 1: Menangani dan Mengganti Hasil

```java title="aspect/DemoLoggingAspect.java"
@Around("execution(* com.timposulabs.aopdemo.service.*.ambilRamalan(..))")
public Object sekitarAmbilRamalan(ProceedingJoinPoint proceedingJoinPoint) throws Throwable {
    Object hasil;
    try {
        hasil = proceedingJoinPoint.proceed();
    } catch (Exception e) {
        logger.warning("=====>>> Exception ditangani aspect: " + e.getMessage());
        hasil = "Hati-hati! Ada kecelakaan, tetapi helikopter pribadi Anda sudah dalam perjalanan.";
    }
    return hasil;
}
```

```java title="Aplikasi.java"
String data = ramalan.ambilRamalan(true);
System.out.println("Ramalan: " + data);
```

```text title="Output"
Program utama: memanggil ambilRamalan(true)
WARNING: =====>>> Exception ditangani aspect: Ada kecelakaan besar!
Ramalan: Hati-hati! Ada kecelakaan, tetapi helikopter pribadi Anda sudah dalam perjalanan.
```

Program utama **tidak tahu** ada exception. Ia menerima teks pengganti seolah semuanya berjalan normal.

### Pilihan 2: Mencatat lalu Melempar Ulang

```java title="aspect/DemoLoggingAspect.java"
@Around("execution(* com.timposulabs.aopdemo.service.*.ambilRamalan(..))")
public Object sekitarAmbilRamalan(ProceedingJoinPoint proceedingJoinPoint) throws Throwable {
    try {
        return proceedingJoinPoint.proceed();
    } catch (Exception e) {
        logger.warning("=====>>> Exception dicatat lalu dilempar ulang: " + e.getMessage());
        throw e;
    }
}
```

```text title="Output"
Program utama: memanggil ambilRamalan(true)
WARNING: =====>>> Exception dicatat lalu dilempar ulang: Ada kecelakaan besar!
Program utama menangkap: java.lang.RuntimeException: Ada kecelakaan besar!
```

Ada jejak audit bahwa sesuatu gagal, sementara **pemanggil yang memutuskan** cara menanganinya.

| Pilihan | Kapan |
| --- | --- |
| Menangani | Ada nilai pengganti yang masuk akal, dan pemanggil tidak perlu tahu |
| Melempar ulang | Pemanggil harus tahu, tetapi Anda ingin mencatatnya |

:::warning Jangan asal menelan exception
Menangani exception di aspect menyembunyikan kegagalan dari pemanggil, dan dari siapa pun yang membaca kode pemanggil. Menelan exception tanpa mencatatnya lebih buruk lagi. Jika ragu, catat lalu lempar ulang.
:::
