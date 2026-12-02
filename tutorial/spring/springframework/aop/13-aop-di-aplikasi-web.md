---
sidebar_position: 13
title: 'AOP di Aplikasi Web'
---

Saatnya menerapkan AOP pada aplikasi sungguhan: [proyek manajemen peserta](/spring/springframework/proyek-spring-hibernate). Tujuannya, mencatat setiap pemanggilan di **controller**, **service**, dan **DAO**.

```
Browser ──► Controller ──► Service ──► DAO ──► Database
              │ log          │ log       │ log
              ◄──────────────◄───────────◄  (hasil, dicatat dengan @AfterReturning)
```

Dengan `@Before`, kita mencatat permintaan yang masuk. Dengan `@AfterReturning`, kita mencatat data yang kembali.

## 🛠️ Langkah

1. Menambahkan dependency AspectJ Weaver.
2. Mengaktifkan proxy AspectJ.
3. Membuat aspect dengan logger, pointcut, dan advice.
4. Menguji.

## 1️⃣ Dependency

Tambahkan pada `pom.xml` proyek:

```xml
<dependency>
    <groupId>org.aspectj</groupId>
    <artifactId>aspectjweaver</artifactId>
    <version>1.9.27</version>
</dependency>
```

## 2️⃣ Entity: toString

Supaya data tampil jelas di log, tambahkan `toString` pada `Peserta`:

```java title="entity/Peserta.java"
@Override
public String toString() {
    return "Peserta{id=" + id + ", nama=" + namaDepan + " " + namaBelakang
            + ", email=" + email + "}";
}
```

## 3️⃣ Aspect

Buat paket `aspect`:

```java title="aspect/LoggingAspek.java"
package com.timposulabs.pelatihan.aspect;

import java.util.logging.Logger;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.annotation.Pointcut;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class LoggingAspek {

    private final Logger logger = Logger.getLogger(getClass().getName());

    @Pointcut("execution(* com.timposulabs.pelatihan.controller.*.*(..))")
    private void paketController() {
    }

    @Pointcut("execution(* com.timposulabs.pelatihan.service.*.*(..))")
    private void paketService() {
    }

    @Pointcut("execution(* com.timposulabs.pelatihan.dao.*.*(..))")
    private void paketDao() {
    }

    @Pointcut("paketController() || paketService() || paketDao()")
    private void alurAplikasi() {
    }

    @Before("alurAplikasi()")
    public void sebelum(JoinPoint joinPoint) {
        logger.info("=====>> @Before: memanggil " + joinPoint.getSignature().toShortString());

        for (Object argumen : joinPoint.getArgs()) {
            logger.info("=====>> argumen: " + argumen);
        }
    }

    @AfterReturning(pointcut = "alurAplikasi()", returning = "hasil")
    public void setelahMengembalikan(JoinPoint joinPoint, Object hasil) {
        logger.info("=====>> @AfterReturning dari " + joinPoint.getSignature().toShortString());
        logger.info("=====>> hasil: " + hasil);
    }
}
```

Tiga pointcut menandai tiap lapisan, lalu digabung dengan `||` menjadi `alurAplikasi()`. Ini penerapan langsung dari bab [deklarasi pointcut](/spring/springframework/aop/deklarasi-dan-kombinasi-pointcut).

## 4️⃣ Mengaktifkan Proxy

Pada `DatabaseConfig`, tambahkan `@EnableAspectJAutoProxy`, dan daftarkan paket `aspect` pada pemindaian:

```java title="config/DatabaseConfig.java"
@Configuration
@EnableTransactionManagement
@EnableAspectJAutoProxy
@ComponentScan({
    "com.timposulabs.pelatihan.dao",
    "com.timposulabs.pelatihan.service",
    "com.timposulabs.pelatihan.aspect"
})
public class DatabaseConfig {
    // ...
}
```

Tambahkan import `org.springframework.context.annotation.EnableAspectJAutoProxy`.

## 🧪 Percobaan Pertama

Jalankan `mvn jetty:run`, lalu buka halaman daftar dan halaman ubah peserta. Log pada terminal (tanggal dan data panjang dipotong):

```text title="Output terminal"
INFO: =====>> @Before: memanggil PesertaService.cari(..)
INFO: =====>> argumen: null
INFO: =====>> argumen: null
INFO: =====>> @Before: memanggil PesertaDao.cari(..)
Hibernate: select p1_0.id,... from peserta p1_0 order by p1_0.nama_belakang
INFO: =====>> @AfterReturning dari PesertaDao.cari(..)
INFO: =====>> hasil: [Peserta{id=4, nama=Dewi Anggraini, ...}, ...]
INFO: =====>> @AfterReturning dari PesertaService.cari(..)
INFO: =====>> @Before: memanggil PesertaService.cariById(..)
INFO: =====>> argumen: 1
```

Service dan DAO tercatat, tetapi **controller tidak ada**. Tidak ada satu pun baris `PesertaController`.

## 🔍 Penyebabnya

Aplikasi ini punya **dua konteks Spring**, seperti dibahas pada [bab konfigurasi](/spring/springframework/proyek-spring-hibernate/konfigurasi):

| Konteks | Isi |
| --- | --- |
| Root (`DatabaseConfig`) | DAO, service, **aspect** |
| Servlet (`WebConfig`) | **Controller** |

`@EnableAspectJAutoProxy` hanya memproses bean **di konteksnya sendiri**. Aspect yang ada di konteks root tidak menjangkau controller yang ada di konteks servlet.

## 🔧 Perbaikan

Aktifkan juga pada `WebConfig`, dan pindai paket `aspect` di sana:

```java title="config/WebConfig.java"
@Configuration
@EnableWebMvc
@EnableAspectJAutoProxy
@ComponentScan({"com.timposulabs.pelatihan.controller", "com.timposulabs.pelatihan.aspect"})
public class WebConfig implements WebMvcConfigurer {
    // ...
}
```

Konteks servlet kini punya aspect-nya sendiri yang menangani controller. Pada percobaan, service dan DAO tidak tercatat dua kali, karena kedua bean itu hanya ada di konteks root.

## ▶️ Hasil Akhir

Buka halaman ubah peserta, ubah datanya, lalu simpan. Sebagian baris dipotong agar ringkas:

```text title="Output terminal"
INFO: =====>> @Before: memanggil PesertaController.ubah(..)
INFO: =====>> argumen: 1
INFO: =====>> argumen: {}
INFO: =====>> @Before: memanggil PesertaService.cariById(..)
INFO: =====>> argumen: 1
INFO: =====>> @Before: memanggil PesertaDao.cariById(..)
INFO: =====>> argumen: 1
Hibernate: select p1_0.id,... from peserta p1_0 where p1_0.id=?
INFO: =====>> @AfterReturning dari PesertaDao.cariById(..)
INFO: =====>> hasil: Peserta{id=1, nama=Budi Santoso, email=budi.baru@example.com}
INFO: =====>> @AfterReturning dari PesertaService.cariById(..)
INFO: =====>> hasil: Peserta{id=1, nama=Budi Santoso, email=budi.baru@example.com}
INFO: =====>> @AfterReturning dari PesertaController.ubah(..)
INFO: =====>> hasil: form-peserta
INFO: =====>> @Before: memanggil PesertaController.simpan(..)
INFO: =====>> argumen: Peserta{id=1, nama=Budi Santoso, email=budi.baru@example.com}
INFO: =====>> @Before: memanggil PesertaService.simpan(..)
INFO: =====>> @Before: memanggil PesertaDao.simpan(..)
Hibernate: select p1_0.id,... from peserta p1_0 where p1_0.id=?
INFO: =====>> @AfterReturning dari PesertaDao.simpan(..)
INFO: =====>> hasil: null
INFO: =====>> @AfterReturning dari PesertaController.simpan(..)
INFO: =====>> hasil: redirect:/peserta/daftar
```

Alur permintaan terbaca dari atas ke bawah: controller, service, DAO, database, lalu kembali ke atas. Tidak satu pun class bisnis diubah.

Beberapa hal yang bisa dibaca dari log:

* `argumen: {}` pada `ubah` adalah object `Model` milik Spring MVC yang masih kosong saat itu.
* Method `void`, misalnya `simpan`, menghasilkan `hasil: null`.
* Nama service pada log adalah `PesertaService`, bukan `PesertaServiceImpl`, karena Spring membuat proxy dari **interface**.
* Controller menampilkan `form-peserta` dan `redirect:/peserta/daftar`, yaitu nama view yang dipilihnya.

:::warning Hati-hati dengan data sensitif
Aspect ini mencatat **semua argumen**. Jika kelak ada method dengan password atau data pribadi, nilainya ikut tercatat di log. Kecualikan method tersebut dari pointcut, atau saring argumennya.
:::

Logger `java.util.logging` dipakai agar tanpa dependency tambahan. Pada aplikasi sungguhan, gunakan framework logging pilihan tim Anda.
