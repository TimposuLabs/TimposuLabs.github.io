---
sidebar_position: 1
title: 'Konfigurasi Java dan Component Scanning'
---

## 🧱 Class yang Akan Dikelola

Isinya sama dengan seri sebelumnya, hanya di package baru.

```java title="javaconfig/Kurir.java"
package com.timposulabs.springdasar.javaconfig;

public interface Kurir {
    String antar();

    String promo();
}
```

```java title="javaconfig/PenyediaPromo.java"
package com.timposulabs.springdasar.javaconfig;

public interface PenyediaPromo {
    String promoHariIni();
}
```

```java title="javaconfig/PromoAkhirPekan.java"
package com.timposulabs.springdasar.javaconfig;

import org.springframework.stereotype.Component;

@Component
public class PromoAkhirPekan implements PenyediaPromo {

    @Override
    public String promoHariIni() {
        return "Gratis ongkir akhir pekan";
    }
}
```

```java title="javaconfig/KurirMotor.java"
package com.timposulabs.springdasar.javaconfig;

import org.springframework.stereotype.Component;

@Component
public class KurirMotor implements Kurir {

    private final PenyediaPromo penyediaPromo;

    public KurirMotor(PenyediaPromo penyediaPromo) {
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

Hanya ada satu constructor, sehingga `@Autowired` tidak perlu ditulis.

## ⚙️ Class Konfigurasi

```java title="javaconfig/KurirConfig.java"
package com.timposulabs.springdasar.javaconfig;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;

@Configuration
@ComponentScan("com.timposulabs.springdasar.javaconfig")
public class KurirConfig {
}
```

| Anotasi | Fungsi |
| --- | --- |
| `@Configuration` | Menandai class sebagai sumber konfigurasi |
| `@ComponentScan` | Pengganti `<context:component-scan>` |

## ▶️ Buat Container

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

import com.timposulabs.springdasar.javaconfig.Kurir;
import com.timposulabs.springdasar.javaconfig.KurirConfig;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;

public class Aplikasi {

    public static void main(String[] args) {
        try (var context = new AnnotationConfigApplicationContext(KurirConfig.class)) {
            Kurir kurir = context.getBean("kurirMotor", Kurir.class);
            System.out.println(kurir.antar());
            System.out.println(kurir.promo());
        }
    }
}
```

Dibandingkan seri sebelumnya, yang berubah hanya **jenis container**: `AnnotationConfigApplicationContext`, yang menerima **class** konfigurasi, bukan nama file XML.

```text title="Output"
Diantar dengan motor
Gratis ongkir akhir pekan
```
