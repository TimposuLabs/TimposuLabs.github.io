---
sidebar_position: 4
title: '@Qualifier dan @Primary'
---

Bagaimana jika ada **dua** bean dengan tipe yang sama?

## ➕ Implementasi Kedua

```java title="kurir/PromoPelangganBaru.java"
package com.timposulabs.springdasar.kurir;

import org.springframework.stereotype.Component;

@Component
public class PromoPelangganBaru implements PenyediaPromo {

    @Override
    public String promoHariIni() {
        return "Diskon pelanggan baru";
    }
}
```

Jalankan **tanpa mengubah apa pun** lagi. Container gagal dibuat, dengan pesan yang memuat:

```text
expected single matching bean but found 2: promoAkhirPekan,promoPelangganBaru
```

Spring menemukan dua kandidat dan tidak bisa memilih.

## 🎯 @Qualifier

`@Qualifier` menyebut bean mana yang diinginkan. Pada constructor atau method, letakkan **di depan parameter**. Anotasi ini juga bisa dipasang pada setter, method, atau field.

```java title="kurir/KurirMotor.java"
package com.timposulabs.springdasar.kurir;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Component;

@Component
public class KurirMotor implements Kurir {

    private final PenyediaPromo penyediaPromo;

    @Autowired
    public KurirMotor(@Qualifier("promoAkhirPekan") PenyediaPromo penyediaPromo) {
        this.penyediaPromo = penyediaPromo;
    }

    @Override
    public String antar() {
        return "Diantar dengan motor";
    }

    @Override
    public String promo() {
        return penyediaPromo.promoHariIni();
    }
}
```

```java title="kurir/KurirSepeda.java"
package com.timposulabs.springdasar.kurir;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Component;

@Component
public class KurirSepeda implements Kurir {

    private PenyediaPromo penyediaPromo;

    @Autowired
    @Qualifier("promoPelangganBaru")
    public void setPenyediaPromo(PenyediaPromo penyediaPromo) {
        this.penyediaPromo = penyediaPromo;
    }

    @Override
    public String antar() {
        return "Diantar dengan sepeda";
    }

    @Override
    public String promo() {
        return penyediaPromo.promoHariIni();
    }
}
```

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

import com.timposulabs.springdasar.kurir.Kurir;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class Aplikasi {

    public static void main(String[] args) {
        try (var context = new ClassPathXmlApplicationContext("anotasi.xml")) {
            for (String nama : new String[] {"kurirMotor", "kurirSepeda"}) {
                Kurir kurir = context.getBean(nama, Kurir.class);
                System.out.println(kurir.antar() + " - " + kurir.promo());
            }
        }
    }
}
```

```text title="Output"
Diantar dengan motor - Gratis ongkir akhir pekan
Diantar dengan sepeda - Diskon pelanggan baru
```

## 🪄 Kejutan: Nama Bisa Ikut Menentukan

Dua kandidat **tidak selalu** menimbulkan error. Setelah tipe, Spring juga bisa mencocokkan **nama**:

| Penulisan, tanpa `@Qualifier` | Hasil percobaan |
| --- | --- |
| Parameter bernama `penyediaPromo` | Error, tidak ada bean bernama itu |
| Parameter bernama `promoPelangganBaru` | Berhasil, jika di-compile dengan opsi `-parameters` |
| Parameter yang sama, **tanpa** `-parameters` | Error |
| **Field** bernama `promoAkhirPekan` dengan `@Autowired` | Berhasil, dengan atau tanpa `-parameters` |

`pom.xml` project ini sudah mengaktifkan `parameters`.

:::warning
Jangan mengandalkan pencocokan nama secara tidak sengaja. **Mengganti nama variabel** bisa mengubah bean yang dipilih atau membuat aplikasi gagal start. Jika pilihan itu penting, tulis `@Qualifier`.
:::

## ⭐ @Primary

`@Primary` menandai bean **utama** saat ada beberapa kandidat:

```java
@Component
@Primary
public class PromoAkhirPekan implements PenyediaPromo {
```

Urutan kekuatan yang terlihat pada percobaan:

1. `@Qualifier` mengalahkan `@Primary`.
2. `@Primary` mengalahkan pencocokan nama.
3. Pencocokan nama dipakai jika tidak ada keduanya.

Jika `@Qualifier` menyebut nama yang tidak ada, Spring **tidak** beralih ke kandidat lain. Container gagal dibuat.
