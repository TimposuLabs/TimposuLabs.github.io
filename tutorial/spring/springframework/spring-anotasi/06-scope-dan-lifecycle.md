---
sidebar_position: 6
title: 'Scope dan Lifecycle'
---

Konsep [scope](/spring/springframework/spring-xml/bean-scope) dan [lifecycle](/spring/springframework/spring-xml/lifecycle-bean) sama seperti pada XML. Yang berbeda hanya cara penulisannya.

## 📦 Dependency Tambahan

`@PostConstruct` dan `@PreDestroy` berasal dari **Jakarta Annotations**, yang tidak dibawa oleh `spring-context`. Tambahkan ke bagian `<dependencies>` pada `pom.xml`:

```xml
<dependency>
    <groupId>jakarta.annotation</groupId>
    <artifactId>jakarta.annotation-api</artifactId>
    <version>3.0.0</version>
</dependency>
```

## 🏬 Contoh

```java title="kurir/Gudang.java"
package com.timposulabs.springdasar.kurir;

import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import org.springframework.stereotype.Component;

@Component
public class Gudang {

    @PostConstruct
    public void buka() {
        System.out.println(">> init: gudang dibuka");
    }

    @PreDestroy
    public void tutup() {
        System.out.println(">> destroy: gudang ditutup");
    }
}
```

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

import com.timposulabs.springdasar.kurir.Gudang;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class Aplikasi {

    public static void main(String[] args) {
        try (var context = new ClassPathXmlApplicationContext("anotasi.xml")) {
            Gudang a = context.getBean(Gudang.class);
            Gudang b = context.getBean(Gudang.class);
            System.out.println("Object sama? " + (a == b));
        }
        System.out.println("Selesai");
    }
}
```

```text title="Output"
>> init: gudang dibuka
Object sama? true
>> destroy: gudang ditutup
Selesai
```

:::danger Jangan memakai javax.annotation
Tutorial lama memakai `javax.annotation.PostConstruct`. Pada percobaan dengan Spring 7.1.0 dan library `javax.annotation-api`, kode tetap bisa di-compile dan container tetap siap, tetapi method init dan destroy **tidak pernah dijalankan, tanpa pesan apa pun**. Gunakan **`jakarta.annotation`**.
:::

## ✍️ Aturan Method

* Method **tidak boleh punya parameter**. Jika ada, container gagal dengan `Lifecycle annotation requires a no-arg method`.
* Nama bebas. Pada percobaan, method `private` yang mengembalikan nilai tetap dipanggil. Meski begitu, gunakan `void`, karena nilainya tidak bisa Anda terima.

## 🔁 Scope Prototype

```java
@Component
@Scope("prototype")
public class Gudang {
```

Tambahkan `import org.springframework.context.annotation.Scope;`.

```text title="Output prototype"
>> init: gudang dibuka
>> init: gudang dibuka
Object sama? false
Selesai
```

Dua object dibuat, masing-masing menjalankan init. **`@PreDestroy` tidak dipanggil** untuk bean prototype, jadi pembersihannya menjadi tanggung jawab pemakai.

:::tip
Salah ketik pada nama scope baru ketahuan saat aplikasi berjalan. Konstanta seperti `ConfigurableBeanFactory.SCOPE_PROTOTYPE` mencegah salah ketik tersebut.
:::
