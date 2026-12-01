---
sidebar_position: 5
title: 'Null Safety dengan JSpecify'
---

`NullPointerException` sering terjadi karena kode tidak menyatakan **nilai mana yang boleh `null`**.

**JSpecify** adalah kumpulan anotasi standar untuk menyatakan hal itu. API Spring Framework 7 sudah memakainya, dan library `org.jspecify:jspecify` ikut terbawa oleh Spring Boot.

## 🏷️ Dua Anotasi Utama

| Anotasi | Artinya |
| --- | --- |
| `@NullMarked` | Di lingkup ini, tipe **dianggap tidak boleh `null`** kecuali ditandai |
| `@Nullable` | Nilai ini **boleh** `null` |

`@NullMarked` bisa dipasang pada satu package lewat `package-info.java`:

```java title="package-info.java"
@NullMarked
package com.timposulabs.katalog;

import org.jspecify.annotations.NullMarked;
```

Lalu tandai yang boleh `null`:

```java title="PencarianPenulis.java"
package com.timposulabs.katalog;

import org.jspecify.annotations.Nullable;

public class PencarianPenulis {

    public @Nullable String cariPenulis(String judul) {
        return judul.equals("Bumi Manusia") ? "Pramoedya Ananta Toer" : null;
    }
}
```

Dari deklarasinya terlihat bahwa `judul` tidak boleh `null`, sedangkan hasilnya bisa `null`.

## ⚠️ Yang Perlu Dipahami

* Anotasi ini adalah **informasi untuk alat**, seperti IDE atau pemeriksa statis.
* Compiler Java biasa **tidak menolak** kode yang melanggarnya, dan anotasi ini **tidak memeriksa nilai saat aplikasi berjalan**.
* Untuk memaksakan aturannya saat build, diperlukan alat pemeriksa tambahan, yang tidak dibahas di sini.
* Untuk memvalidasi input dari client, tetap gunakan [Bean Validation](/spring/springboot/springboot-rest-crud/pesan-validasi).
* Memakainya di kode Anda **tidak wajib** untuk pindah ke Spring Boot 4.

:::note
Panduan migrasi menyebut bahwa `org.springframework.lang.Nullable` tidak lagi didukung pada parameter endpoint Actuator. Gunakan `org.jspecify.annotations.Nullable`.
:::
