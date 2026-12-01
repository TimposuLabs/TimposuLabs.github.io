---
sidebar_position: 2
title: 'Mendefinisikan Bean dengan @Bean'
---

Selain component scanning, bean bisa didefinisikan **satu per satu** lewat method yang diberi `@Bean`.

## 🚢 Class Tanpa Anotasi

Perhatikan, kedua class ini **tidak punya anotasi Spring**:

```java title="javaconfig/PromoMusiman.java"
package com.timposulabs.springdasar.javaconfig;

public class PromoMusiman implements PenyediaPromo {

    public PromoMusiman() {
        System.out.println(">> PromoMusiman dibuat");
    }

    @Override
    public String promoHariIni() {
        return "Promo musim hujan";
    }
}
```

```java title="javaconfig/KurirKapal.java"
package com.timposulabs.springdasar.javaconfig;

public class KurirKapal implements Kurir {

    private final PenyediaPromo penyediaPromo;

    public KurirKapal(PenyediaPromo penyediaPromo) {
        this.penyediaPromo = penyediaPromo;
    }

    public PenyediaPromo getPenyediaPromo() {
        return penyediaPromo;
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

## 🏭 Method @Bean

Hapus `@ComponentScan` agar hanya bean yang didefinisikan di sini yang terdaftar:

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
}
```

* **Nama method menjadi nama bean**: `promoMusiman` dan `kurirKapal`.
* Dependency diberikan dengan memanggil method bean lain.
* Nama khusus bisa ditulis: `@Bean("kapalCepat")`.

`KurirMotor` dari bab sebelumnya masih ber-`@Component`, tetapi **tidak terdaftar** karena scanning sudah dihapus.

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

import com.timposulabs.springdasar.javaconfig.Kurir;
import com.timposulabs.springdasar.javaconfig.KurirConfig;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;

public class Aplikasi {

    public static void main(String[] args) {
        try (var context = new AnnotationConfigApplicationContext(KurirConfig.class)) {
            Kurir kurir = context.getBean("kurirKapal", Kurir.class);
            System.out.println(kurir.antar());
            System.out.println(kurir.promo());
            System.out.println("Ada bean kurirMotor? " + context.containsBean("kurirMotor"));
        }
    }
}
```

```text title="Output"
>> PromoMusiman dibuat
Diantar dengan kapal
Promo musim hujan
Ada bean kurirMotor? false
```

## 🧩 Kapan Memakai @Bean?

| Situasi | Mengapa |
| --- | --- |
| Class dari **library pihak ketiga** | Anda tidak bisa menambahkan `@Component` ke kodenya |
| Pembuatan object butuh **langkah khusus** | Logikanya bisa ditulis di dalam method |
| Memilih implementasi berdasarkan kondisi | Keputusannya terlihat di satu tempat |

Untuk class milik sendiri yang sederhana, `@Component` dengan scanning biasanya lebih ringkas. Keduanya **boleh digabung** dalam satu aplikasi.
