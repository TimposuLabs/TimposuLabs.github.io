---
sidebar_position: 7
title: 'Bean Scope'
---

**Scope** menentukan berapa instance bean yang dibuat dan bagaimana instance itu dibagikan.

## 📋 Jenis Scope

| Scope | Instance | Tersedia |
| --- | --- | --- |
| `singleton` (bawaan) | Satu per container untuk definisi bean tersebut | Selalu |
| `prototype` | Baru setiap kali diminta | Selalu |
| `request` | Satu per request HTTP | Aplikasi web |
| `session` | Satu per session HTTP | Aplikasi web |
| `application` | Satu per `ServletContext` | Aplikasi web |
| `websocket` | Satu per session WebSocket | Aplikasi WebSocket |

:::warning Tutorial lama
Tutorial lama menyebut scope `globalSession`. Pada percobaan dengan Spring 7.1.0, hasilnya `No Scope registered for scope name 'globalSession'`.
:::

## 🧮 Class Percobaan

```java title="PencatatPesanan.java"
package com.timposulabs.springdasar;

public class PencatatPesanan {

    private int jumlah;

    public PencatatPesanan() {
        System.out.println(">> PencatatPesanan dibuat");
    }

    public void catat() {
        jumlah++;
    }

    public int getJumlah() {
        return jumlah;
    }
}
```

Buat file XML terpisah:

```xml title="scope.xml"
<?xml version="1.0" encoding="UTF-8"?>
<beans xmlns="http://www.springframework.org/schema/beans"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://www.springframework.org/schema/beans
        https://www.springframework.org/schema/beans/spring-beans.xsd">

    <bean id="pencatat" class="com.timposulabs.springdasar.PencatatPesanan"/>

</beans>
```

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

import org.springframework.context.support.ClassPathXmlApplicationContext;

public class Aplikasi {

    public static void main(String[] args) {
        try (var context = new ClassPathXmlApplicationContext("scope.xml")) {
            System.out.println("-- container siap --");
            PencatatPesanan a = context.getBean("pencatat", PencatatPesanan.class);
            PencatatPesanan b = context.getBean("pencatat", PencatatPesanan.class);

            a.catat();

            System.out.println("Object sama? " + (a == b));
            System.out.println("Jumlah di b : " + b.getJumlah());
        }
    }
}
```

## 1️⃣ Singleton

```text title="Output"
>> PencatatPesanan dibuat
-- container siap --
Object sama? true
Jumlah di b : 1
```

Hanya satu object, dibuat saat container dibuat. Perubahan lewat `a` **terlihat lewat `b`**.

:::warning State pada singleton
Pada aplikasi web, satu object singleton dipakai oleh banyak request sekaligus. Menyimpan data per pengguna di field singleton adalah sumber bug. Singleton paling aman jika **tidak menyimpan state** yang berubah-ubah.
:::

## 2️⃣ Prototype

Ubah **hanya** baris bean di `scope.xml`:

```xml
<bean id="pencatat" class="com.timposulabs.springdasar.PencatatPesanan" scope="prototype"/>
```

```text title="Output prototype"
-- container siap --
>> PencatatPesanan dibuat
>> PencatatPesanan dibuat
Object sama? false
Jumlah di b : 0
```

Object dibuat **saat diminta**, bukan saat container dibuat, dan setiap permintaan menghasilkan object baru.

:::info
Singleton Spring berarti **satu per definisi bean di satu container**. Dua `<bean>` dengan class yang sama menghasilkan dua object.
:::

## 🪤 Jebakan: Prototype di Dalam Singleton

Misalkan sebuah bean **singleton** menerima bean **prototype** lewat injection. Injection itu terjadi **sekali**, yaitu saat singleton dibuat. Akibatnya singleton **terus memakai instance yang sama**.

Pada percobaan, dua kali mengambil bean singleton tersebut menunjukkan dependency prototype-nya **object yang sama**.

`scope="prototype"` tidak berarti "object baru setiap kali method dipanggil". Artinya object baru setiap kali bean itu **diminta dari container**.

Untuk membuat bean tidak langsung dibuat saat container siap, tanpa menjadikannya prototype, gunakan `lazy-init="true"`.
