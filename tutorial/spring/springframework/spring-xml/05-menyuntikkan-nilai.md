---
sidebar_position: 5
title: 'Menyuntikkan Nilai'
---

Yang disuntikkan tidak harus bean. Nilai sederhana seperti teks dan angka juga bisa.

## ✏️ Tambah Property

```java title="KurirSepeda.java"
package com.timposulabs.springdasar;

public class KurirSepeda implements Kurir {

    private PenyediaPromo penyediaPromo;
    private String wilayah;
    private String email;
    private int kapasitas;

    public void setPenyediaPromo(PenyediaPromo penyediaPromo) {
        this.penyediaPromo = penyediaPromo;
    }

    public String getWilayah() {
        return wilayah;
    }

    public void setWilayah(String wilayah) {
        this.wilayah = wilayah;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public int getKapasitas() {
        return kapasitas;
    }

    public void setKapasitas(int kapasitas) {
        this.kapasitas = kapasitas;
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

Pesan percobaan pada bab sebelumnya sudah dihapus.

## ⚙️ `value` dan `ref`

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
        <property name="wilayah" value="Bandung Utara"/>
        <property name="email" value="kurir@example.com"/>
        <property name="kapasitas" value="5"/>
    </bean>

</beans>
```

| Atribut | Untuk |
| --- | --- |
| `ref` | Menunjuk **bean lain** |
| `value` | Memberikan **nilai** |

## ▶️ Jalankan

Untuk membaca property khusus `KurirSepeda`, ambil dengan tipe class tersebut:

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

import org.springframework.context.support.ClassPathXmlApplicationContext;

public class Aplikasi {

    public static void main(String[] args) {
        try (var context = new ClassPathXmlApplicationContext("applicationContext.xml")) {
            KurirSepeda kurir = context.getBean("kurirSepeda", KurirSepeda.class);
            System.out.println("Wilayah   : " + kurir.getWilayah());
            System.out.println("Email     : " + kurir.getEmail());
            System.out.println("Kapasitas : " + (kurir.getKapasitas() + 1));
        }
    }
}
```

```text title="Output"
Wilayah   : Bandung Utara
Email     : kurir@example.com
Kapasitas : 6
```

Nilai di XML berupa teks, tetapi Spring **mengubahnya ke tipe parameter setter**. Hasil `6` menunjukkan `kapasitas` benar-benar angka. Jika nilainya tidak bisa diubah, misalnya `value="lima"`, container gagal dibuat.

:::note
Getter di sini hanya dipakai untuk menampilkan nilai. Yang dibutuhkan untuk injection adalah **setter**.
:::
