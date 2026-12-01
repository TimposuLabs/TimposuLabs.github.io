---
sidebar_position: 1
title: 'Component Scanning'
---

**Component scanning** membuat Spring memindai sebuah package, lalu mendaftarkan class yang diberi anotasi tertentu sebagai bean.

## 1️⃣ Aktifkan Scanning

XML tetap dipakai, tetapi isinya tinggal satu baris:

```xml title="anotasi.xml"
<?xml version="1.0" encoding="UTF-8"?>
<beans xmlns="http://www.springframework.org/schema/beans"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:context="http://www.springframework.org/schema/context"
    xsi:schemaLocation="http://www.springframework.org/schema/beans
        https://www.springframework.org/schema/beans/spring-beans.xsd
        http://www.springframework.org/schema/context
        https://www.springframework.org/schema/context/spring-context.xsd">

    <context:component-scan base-package="com.timposulabs.springdasar.kurir"/>

</beans>
```

Package tersebut **beserta sub-package-nya** akan dipindai.

## 2️⃣ Tandai Class

```java title="kurir/Kurir.java"
package com.timposulabs.springdasar.kurir;

public interface Kurir {
    String antar();
}
```

```java title="kurir/KurirMotor.java"
package com.timposulabs.springdasar.kurir;

import org.springframework.stereotype.Component;

@Component
public class KurirMotor implements Kurir {

    @Override
    public String antar() {
        return "Diantar dengan motor";
    }
}
```

Interface tidak perlu diberi `@Component`. Yang didaftarkan adalah class yang bisa dibuat object-nya.

## 3️⃣ Ambil Bean

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

import com.timposulabs.springdasar.kurir.Kurir;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class Aplikasi {

    public static void main(String[] args) {
        try (var context = new ClassPathXmlApplicationContext("anotasi.xml")) {
            Kurir kurir = context.getBean("kurirMotor", Kurir.class);
            System.out.println(kurir.antar());
        }
    }
}
```

```text title="Output"
Diantar dengan motor
```

## 🏷️ Nama Bean

Tanpa nama, Spring membuat nama bawaan dari nama class dengan **huruf pertama dikecilkan**: `KurirMotor` menjadi `kurirMotor`.

Ada **pengecualian**. Jika **dua huruf pertama** sama-sama kapital, namanya **tidak diubah**:

| Nama class | Nama bean bawaan |
| --- | --- |
| `KurirKilat` | `kurirKilat` |
| `SMSPengirim` | `SMSPengirim` |

Nama juga bisa ditentukan sendiri:

```java
@Component("andalan")
public class KurirMotor implements Kurir {
```

Setelah itu bean diambil dengan `getBean("andalan", ...)`. Nama `kurirMotor` tidak lagi dikenali, dan memintanya menghasilkan `No bean named 'kurirMotor' available`.

:::tip
Kembalikan ke `@Component` tanpa nama sebelum melanjutkan.
:::
