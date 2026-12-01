---
sidebar_position: 1
title: 'Inversion of Control'
---

Sebelum memakai Spring, kita lihat dulu masalah yang diselesaikannya.

## 🧪 Versi Tanpa Spring

Buat interface, agar semua jenis kurir punya cara pemakaian yang sama:

```java title="Kurir.java"
package com.timposulabs.springdasar;

public interface Kurir {
    String antar();
}
```

Lalu dua implementasinya:

```java title="KurirMotor.java"
package com.timposulabs.springdasar;

public class KurirMotor implements Kurir {

    @Override
    public String antar() {
        return "Diantar dengan motor";
    }
}
```

```java title="KurirMobil.java"
package com.timposulabs.springdasar;

public class KurirMobil implements Kurir {

    @Override
    public String antar() {
        return "Diantar dengan mobil";
    }
}
```

Ganti isi `Aplikasi.java`:

```java title="Aplikasi.java"
package com.timposulabs.springdasar;

public class Aplikasi {

    public static void main(String[] args) {
        Kurir kurir = new KurirMotor();
        System.out.println(kurir.antar());
    }
}
```

```text title="Output"
Diantar dengan motor
```

## 😕 Masalahnya

Karena variabelnya bertipe `Kurir`, baris `println` bisa dipakai untuk kurir apa pun. Namun `new KurirMotor()` masih **tertanam di kode**. Mengganti jenis kurir berarti mengubah source code.

## 🔄 Inversion of Control

**Inversion of Control** (IoC) adalah rancangan yang **menyerahkan pembuatan dan pengelolaan object** kepada pihak lain. Kode Anda tidak lagi menentukan sendiri object mana yang dibuat. Ia **memintanya**.

Pada Spring, pihak tersebut adalah **Spring container**:

```
Aplikasi ── "minta kurir" ──▶ Spring container ◀── membaca konfigurasi
        ◀── object yang sesuai ──┘
```

Pilihan implementasi dipindahkan ke **konfigurasi**.
