---
sidebar_position: 5
title: 'Nilai dengan @Value'
---

`@Value` menyuntikkan nilai, baik teks langsung maupun dari file properties.

## 📄 File Properties

```properties title="kurir.properties"
kurir.wilayah=Bogor Selatan
kurir.email=bogor@example.com
```

Muat file itu lewat XML:

```xml title="anotasi.xml"
<?xml version="1.0" encoding="UTF-8"?>
<beans xmlns="http://www.springframework.org/schema/beans"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:context="http://www.springframework.org/schema/context"
    xsi:schemaLocation="http://www.springframework.org/schema/beans
        https://www.springframework.org/schema/beans/spring-beans.xsd
        http://www.springframework.org/schema/context
        https://www.springframework.org/schema/context/spring-context.xsd">

    <context:property-placeholder location="classpath:kurir.properties"/>
    <context:component-scan base-package="com.timposulabs.springdasar.kurir"/>

</beans>
```

## ✏️ Pakai di Class

```java title="kurir/KurirSepeda.java"
package com.timposulabs.springdasar.kurir;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class KurirSepeda implements Kurir {

    @Value("${kurir.wilayah}")
    private String wilayah;

    @Value("${kurir.email}")
    private String email;

    @Value("${kurir.kapasitas:5}")
    private int kapasitas;

    private PenyediaPromo penyediaPromo;

    @Autowired
    @Qualifier("promoPelangganBaru")
    public void setPenyediaPromo(PenyediaPromo penyediaPromo) {
        this.penyediaPromo = penyediaPromo;
    }

    public String ringkasan() {
        return wilayah + " | " + email + " | kapasitas " + kapasitas;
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

| Penulisan | Artinya |
| --- | --- |
| `@Value("5")` | Nilai langsung |
| `@Value("${kurir.email}")` | Nilai dari key `kurir.email` |
| `@Value("${kurir.kapasitas:5}")` | Dengan nilai bawaan `5` |

`@Value` pada field tidak memerlukan setter.

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

import com.timposulabs.springdasar.kurir.KurirSepeda;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class Aplikasi {

    public static void main(String[] args) {
        try (var context = new ClassPathXmlApplicationContext("anotasi.xml")) {
            System.out.println(context.getBean(KurirSepeda.class).ringkasan());
        }
    }
}
```

```text title="Output"
Bogor Selatan | bogor@example.com | kapasitas 5
```

`getBean(KurirSepeda.class)` mengambil bean berdasarkan tipe saja. Cara ini berlaku jika hanya ada **satu** bean bertipe tersebut, atau salah satunya ditandai `@Primary`.

:::note
Pada konfigurasi XML ini, `<context:property-placeholder>` membuat key yang tidak ada dan tanpa nilai bawaan **menggagalkan** container. Perilaku pada konfigurasi Java bisa berbeda. Lihat [properties pada konfigurasi Java](/spring/springframework/spring-java-config/properties).
:::
