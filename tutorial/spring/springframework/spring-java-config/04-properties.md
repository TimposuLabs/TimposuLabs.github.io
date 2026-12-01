---
sidebar_position: 4
title: 'Nilai dari File Properties'
---

## 📄 File Properties

```properties title="kurir-java.properties"
kurir.email=kapal@example.com
kurir.tim=Tim Pelabuhan
```

## 1️⃣ Muat dengan @PropertySource

Kembalikan `KurirConfig` ke dua bean saja, lalu tambahkan `@PropertySource`:

```java title="javaconfig/KurirConfig.java"
package com.timposulabs.springdasar.javaconfig;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;

@Configuration
@PropertySource("classpath:kurir-java.properties")
public class KurirConfig {

    @Bean
    public PenyediaPromo promoMusiman() {
        return new PromoMusiman();
    }

    @Bean
    public KurirKapal kurirKapal() {
        return new KurirKapal(promoMusiman());
    }
}
```

## 2️⃣ Suntikkan dengan @Value

```java title="javaconfig/KurirKapal.java"
package com.timposulabs.springdasar.javaconfig;

import org.springframework.beans.factory.annotation.Value;

public class KurirKapal implements Kurir {

    private final PenyediaPromo penyediaPromo;

    @Value("${kurir.email}")
    private String email;

    @Value("${kurir.tim}")
    private String tim;

    public KurirKapal(PenyediaPromo penyediaPromo) {
        this.penyediaPromo = penyediaPromo;
    }

    public PenyediaPromo getPenyediaPromo() {
        return penyediaPromo;
    }

    public String getEmail() {
        return email;
    }

    public String getTim() {
        return tim;
    }

    @Override
    public String antar() {
        return "Diantar dengan kapal";
    }

    @Override
    public String promo() {
        return penyediaPromo.promoHariIni();
    }
}
```

`@Value` tetap diproses, walaupun object dibuat sendiri dengan `new` **di dalam method `@Bean`**. Object itu menjadi bean, sehingga Spring melanjutkan injection-nya.

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

import com.timposulabs.springdasar.javaconfig.KurirConfig;
import com.timposulabs.springdasar.javaconfig.KurirKapal;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;

public class Aplikasi {

    public static void main(String[] args) {
        try (var context = new AnnotationConfigApplicationContext(KurirConfig.class)) {
            KurirKapal kurir = context.getBean(KurirKapal.class);
            System.out.println("Email : " + kurir.getEmail());
            System.out.println("Tim   : " + kurir.getTim());
        }
    }
}
```

```text title="Output"
>> PromoMusiman dibuat
Email : kapal@example.com
Tim   : Tim Pelabuhan
```

Jika file yang disebut `@PropertySource` tidak ada, container gagal dibuat.

## 🔇 Key Hilang Tidak Selalu Error

Pada percobaan dengan `AnnotationConfigApplicationContext` **tanpa konfigurasi tambahan**:

```java
@Value("${tidak.ada}")
private String nilai;   // berisi teks "${tidak.ada}"
```

Aplikasi tetap berjalan, dan field berisi **teks placeholder itu sendiri**. Agar key yang hilang menggagalkan container, daftarkan bean berikut:

```java
@Bean
public static PropertySourcesPlaceholderConfigurer placeholderConfigurer() {
    return new PropertySourcesPlaceholderConfigurer();
}
```

Class-nya berada di `org.springframework.context.support`. Method-nya **`static`**, karena bean ini harus disiapkan sebelum konfigurasi lain diproses.

Pada percobaan, setelah bean ini ada, container gagal dengan `Could not resolve placeholder 'tidak.ada'`. Gagal saat start jauh lebih baik daripada aplikasi berjalan dengan nilai yang salah.

Untuk key yang memang opsional, tulis nilai bawaan: `${kurir.tim:Tim Umum}`.
