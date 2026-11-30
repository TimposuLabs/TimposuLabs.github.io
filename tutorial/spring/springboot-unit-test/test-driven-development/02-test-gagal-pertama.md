---
sidebar_position: 2
title: 'Persiapan dan Test Gagal Pertama'
---

Kita melanjutkan project `belajar-testing` dari materi [JUnit Review](/spring/springboot-unit-test/junit-review/membuat-project). Dependency `junit-jupiter` yang sudah ada tetap dipakai.

## 1️⃣ Buat Package

Buat package `com.timposulabs.tdd` di **dua tempat**:

```
src
├── main/java/com/timposulabs/tdd     <- kode aplikasi
└── test/java/com/timposulabs/tdd     <- kode test
```

## 2️⃣ Buat Class Test

Pada TDD, file pertama yang dibuat adalah **test**, bukan class `FizzBuzz`. Buat `FizzBuzzTest.java` di folder test:

```java
package com.timposulabs.tdd;

import static org.junit.jupiter.api.Assertions.fail;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;

// Aturan FizzBuzz:
// habis dibagi 3        -> Fizz
// habis dibagi 5        -> Buzz
// habis dibagi 3 dan 5  -> FizzBuzz
// selain itu            -> angka itu sendiri
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
class FizzBuzzTest {

    @Test
    @Order(1)
    @DisplayName("Habis dibagi 3")
    void habisDibagiTiga() {
        fail("Belum diimplementasikan");
    }
}
```

* `fail()` membuat test **langsung gagal**. Ini berguna sebagai penanda awal sebelum test diisi.
* `@Order` dipakai agar laporan tampil sesuai urutan aturan. Antar test tetap **tidak boleh saling bergantung**.

## 3️⃣ Jalankan

```bash
mvn test -Dtest=FizzBuzzTest
```

Test akan **gagal** dengan pesan `Belum diimplementasikan`. Ini memang yang diharapkan. Kerangka test sudah terpasang dan bisa dijalankan, sehingga kita siap masuk ke siklus TDD.
