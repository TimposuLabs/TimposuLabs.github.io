---
sidebar_position: 3
title: 'Constructor Injection'
---

## 🔌 Dependency Injection

Sebuah object sering membutuhkan object lain untuk bekerja. Object yang dibutuhkan itu disebut **dependency**. Pada **Dependency Injection**, dependency **diberikan dari luar**, bukan dibuat sendiri.

Kurir kita sekarang juga menawarkan promo, dan urusan promo diserahkan kepada object lain.

Salah satu caranya adalah **constructor injection**: dependency diberikan lewat constructor.

## 1️⃣ Buat Dependency

```java title="PenyediaPromo.java"
package com.timposulabs.springdasar;

public interface PenyediaPromo {
    String promoHariIni();
}
```

```java title="PromoAkhirPekan.java"
package com.timposulabs.springdasar;

public class PromoAkhirPekan implements PenyediaPromo {

    @Override
    public String promoHariIni() {
        return "Gratis ongkir akhir pekan";
    }
}
```

## 2️⃣ Terima Lewat Constructor

Tambahkan method `promo()` pada interface:

```java title="Kurir.java"
package com.timposulabs.springdasar;

public interface Kurir {
    String antar();

    String promo();
}
```

```java title="KurirMotor.java"
package com.timposulabs.springdasar;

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

```java title="KurirMobil.java"
package com.timposulabs.springdasar;

public class KurirMobil implements Kurir {

    private final PenyediaPromo penyediaPromo;

    public KurirMobil(PenyediaPromo penyediaPromo) {
        this.penyediaPromo = penyediaPromo;
    }

    @Override
    public String antar() {
        return "Diantar dengan mobil";
    }

    @Override
    public String promo() {
        return "Khusus barang besar: " + penyediaPromo.promoHariIni();
    }
}
```

Kurir tidak tahu class promo mana yang dipakai. Ia hanya mengenal interface `PenyediaPromo`.

## 3️⃣ Sambungkan di XML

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

</beans>
```

`ref="promo"` menunjuk bean lain berdasarkan `id`.

## ▶️ Jalankan

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

import org.springframework.context.support.ClassPathXmlApplicationContext;

public class Aplikasi {

    public static void main(String[] args) {
        try (var context = new ClassPathXmlApplicationContext("applicationContext.xml")) {
            Kurir kurir = context.getBean("kurir", Kurir.class);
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

Ganti class pada bean `kurir` menjadi `KurirMobil`, dan perilakunya ikut berganti.

## 🎬 Di Balik Layar

Kurang lebih, container melakukan hal yang setara dengan kode berikut:

```java
PenyediaPromo promo = new PromoAkhirPekan();
Kurir kurir = new KurirMotor(promo);
```

Bedanya, penentuan class dan sambungannya berasal dari XML.

## 🔢 Lebih dari Satu Parameter

Gunakan `index` (dimulai dari 0) atau `name` agar pasangannya jelas:

```xml
<constructor-arg index="0" value="A"/>
<constructor-arg index="1" value="B"/>
```

```xml
<constructor-arg name="asal" value="Bandung"/>
<constructor-arg name="tujuan" value="Bogor"/>
```

Dengan `name`, urutan penulisan di XML bebas. Pemakaian nama parameter ini mengandalkan opsi compiler `parameters`, yang sudah aktif pada `pom.xml` project kita.

:::note
`new KurirMotor()` dari bab 1 tidak bisa lagi dipakai, karena sekarang constructor-nya membutuhkan `PenyediaPromo`. Itu sebabnya `Aplikasi` mengambil kurir dari container.
:::
