---
sidebar_position: 16
title: 'Logging pada REST API'
---

Sekarang AOP dipakai pada aplikasi nyata: mencatat alur request dari **controller → service → repository** pada project [REST CRUD API](/spring/springboot/springboot-rest-crud), **tanpa mengubah satu pun class** di ketiga lapisan itu.

## 📦 Dependency

Tambahkan ke `pom.xml` project REST CRUD:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-aspectj</artifactId>
</dependency>
```

## 📝 Logging Aspect

Berbeda dengan bab sebelumnya, gunakan **logger**, bukan `System.out.println`, supaya log bisa diatur level-nya.

```java title="aspect/LoggingAspect.java"
package com.timposulabs.restcrud.aspect;

import java.util.Arrays;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.AfterThrowing;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.annotation.Pointcut;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class LoggingAspect {

    private static final Logger log = LoggerFactory.getLogger(LoggingAspect.class);

    @Pointcut("execution(* com.timposulabs.restcrud.rest.*Controller.*(..))")
    public void lapisanController() {}

    @Pointcut("execution(* com.timposulabs.restcrud.service.*.*(..))")
    public void lapisanService() {}

    @Pointcut("execution(* com.timposulabs.restcrud.dao.*.*(..))")
    public void lapisanRepository() {}

    @Pointcut("lapisanController() || lapisanService() || lapisanRepository()")
    public void alurAplikasi() {}

    @Before("alurAplikasi()")
    public void sebelum(JoinPoint joinPoint) {
        log.debug("--> {} argumen={}", joinPoint.getSignature().toShortString(),
                Arrays.toString(joinPoint.getArgs()));
    }

    @AfterReturning(pointcut = "alurAplikasi()", returning = "hasil")
    public void sesudah(JoinPoint joinPoint, Object hasil) {
        log.debug("<-- {} hasil={}", joinPoint.getSignature().toShortString(), hasil);
    }

    @AfterThrowing(pointcut = "alurAplikasi()", throwing = "kesalahan")
    public void saatGagal(JoinPoint joinPoint, Throwable kesalahan) {
        log.warn("xx> {} melempar {}", joinPoint.getSignature().toShortString(),
                kesalahan.getClass().getSimpleName());
    }
}
```

Package `rest` juga berisi class lain, misalnya exception handler. Karena itu pointcut controller dibatasi ke class berakhiran `Controller`.

Aktifkan level `debug` **hanya untuk package aspect**, di `application.properties`:

```properties
logging.level.com.timposulabs.restcrud.aspect=debug
```

## ▶️ Menambah Produk

Kirim `POST /api/produk` seperti pada [bab GET dan POST](/spring/springboot/springboot-rest-crud/get-dan-post). Contoh log (waktu dan nama thread dihilangkan):

```text
--> ProdukRestController.tambah(..) argumen=[ProdukRequest[nama=Pulpen, kategori=ATK, harga=5000, stok=10]]
--> ProdukServiceImpl.save(..) argumen=[Produk [id=null, nama=Pulpen, kategori=ATK, harga=5000, stok=10]]
--> CrudRepository.save(..) argumen=[Produk [id=null, nama=Pulpen, kategori=ATK, harga=5000, stok=10]]
<-- CrudRepository.save(..) hasil=Produk [id=1, nama=Pulpen, kategori=ATK, harga=5000, stok=10]
<-- ProdukServiceImpl.save(..) hasil=Produk [id=1, nama=Pulpen, kategori=ATK, harga=5000, stok=10]
<-- ProdukRestController.tambah(..) hasil=<201 CREATED Created,Produk [id=1, nama=Pulpen, kategori=ATK, harga=5000, stok=10],[Location:"/api/produk/1"]>
```

Alur masuk dan keluar terlihat berlapis. `ProdukRepository` hanya berupa interface, tetapi method bawaan Spring Data ikut tercatat. Nama yang tampil adalah interface **tempat method itu dideklarasikan**, misalnya `CrudRepository`.

:::note
Isi baris log bergantung pada `toString()` class Anda. Tanpa `toString()`, yang tampil hanya nama class dan kode hash.
:::

## ❓ Data Tidak Ditemukan

`GET /api/produk/999`:

```text
--> ProdukRestController.satu(..) argumen=[999]
--> ProdukServiceImpl.findById(..) argumen=[999]
--> CrudRepository.findById(..) argumen=[999]
<-- CrudRepository.findById(..) hasil=Optional.empty
<-- ProdukServiceImpl.findById(..) hasil=null
xx> ProdukRestController.satu(..) melempar DataTidakDitemukanException
```

Method `cari()` pada controller bersifat `private`, sehingga **tidak muncul**. Response tetap `404` dari global exception handler, karena `@AfterThrowing` tidak menahan exception.

## 🚫 Yang Tidak Tercatat

Pada percobaan `POST` dengan data tidak valid, response-nya `400`, tetapi **tidak ada satu pun baris log** dari aspect. Request ditolak oleh validasi **sebelum method controller dipanggil**.

Artinya, aspect ini **bukan catatan semua request HTTP**. Untuk kebutuhan itu, gunakan alat di lapisan web, misalnya *filter*.

## 🔐 Sebelum Dipakai Sungguhan

* **Jangan mencatat data rahasia.** Aspect ini mencetak semua argumen dan hasil. Pada aplikasi dengan [login](/spring/springboot/springboot-rest-security), password atau token bisa ikut tercatat. Keluarkan bagian tersebut dari pointcut, atau jangan cetak argumennya.
* Level `debug` sebaiknya **dimatikan di produksi**. Hasil berupa daftar panjang membuat log sangat besar.
* Argumen tetap diubah menjadi teks oleh `Arrays.toString` meskipun `debug` mati. Bungkus dengan `if (log.isDebugEnabled())` jika method-nya sering dipanggil.
* Untuk mengukur waktu, tambahkan advice [`@Around`](/spring/springboot/springboot-aop/around).
