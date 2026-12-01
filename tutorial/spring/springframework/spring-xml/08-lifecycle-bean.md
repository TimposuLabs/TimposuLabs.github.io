---
sidebar_position: 8
title: 'Lifecycle Bean'
---

Spring bisa memanggil method Anda pada saat tertentu dalam hidup sebuah bean.

## 🔄 Urutan Singkat

```
object dibuat → dependency disuntikkan → init → bean dipakai → container ditutup → destroy
```

* **init**: menyiapkan sesuatu **setelah** dependency tersedia, misalnya membuka koneksi.
* **destroy**: membereskannya saat container ditutup.

## 🏬 Contoh

```java title="Gudang.java"
package com.timposulabs.springdasar;

public class Gudang {

    private String lokasi;

    public Gudang() {
        System.out.println(">> constructor, lokasi = " + lokasi);
    }

    public void setLokasi(String lokasi) {
        System.out.println(">> setLokasi");
        this.lokasi = lokasi;
    }

    public void buka() {
        System.out.println(">> init: membuka gudang " + lokasi);
    }

    public void tutup() {
        System.out.println(">> destroy: menutup gudang " + lokasi);
    }

    public void simpan() {
        System.out.println("Menyimpan paket di " + lokasi);
    }
}
```

```xml title="lifecycle.xml"
<?xml version="1.0" encoding="UTF-8"?>
<beans xmlns="http://www.springframework.org/schema/beans"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://www.springframework.org/schema/beans
        https://www.springframework.org/schema/beans/spring-beans.xsd">

    <bean id="gudang" class="com.timposulabs.springdasar.Gudang"
        init-method="buka" destroy-method="tutup">
        <property name="lokasi" value="Cibinong"/>
    </bean>

</beans>
```

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

import org.springframework.context.support.ClassPathXmlApplicationContext;

public class Aplikasi {

    public static void main(String[] args) {
        try (var context = new ClassPathXmlApplicationContext("lifecycle.xml")) {
            context.getBean("gudang", Gudang.class).simpan();
        }
        System.out.println("Selesai");
    }
}
```

```text title="Output"
>> constructor, lokasi = null
>> setLokasi
>> init: membuka gudang Cibinong
Menyimpan paket di Cibinong
>> destroy: menutup gudang Cibinong
Selesai
```

Di constructor, `lokasi` masih `null`. Pekerjaan yang membutuhkan dependency tempatnya di **init**.

## ✍️ Aturan Method

| Aspek | Keterangan |
| --- | --- |
| Nama | Bebas, asalkan sama dengan di XML |
| Parameter | Gunakan **tanpa parameter** |
| Nilai kembalian | Pada percobaan, method destroy yang mengembalikan `String` tetap dipanggil. Nilainya tidak bisa Anda terima, jadi gunakan `void` |
| Modifier | Pada percobaan, method init `private` tetap dipanggil |

Jika nama method salah, atau method init punya parameter `int`, container gagal dibuat dengan pesan `Could not find an init method named ...`.

## 🚪 Destroy Butuh Container Ditutup

Pada percobaan tanpa `close()`, method destroy **tidak dipanggil**. Karena itu contoh memakai *try-with-resources*. Pada aplikasi yang berjalan lama dan tidak menutup container sendiri, daftarkan:

```java
context.registerShutdownHook();
```

Shutdown hook tidak menjamin destroy berjalan jika proses dihentikan paksa atau mati mendadak.

## 🪤 Prototype Tidak Dipanggil destroy-nya

Untuk bean **prototype**, container membuat dan menjalankan init, lalu menyerahkan object kepada peminta. Pada percobaan, menutup container **tidak memanggil destroy-method** bean prototype.

Jika prototype memegang sumber daya, **kode pemakainya yang harus membereskan**.

:::tip
Cara lain untuk init dan destroy adalah anotasi `@PostConstruct` dan `@PreDestroy`. Pada Spring 7, package-nya `jakarta.annotation`, dan membutuhkan library `jakarta.annotation-api` di project seperti ini. Cara anotasi dibahas pada tahap berikutnya.
:::
