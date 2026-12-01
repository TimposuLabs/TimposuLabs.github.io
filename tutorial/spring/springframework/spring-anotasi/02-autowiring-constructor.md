---
sidebar_position: 2
title: 'Autowiring lewat Constructor'
---

**Autowiring** adalah cara Spring mencari sendiri bean yang cocok untuk sebuah dependency. Pencarian pertama-tama berdasarkan **tipe**.

## 🎁 Dependency

```java title="kurir/PenyediaPromo.java"
package com.timposulabs.springdasar.kurir;

public interface PenyediaPromo {
    String promoHariIni();
}
```

```java title="kurir/PromoAkhirPekan.java"
package com.timposulabs.springdasar.kurir;

import org.springframework.stereotype.Component;

@Component
public class PromoAkhirPekan implements PenyediaPromo {

    @Override
    public String promoHariIni() {
        return "Gratis ongkir akhir pekan";
    }
}
```

## 🔌 Constructor Injection

```java title="kurir/Kurir.java"
package com.timposulabs.springdasar.kurir;

public interface Kurir {
    String antar();

    String promo();
}
```

```java title="kurir/KurirMotor.java"
package com.timposulabs.springdasar.kurir;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component
public class KurirMotor implements Kurir {

    private final PenyediaPromo penyediaPromo;

    @Autowired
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

Spring melihat constructor membutuhkan `PenyediaPromo`, lalu mencari bean bertipe itu dan menemukan `PromoAkhirPekan`.

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

import com.timposulabs.springdasar.kurir.Kurir;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class Aplikasi {

    public static void main(String[] args) {
        try (var context = new ClassPathXmlApplicationContext("anotasi.xml")) {
            Kurir kurir = context.getBean("kurirMotor", Kurir.class);
            System.out.println(kurir.antar());
            System.out.println(kurir.promo());
        }
    }
}
```

```text title="Output"
Diantar dengan motor
Gratis ongkir akhir pekan
```

## ✂️ Kapan @Autowired Boleh Dihapus?

| Kondisi constructor | Hasil percobaan |
| --- | --- |
| **Satu** constructor | `@Autowired` boleh dihapus, dependency tetap terisi |
| Beberapa, **ada** constructor tanpa parameter | Tanpa `@Autowired`, yang dipakai constructor tanpa parameter |
| Beberapa, **tidak ada** yang tanpa parameter | Tanpa `@Autowired`, container gagal dibuat |

Jika ada lebih dari satu constructor, tandai yang harus dipakai dengan `@Autowired`.

## ❓ Dependency Tidak Ditemukan

Secara bawaan dependency bersifat **wajib**. Jika tidak ada bean yang cocok, container gagal dibuat dengan `NoSuchBeanDefinitionException`. Untuk injection yang memang opsional, tersedia `@Autowired(required = false)`.
