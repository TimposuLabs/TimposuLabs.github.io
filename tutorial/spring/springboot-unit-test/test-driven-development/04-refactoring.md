---
sidebar_position: 4
title: 'Refactoring'
---

**Refactoring** berarti memperbaiki struktur kode **tanpa mengubah perilakunya**. Pada TDD, tahap ini dilakukan setelah test hijau.

## 🤔 Apa yang Bisa Diperbaiki?

Pada implementasi sebelumnya, pengecekan `angka % 3` dan `angka % 5` ditulis dua kali. Kondisi gabungan untuk `FizzBuzz` juga harus diletakkan paling atas. Jika urutannya tertukar, hasilnya salah.

## ✨ Solusi Alternatif

Daripada memeriksa kondisi gabungan secara khusus, susun hasilnya **sedikit demi sedikit** dengan `StringBuilder`:

```java
package com.timposulabs.tdd;

public class FizzBuzz {

    public static String compute(int angka) {
        StringBuilder hasil = new StringBuilder();

        if (angka % 3 == 0) {
            hasil.append("Fizz");
        }
        if (angka % 5 == 0) {
            hasil.append("Buzz");
        }

        return hasil.isEmpty() ? String.valueOf(angka) : hasil.toString();
    }
}
```

Untuk angka 15, kedua kondisi terpenuhi sehingga `Fizz` dan `Buzz` tergabung menjadi `FizzBuzz` dengan sendirinya.

## ✅ Jalankan Test Lagi

**Tanpa mengubah test sama sekali**, jalankan:

```bash
mvn test -Dtest=FizzBuzzTest
```

```
Tests run: 4, Failures: 0, Errors: 0, Skipped: 0
```

Implementasi sudah diganti, tetapi keempat perilaku yang diuji tetap sama. Inilah fungsi test sebagai **jaring pengaman**.

## 📌 Tips Refactoring

* Lakukan hanya saat **semua test hijau**.
* Ubah sedikit demi sedikit, lalu jalankan test setiap kali selesai.
* Jangan menambah fitur sambil refactor. Fitur baru dimulai lagi dari tahap 🔴 **Red**.
* Kode test juga boleh dirapikan. Contohnya ada pada materi berikutnya.
