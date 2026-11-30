---
sidebar_position: 2
title: 'Persiapan Field dan Method Private'
---

Kita melanjutkan project `toko-testing` dari materi [Mocking dengan Mockito](/spring/springboot-unit-test/mocking-mockito/mock-dan-injectmocks).

## 1️⃣ Tambahkan ke Class `Pelanggan`

Tambahkan field berikut di bagian atas class. Field ini sengaja **tidak diberi setter**:

```java
private Long id; // tidak punya setter
```

Lalu tambahkan method berikut:

```java
public Long getId() {
    return id;
}

private String buatLabel() {
    return nama + " #" + id;
}

private int hitungPoin(int totalBelanja, int pengali) {
    return totalBelanja / 10000 * pengali;
}
```

* `id`: tidak bisa diisi dari luar class.
* `buatLabel()`: method `private` tanpa parameter.
* `hitungPoin()`: method `private` dengan parameter.

:::note
Karena contoh ini dibuat hanya untuk latihan, kedua method `private` tersebut tidak dipanggil dari mana pun di dalam class. IDE mungkin menandainya sebagai *unused*.
:::

## 2️⃣ Buktikan Tidak Bisa Diakses

Jika class test mencoba memanggilnya secara langsung:

```java
pelanggan.buatLabel();
```

kode **tidak bisa dikompilasi**:

```
buatLabel() has private access in com.timposulabs.toko.Pelanggan
```

## 3️⃣ Buat Class Test

Buat `src/test/java/com/timposulabs/toko/PelangganReflectionTest.java`. Test akan ditambahkan pada materi berikutnya.

```java
package com.timposulabs.toko;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class PelangganReflectionTest {

    @Autowired
    private Pelanggan pelanggan;
}
```
