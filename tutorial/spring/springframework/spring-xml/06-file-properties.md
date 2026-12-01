---
sidebar_position: 6
title: 'Nilai dari File Properties'
---

Nilai yang sering berubah, misalnya wilayah dan email, lebih mudah dikelola jika dipisahkan dari XML.

## 1️⃣ Buat File Properties

`src/main/resources/kurir.properties`:

```properties title="kurir.properties"
kurir.wilayah=Bogor Selatan
kurir.email=bogor@example.com
```

Nama key bebas. Yang penting sama dengan yang dirujuk di XML. Awalan seperti `kurir.` membantu mencegah bentrok nama.

## 2️⃣ dan 3️⃣ Muat dan Rujuk

Perhatikan tambahan namespace `context` di bagian atas:

```xml title="applicationContext.xml"
<?xml version="1.0" encoding="UTF-8"?>
<beans xmlns="http://www.springframework.org/schema/beans"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:context="http://www.springframework.org/schema/context"
    xsi:schemaLocation="http://www.springframework.org/schema/beans
        https://www.springframework.org/schema/beans/spring-beans.xsd
        http://www.springframework.org/schema/context
        https://www.springframework.org/schema/context/spring-context.xsd">

    <context:property-placeholder location="classpath:kurir.properties"/>

    <bean id="promo" class="com.timposulabs.springdasar.PromoAkhirPekan"/>

    <bean id="kurir" class="com.timposulabs.springdasar.KurirMotor">
        <constructor-arg ref="promo"/>
    </bean>

    <bean id="kurirSepeda" class="com.timposulabs.springdasar.KurirSepeda">
        <property name="penyediaPromo" ref="promo"/>
        <property name="wilayah" value="${kurir.wilayah}"/>
        <property name="email" value="${kurir.email}"/>
        <property name="kapasitas" value="${kurir.kapasitas:5}"/>
    </bean>

</beans>
```

`${kurir.wilayah}` diganti dengan nilai dari file. Penulisan `${kurir.kapasitas:5}` berarti: **pakai `5` jika key tersebut tidak ada**.

## ▶️ Jalankan

`Aplikasi.java` dari bab sebelumnya tidak perlu diubah.

```text title="Output"
Wilayah   : Bogor Selatan
Email     : bogor@example.com
Kapasitas : 6
```

Mengganti nilai cukup dengan mengubah `kurir.properties`, lalu menjalankan ulang.

## ⚠️ Kesalahan Umum

| Kondisi | Hasil percobaan |
| --- | --- |
| Key tidak ada, tanpa nilai bawaan | `Could not resolve placeholder 'tidak.ada'` |
| File properties tidak ditemukan | `Could not load properties` |
| `<context:property-placeholder>` lupa ditulis | Teks `${...}` **dipakai apa adanya** |

Baris terakhir perlu diwaspadai. Untuk property `int`, hasilnya error konversi. Untuk property `String`, tidak ada yang bisa gagal dikonversi, sehingga nilainya bisa berupa teks `${...}` itu sendiri.

:::danger
Jangan menyimpan password atau kunci rahasia di file properties yang ikut masuk repository Git.
:::
