---
sidebar_position: 3
title: 'Cara Kerja @Bean'
---

Pada bab sebelumnya, `kurirKapal()` memanggil `promoMusiman()`. Dalam Java biasa, memanggil method yang berisi `new` dua kali menghasilkan **dua object**. Bagaimana dengan Spring?

## 🧪 Percobaan

Tambahkan kurir kapal kedua yang juga memanggil `promoMusiman()`:

```java title="javaconfig/KurirConfig.java"
package com.timposulabs.springdasar.javaconfig;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class KurirConfig {

    @Bean
    public PenyediaPromo promoMusiman() {
        return new PromoMusiman();
    }

    @Bean
    public KurirKapal kurirKapal() {
        return new KurirKapal(promoMusiman());
    }

    @Bean
    public KurirKapal kurirKapalMalam() {
        return new KurirKapal(promoMusiman());
    }
}
```

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

import com.timposulabs.springdasar.javaconfig.KurirConfig;
import com.timposulabs.springdasar.javaconfig.KurirKapal;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;

public class Aplikasi {

    public static void main(String[] args) {
        try (var context = new AnnotationConfigApplicationContext(KurirConfig.class)) {
            KurirKapal a = context.getBean("kurirKapal", KurirKapal.class);
            KurirKapal b = context.getBean("kurirKapalMalam", KurirKapal.class);
            System.out.println("Promo sama? " + (a.getPenyediaPromo() == b.getPenyediaPromo()));
        }
    }
}
```

```text title="Output"
>> PromoMusiman dibuat
Promo sama? true
```

Method dipanggil dua kali dari kode, tetapi `PromoMusiman` **hanya dibuat sekali**.

## 🪞 Penjelasan

Pada `@Configuration`, Spring membungkus class konfigurasi dengan **proxy** (subclass). Panggilan ke method `@Bean` **dicegat**: jika bean singleton sudah ada, yang dikembalikan adalah bean dari container.

## ⚠️ Tanpa Proxy

Ubah anotasinya:

```java
@Configuration(proxyBeanMethods = false)
```

```text title="Output tanpa proxy"
>> PromoMusiman dibuat
>> PromoMusiman dibuat
>> PromoMusiman dibuat
Promo sama? false
```

Sekarang pemanggilan antarmethod adalah panggilan Java biasa. Ada **tiga** object: satu bean di container, dan dua object tambahan milik masing-masing kurir.

:::warning
Pada percobaan, method `@Bean` di dalam class **`@Component`** berperilaku sama seperti tanpa proxy. Tidak ada error, hanya object yang ternyata tidak dipakai bersama.
:::

## ✅ Cara yang Aman: Parameter

Minta dependency sebagai **parameter** method:

```java
@Bean
public KurirKapal kurirKapal(PenyediaPromo promoMusiman) {
    return new KurirKapal(promoMusiman);
}
```

Spring yang memberikan bean-nya, sehingga tidak ada panggilan antarmethod. Cara ini bekerja benar dengan maupun tanpa proxy, selama kandidat bean-nya bisa ditentukan.

Aturan lain: karena memakai subclass, method `@Bean` pada contoh `@Configuration` biasa tidak boleh `private` atau `final`. Pada percobaan, keduanya menggagalkan container dengan pesan `@Bean method 'promoMusiman' must not be private or final`.
