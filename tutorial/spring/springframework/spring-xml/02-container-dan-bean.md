---
sidebar_position: 2
title: 'Spring Container dan Bean Pertama'
---

## 🫘 Apa itu Bean?

**Bean** adalah object yang dibuat, disambungkan, dan dikelola oleh Spring container. Class-nya tetap class Java biasa.

Ada tiga langkah: **daftarkan bean**, **buat container**, lalu **ambil bean**.

## 1️⃣ Daftarkan Bean

Buat `src/main/resources/applicationContext.xml`:

```xml title="applicationContext.xml"
<?xml version="1.0" encoding="UTF-8"?>
<beans xmlns="http://www.springframework.org/schema/beans"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://www.springframework.org/schema/beans
        https://www.springframework.org/schema/beans/spring-beans.xsd">

    <bean id="kurir" class="com.timposulabs.springdasar.KurirMotor"/>

</beans>
```

| Atribut | Fungsi |
| --- | --- |
| `id` | Nama yang dipakai untuk mengambil bean |
| `class` | Nama class **lengkap dengan package** |

Bagian `<beans ...>` mendeklarasikan namespace dan skema yang dipakai untuk memeriksa isi XML. Nama file boleh bebas.

## 2️⃣ dan 3️⃣ Buat Container dan Ambil Bean

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

import org.springframework.context.support.ClassPathXmlApplicationContext;

public class Aplikasi {

    public static void main(String[] args) {
        try (var context = new ClassPathXmlApplicationContext("applicationContext.xml")) {
            Kurir kurir = context.getBean("kurir", Kurir.class);
            System.out.println(kurir.antar());
        }
    }
}
```

* `ClassPathXmlApplicationContext` adalah container yang membaca XML dari **classpath**. File di `src/main/resources` otomatis masuk classpath.
* `getBean("kurir", Kurir.class)` mengambil bean ber-`id` `kurir` sebagai tipe `Kurir`. Penulisan `id` peka huruf besar dan kecil.
* *try-with-resources* menutup container setelah selesai.

```text title="Output"
Diantar dengan motor
```

## 🔁 Ganti Kurir

Ubah **hanya** XML:

```xml
<bean id="kurir" class="com.timposulabs.springdasar.KurirMobil"/>
```

Jalankan lagi:

```text title="Output setelah diganti"
Diantar dengan mobil
```

Tidak ada kode Java yang diubah. Perintah `mvn compile` tetap perlu dijalankan agar file XML terbaru disalin ke folder `target`.

## 🎭 Mengapa Meminta Tipe Interface?

Jika kode meminta class konkret:

```java
context.getBean("kurir", KurirMotor.class);
```

padahal XML sudah diganti ke `KurirMobil`, aplikasi gagal dengan `BeanNotOfRequiredTypeException`. Dengan meminta `Kurir.class`, implementasi bebas diganti.
