---
sidebar_position: 3
title: 'Setter, Method, dan Field Injection'
---

`@Autowired` tidak hanya untuk constructor.

## 🔧 Setter Injection

Pesan `println` dipakai untuk melihat urutan pemanggilan.

```java title="kurir/KurirSepeda.java"
package com.timposulabs.springdasar.kurir;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component
public class KurirSepeda implements Kurir {

    private PenyediaPromo penyediaPromo;

    public KurirSepeda() {
        System.out.println(">> KurirSepeda: constructor");
    }

    @Autowired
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

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

import com.timposulabs.springdasar.kurir.Kurir;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class Aplikasi {

    public static void main(String[] args) {
        try (var context = new ClassPathXmlApplicationContext("anotasi.xml")) {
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

## 🎲 Method Injection

Nama method **tidak harus** diawali `set`. Method apa pun yang diberi `@Autowired` akan dipanggil Spring:

```java
@Autowired
public void siapkanPromo(PenyediaPromo penyediaPromo) {
    this.penyediaPromo = penyediaPromo;
}
```

Ini berbeda dari XML, yang mencari setter berdasarkan nama property.

## 🏷️ Field Injection

`@Autowired` bisa dipasang langsung pada field, bahkan yang `private`:

```java
@Autowired
private PenyediaPromo penyediaPromo;
```

Setter atau method injection untuk field itu tidak diperlukan lagi. Spring mengisinya lewat **reflection**, setelah object dibuat.

## ⚖️ Pilih yang Mana?

| | Constructor | Setter atau method | Field |
| --- | --- | --- | --- |
| Field bisa `final` | Ya | Tidak | Tidak |
| Dependency terlihat dari API class | Jelas | Cukup jelas | Tersembunyi |
| Membuat object di unit test tanpa Spring | Mudah | Mudah | Sulit, perlu reflection atau bantuan library |

Hasil injection-nya sama, tetapi konsekuensi desainnya berbeda. Gunakan **constructor injection** untuk dependency wajib, setter untuk yang opsional, dan hindari field injection pada kode baru. Apa pun pilihannya, **konsisten** dalam satu project.
