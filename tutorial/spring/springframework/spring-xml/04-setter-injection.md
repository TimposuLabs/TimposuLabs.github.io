---
sidebar_position: 4
title: 'Setter Injection'
---

Pada **setter injection**, container membuat object lebih dulu, lalu memanggil **method setter** untuk memberikan dependency.

## 🚲 Kurir Baru

Pesan `println` di dalamnya dipakai untuk melihat urutan kerja container.

```java title="KurirSepeda.java"
package com.timposulabs.springdasar;

public class KurirSepeda implements Kurir {

    private PenyediaPromo penyediaPromo;

    public KurirSepeda() {
        System.out.println(">> KurirSepeda: constructor");
    }

    public void setPenyediaPromo(PenyediaPromo penyediaPromo) {
        System.out.println(">> KurirSepeda: setPenyediaPromo");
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

## ⚙️ Konfigurasi

```xml title="applicationContext.xml"
<?xml version="1.0" encoding="UTF-8"?>
<beans xmlns="http://www.springframework.org/schema/beans"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://www.springframework.org/schema/beans
        https://www.springframework.org/schema/beans/spring-beans.xsd">

    <bean id="promo" class="com.timposulabs.springdasar.PromoAkhirPekan"/>

    <bean id="kurir" class="com.timposulabs.springdasar.KurirMotor">
        <constructor-arg ref="promo"/>
    </bean>

    <bean id="kurirSepeda" class="com.timposulabs.springdasar.KurirSepeda">
        <property name="penyediaPromo" ref="promo"/>
    </bean>

</beans>
```

`name="penyediaPromo"` dicocokkan dengan method **`setPenyediaPromo`**: huruf pertama nama property dikapitalkan, lalu diberi awalan `set`. Yang dicari adalah **setter**, bukan nama field.

## ▶️ Jalankan

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

import org.springframework.context.support.ClassPathXmlApplicationContext;

public class Aplikasi {

    public static void main(String[] args) {
        try (var context = new ClassPathXmlApplicationContext("applicationContext.xml")) {
            System.out.println("-- container siap --");
            Kurir kurir = context.getBean("kurirSepeda", Kurir.class);
            System.out.println(kurir.antar());
            System.out.println(kurir.promo());
        }
    }
}
```

```text title="Output"
>> KurirSepeda: constructor
>> KurirSepeda: setPenyediaPromo
-- container siap --
Diantar dengan sepeda
Gratis ongkir akhir pekan
```

Ada dua hal yang terlihat:

1. **Constructor dipanggil dulu**, baru setter.
2. Keduanya terjadi **sebelum** `getBean` dipanggil. Secara bawaan, container membuat bean singleton **saat container dibuat**. Lihat [bean scope](/spring/springframework/spring-xml/bean-scope).

## ⚖️ Constructor atau Setter?

| | Constructor injection | Setter injection |
| --- | --- | --- |
| Dependency diberikan | Saat object dibuat | Setelah object dibuat |
| Field bisa `final` | Ya | Tidak |
| Lupa mengatur di XML | Gagal saat container dibuat, jika tidak ada constructor lain yang cocok | Object tetap terbentuk, field-nya `null` |
| Cocok untuk | Dependency **wajib** | Dependency **opsional** yang punya nilai bawaan |

[Tim Spring menyarankan](https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html) constructor injection untuk dependency wajib, dan setter untuk yang opsional.

:::warning
Pada setter injection, lupa menulis `<property>` baru ketahuan saat method memakai field kosong tersebut, biasanya sebagai `NullPointerException`.
:::
