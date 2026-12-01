---
sidebar_position: 9
title: 'Bean Scope'
---

**Scope** menentukan berapa banyak instance sebuah bean dibuat, kapan dibuat, dan bagaimana dibagikan.

## 📋 Daftar Scope

| Scope | Satu instance untuk | Keterangan |
| --- | --- | --- |
| `singleton` | Satu Spring container | **Bawaan** |
| `prototype` | Setiap kali bean diminta | Termasuk setiap titik injeksi |
| `request` | Satu request HTTP | Aplikasi web |
| `session` | Satu sesi HTTP | Aplikasi web |
| `application` | Satu `ServletContext` | Aplikasi web |
| `websocket` | Satu sesi WebSocket | Aplikasi web |

## 1️⃣ Singleton

`Keranjang.java`:

```java
package com.timposulabs.core;

import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Component;

@Component
public class Keranjang {

    private final List<String> isi = new ArrayList<>();

    public void tambah(String barang) {
        isi.add(barang);
    }

    public int jumlah() {
        return isi.size();
    }
}
```

`ScopeController.java` meminta `Keranjang` **dua kali**:

```java
package com.timposulabs.core;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ScopeController {

    private final Keranjang pertama;
    private final Keranjang kedua;

    public ScopeController(Keranjang pertama, Keranjang kedua) {
        this.pertama = pertama;
        this.kedua = kedua;
    }

    @GetMapping("/scope")
    public String periksa() {
        return "Objek sama: " + (pertama == kedua);
    }

    @GetMapping("/tambah")
    public String tambah() {
        pertama.tambah("Buku");
        return "Jumlah barang: " + pertama.jumlah();
    }
}
```

| Request | Hasil |
| --- | --- |
| `/scope` | `Objek sama: true` |
| `/tambah` pertama | `Jumlah barang: 1` |
| `/tambah` kedua | `Jumlah barang: 2` |

:::danger
Singleton **dipakai bersama oleh semua request dan semua pengguna**. Keranjang seperti di atas akan bercampur antarpengguna, dan `ArrayList` tidak aman untuk akses bersamaan. Contoh ini hanya untuk memperlihatkan perilakunya. Hindari menyimpan data yang berubah-ubah milik pengguna di bean singleton.
:::

## 2️⃣ Prototype

```java
@Component
@Scope(ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class Keranjang {
```

Import:

```java
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
```

Sekarang `/scope` menghasilkan `Objek sama: false`. Ada dua titik injeksi, jadi ada dua objek.

## 🪤 Jebakan: Prototype di dalam Singleton

Setelah menjadi prototype, `/tambah` tetap menghasilkan `1` lalu `2`. Mengapa?

`ScopeController` adalah singleton. Injeksi hanya terjadi **sekali**, saat controller dibuat. Prototype **tidak berarti objek baru di setiap request**.

Jika butuh objek baru setiap kali dipakai, minta lewat `ObjectProvider`:

```java
package com.timposulabs.core;

import org.springframework.beans.factory.ObjectProvider;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class PesananController {

    private final ObjectProvider<Keranjang> penyedia;

    public PesananController(ObjectProvider<Keranjang> penyedia) {
        this.penyedia = penyedia;
    }

    @GetMapping("/pesanan")
    public String buat() {
        Keranjang keranjang = penyedia.getObject();
        keranjang.tambah("Buku");
        return "Jumlah barang: " + keranjang.jumlah();
    }
}
```

`GET /pesanan` sekarang selalu menghasilkan `Jumlah barang: 1`.

:::info
Cara menguji bean prototype dibahas pada materi [Prototype Bean](/spring/springboot-unit-test/spring-boot-testing-support/prototype-bean).
:::
