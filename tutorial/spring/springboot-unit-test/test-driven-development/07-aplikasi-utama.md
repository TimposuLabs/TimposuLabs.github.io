---
sidebar_position: 7
title: 'Aplikasi Utama FizzBuzz'
---

Logika FizzBuzz sudah teruji, tetapi soal awalnya meminta **program yang mencetak hasil untuk angka 1 sampai 100**. Program tersebut belum ada.

## 1️⃣ Pastikan Semua Test Hijau

```bash
mvn clean test
```

## 2️⃣ Buat Class `FizzBuzzApp`

Buat di `src/main/java/com/timposulabs/tdd`:

```java
package com.timposulabs.tdd;

public class FizzBuzzApp {

    public static void main(String[] args) {
        for (int angka = 1; angka <= 100; angka++) {
            System.out.println(FizzBuzz.compute(angka));
        }
    }
}
```

Class ini hanya mengatur perulangan dan output. Seluruh aturan tetap berada di `FizzBuzz.compute()`, yang sudah diuji.

## 3️⃣ Jalankan

Klik tombol ▶️ di IDE, atau lewat terminal:

```bash
mvn compile
java -cp target/classes com.timposulabs.tdd.FizzBuzzApp
```

Awal output (satu hasil per baris, di sini diringkas):

```
1
2
Fizz
4
Buzz
...
FizzBuzz
...
```

## 🎉 Rangkuman

| Materi | Yang dipelajari |
| --- | --- |
| Siklus TDD | 🔴 Red → 🟢 Green → 🔵 Refactor, lalu diulang |
| Test lebih dulu | Setiap kode baru ditulis untuk memenuhi sebuah test |
| Refactoring | Implementasi boleh diganti selama test tetap hijau |
| Parameterized test | Satu method test untuk banyak data, termasuk dari file CSV |

:::tip
**Latihan TDD**: tambahkan aturan baru, misalnya angka yang habis dibagi 7 menghasilkan `Bazz`. Mulailah dari test yang gagal, dan tentukan juga hasil untuk angka seperti 21 dan 35 **sebelum** menulis kode.
:::
