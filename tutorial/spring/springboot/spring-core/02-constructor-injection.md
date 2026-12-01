---
sidebar_position: 2
title: 'Constructor Injection'
---

Semua class di materi ini diletakkan di package `com.timposulabs.core`.

## 1️⃣ Interface dan Implementasi

`Notifikasi.java`:

```java
package com.timposulabs.core;

public interface Notifikasi {

    String kirim(String pesan);
}
```

`EmailNotifikasi.java`:

```java
package com.timposulabs.core;

import org.springframework.stereotype.Component;

@Component
public class EmailNotifikasi implements Notifikasi {

    @Override
    public String kirim(String pesan) {
        return "Email: " + pesan;
    }
}
```

`@Component` menandai class agar **didaftarkan sebagai bean**, sehingga bisa disuntikkan.

:::note
Contoh ini hanya mengembalikan teks. Tidak ada email sungguhan yang dikirim.
:::

## 2️⃣ Controller

`NotifikasiController.java`:

```java
package com.timposulabs.core;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class NotifikasiController {

    private final Notifikasi notifikasi;

    public NotifikasiController(Notifikasi notifikasi) {
        this.notifikasi = notifikasi;
    }

    @GetMapping("/kirim")
    public String kirim() {
        return notifikasi.kirim("Pesanan diterima");
    }
}
```

Jalankan aplikasi, lalu buka http://localhost:8080/kirim:

```
Email: Pesanan diterima
```

Kita tidak pernah menulis `new EmailNotifikasi()`. Spring membuatnya, lalu memberikannya ke constructor.

## 🏷️ Perlu `@Autowired`?

Jika class hanya punya **satu constructor**, `@Autowired` boleh tidak ditulis, seperti contoh di atas. Jika constructor lebih dari satu, tandai yang harus dipakai Spring.

## 🔍 Di Balik Layar

Secara sederhana, Spring melakukan hal seperti ini:

```java
Notifikasi notifikasi = new EmailNotifikasi();
NotifikasiController controller = new NotifikasiController(notifikasi);
```

Lalu apa bedanya dengan menulis `new` sendiri? Pada dua class, hampir tidak terasa. Manfaatnya muncul saat objek sudah banyak dan saling bergantung. Container juga menjadi dasar bagi fitur lain, seperti transaksi database, web, dan keamanan.

## 🧪 Mudah Diuji

Karena dependency masuk lewat constructor, controller bisa diuji **tanpa Spring** dengan memberikan tiruan:

```java
package com.timposulabs.core;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class NotifikasiControllerTest {

    @Test
    void memakaiNotifikasiYangDiberikan() {
        Notifikasi palsu = pesan -> "Palsu: " + pesan;

        NotifikasiController controller = new NotifikasiController(palsu);

        assertEquals("Palsu: Pesanan diterima", controller.kirim());
    }
}
```

Selain itu, field bisa dibuat `final`, dan semua dependency wajib terlihat di constructor.

## 💡 Peringatan "No Usages" di IDE

IDE bisa menandai `EmailNotifikasi` sebagai tidak dipakai, padahal aplikasi memakainya. Penyebabnya, class tersebut dibuat Spring **saat aplikasi berjalan** dan kode kita hanya menyebut interface-nya. Jika bean tersebut memang disuntikkan, peringatan itu bisa diabaikan.
