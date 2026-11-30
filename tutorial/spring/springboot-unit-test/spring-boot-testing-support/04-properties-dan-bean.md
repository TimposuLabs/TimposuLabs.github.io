---
sidebar_position: 4
title: 'Membaca Properties dan Inject Bean'
---

## 1️⃣ Class Test

Buat `src/test/java/com/timposulabs/toko/TokoApplicationTest.java`:

```java
package com.timposulabs.toko;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class TokoApplicationTest {

    @Value("${info.app.name}")
    private String namaAplikasi;

    @Value("${info.app.version}")
    private String versiAplikasi;

    @Value("${toko.nama}")
    private String namaToko;

    @Autowired
    private Pelanggan pelanggan;

    @Autowired
    private LayananBelanja layanan;

    @BeforeEach
    void siapkanData() {
        System.out.println("Menguji " + namaAplikasi + " versi " + versiAplikasi + " (" + namaToko + ")");

        pelanggan.setNama("Aco");
        pelanggan.setEmail("aco@example.com");
        pelanggan.getBelanja().addAll(List.of(50000, 25000, 75000));
    }

    @Test
    @DisplayName("Properties terbaca dari application.properties")
    void bacaProperties() {
        assertEquals("Aplikasi Toko", namaAplikasi);
        assertEquals("1.0.0", versiAplikasi);
        assertEquals("TimposuMart", namaToko);
    }
}
```

* `@Value` membaca nilai property, sama seperti pada kode aplikasi biasa.
* `@Autowired` mengambil bean dari Application Context. Pada class test, *field injection* seperti ini umum dipakai.
* `@BeforeEach` dijalankan **setelah** injeksi selesai, sehingga semua field sudah terisi dan siap dipakai.

Jalankan dengan `mvn clean test`. Baris berikut akan muncul satu kali untuk setiap test:

```
Menguji Aplikasi Toko versi 1.0.0 (TimposuMart)
```

## 2️⃣ Nilai Khusus untuk Test

Untuk satu class test, nilai property bisa ditimpa lewat atribut `properties`:

```java
@SpringBootTest(properties = "toko.nama=Toko Uji")
```

Dengan pengaturan ini, `namaToko` bernilai `Toko Uji`.

:::warning
Hati-hati jika membuat `src/test/resources/application.properties`. Saat test, file dengan nama yang sama di folder test **menutupi** file di folder `main`, bukan menggabungkannya. Jika file di folder test hanya berisi `toko.nama`, property lain akan hilang dan test gagal dengan pesan:

```
Could not resolve placeholder 'info.app.name' in value "${info.app.name}"
```
:::

## ♻️ Context Dipakai Ulang

Spring menyimpan (*cache*) Application Context dan memakainya lagi untuk test dengan **konfigurasi yang sama**, sehingga tidak perlu dimuat berulang kali.

Konsekuensinya, **bean singleton dipakai bersama** oleh test-test tersebut. Jika sebuah test mengubah data di dalam bean singleton, perubahannya bisa memengaruhi test lain.
