---
sidebar_position: 3
title: 'Siklus Red-Green pada FizzBuzz'
---

Sekarang setiap aturan FizzBuzz dikerjakan satu per satu: **test dulu, baru kode**.

## 🔁 Siklus 1: Habis Dibagi 3

### 🔴 Red

Ganti `fail()` dengan assertion yang sebenarnya, dan ubah import `fail` menjadi:

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
```

```java
@Test
@Order(1)
@DisplayName("Habis dibagi 3")
void habisDibagiTiga() {
    assertEquals("Fizz", FizzBuzz.compute(3), "Harus mengembalikan Fizz");
}
```

Class `FizzBuzz` belum ada, sehingga kode tidak bisa dikompilasi. Buat class tersebut di `src/main/java/com/timposulabs/tdd` (**bukan** di folder test), dengan isi seminimal mungkin:

```java
package com.timposulabs.tdd;

public class FizzBuzz {

    public static String compute(int angka) {
        return null;
    }
}
```

Jalankan test:

```
Harus mengembalikan Fizz ==> expected: <Fizz> but was: <null>
```

Test gagal dengan alasan yang tepat.

### 🟢 Green

Gunakan operator **modulus** (`%`). Jika `angka % 3 == 0`, berarti angka habis dibagi 3:

```java
public static String compute(int angka) {
    if (angka % 3 == 0) {
        return "Fizz";
    }
    return null;
}
```

Jalankan lagi, dan test lulus ✅.

## 🔁 Siklus 2: Habis Dibagi 5

### 🔴 Red

```java
@Test
@Order(2)
@DisplayName("Habis dibagi 5")
void habisDibagiLima() {
    assertEquals("Buzz", FizzBuzz.compute(5), "Harus mengembalikan Buzz");
}
```

```
Harus mengembalikan Buzz ==> expected: <Buzz> but was: <null>
```

### 🟢 Green

Tambahkan di bawah pengecekan angka 3:

```java
if (angka % 5 == 0) {
    return "Buzz";
}
```

Kedua test lulus ✅.

## 🔁 Siklus 3: Habis Dibagi 3 dan 5

### 🔴 Red

```java
@Test
@Order(3)
@DisplayName("Habis dibagi 3 dan 5")
void habisDibagiTigaDanLima() {
    assertEquals("FizzBuzz", FizzBuzz.compute(15), "Harus mengembalikan FizzBuzz");
}
```

```
Harus mengembalikan FizzBuzz ==> expected: <FizzBuzz> but was: <Fizz>
```

Angka 15 sudah "ditangkap" oleh pengecekan angka 3.

### 🟢 Green

Kondisi yang **paling spesifik** harus diperiksa **paling atas**:

```java
public static String compute(int angka) {
    if (angka % 3 == 0 && angka % 5 == 0) {
        return "FizzBuzz";
    }
    if (angka % 3 == 0) {
        return "Fizz";
    }
    if (angka % 5 == 0) {
        return "Buzz";
    }
    return null;
}
```

## 🔁 Siklus 4: Angka Lainnya

### 🔴 Red

```java
@Test
@Order(4)
@DisplayName("Tidak habis dibagi 3 maupun 5")
void angkaBiasa() {
    assertEquals("1", FizzBuzz.compute(1), "Harus mengembalikan 1");
}
```

```
Harus mengembalikan 1 ==> expected: <1> but was: <null>
```

### 🟢 Green

Ganti `return null;` di bagian akhir method:

```java
return String.valueOf(angka);
```

Sekarang **keempat test lulus** ✅, dan semua aturan FizzBuzz sudah terpenuhi.

:::tip
Perhatikan bahwa kita tidak langsung menulis solusi lengkap. Setiap baris kode baru ditulis karena ada test gagal yang memintanya.
:::
