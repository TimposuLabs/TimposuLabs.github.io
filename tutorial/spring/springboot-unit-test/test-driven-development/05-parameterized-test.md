---
sidebar_position: 5
title: 'Parameterized Test'
---

Sejauh ini setiap aturan hanya diuji dengan satu angka. Bagaimana jika ingin menguji banyak angka sekaligus?

Menulis satu method untuk tiap angka jelas berulang. Memakai `for` di dalam satu test juga kurang baik, karena test **berhenti pada kegagalan pertama** dan laporannya hanya satu baris.

**Parameterized test** menjalankan satu method test **berkali-kali** dengan data berbeda, dan setiap data dilaporkan secara terpisah.

## 📌 Sumber Data

| Anotasi | Sumber data |
| --- | --- |
| `@ValueSource` | Array nilai sederhana, satu parameter |
| `@CsvSource` | Baris data berformat CSV yang ditulis di kode |
| `@CsvFileSource` | File CSV (dibahas pada [materi berikutnya](/spring/springboot-unit-test/test-driven-development/parameterized-csv-file)) |
| `@EnumSource` | Konstanta enum |
| `@MethodSource` | Method buatan sendiri |

:::info
Fitur ini berada pada modul `junit-jupiter-params`, yang sudah termasuk dalam dependency `junit-jupiter`.
:::

Buat class baru bernama `FizzBuzzParameterTest`.

## 1️⃣ `@CsvSource`

Ganti `@Test` dengan `@ParameterizedTest`. Setiap baris data mengisi parameter method secara berurutan:

```java
@ParameterizedTest(name = "angka={0}, hasil={1}")
@CsvSource({
        "1, 1",
        "2, 2",
        "3, Fizz",
        "4, 4",
        "5, Buzz",
        "6, Fizz",
        "15, FizzBuzz"
})
void sesuaiTabel(int angka, String hasil) {
    assertEquals(hasil, FizzBuzz.compute(angka));
}
```

JUnit menjalankan method ini 7 kali. Pada atribut `name`, `{0}` diganti dengan parameter pertama, dan `{1}` dengan parameter kedua. Teks `"15"` pun otomatis dikonversi menjadi `int`.

## 2️⃣ `@ValueSource`

Cocok jika hanya satu nilai yang berubah:

```java
@ParameterizedTest(name = "{0} menghasilkan Fizz")
@ValueSource(ints = {3, 6, 9, 12})
void kelipatanTiga(int angka) {
    assertEquals("Fizz", FizzBuzz.compute(angka));
}
```

## 3️⃣ `@MethodSource`

Cocok jika data perlu dibuat dengan kode:

```java
@ParameterizedTest
@MethodSource("kelipatanLimaBelas")
void kelipatanTigaDanLima(int angka, String hasil) {
    assertEquals(hasil, FizzBuzz.compute(angka));
}

static Stream<Arguments> kelipatanLimaBelas() {
    return Stream.of(15, 30, 45).map(angka -> Arguments.of(angka, "FizzBuzz"));
}
```

## 📦 Import

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.stream.Stream;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.MethodSource;
import org.junit.jupiter.params.provider.ValueSource;
```

:::warning
Tulis **hasil yang diharapkan** sebagai data. Jangan menghitungnya di dalam test dengan rumus yang sama seperti kode aplikasi, karena jika rumusnya salah, test ikut salah dan tetap lulus.
:::
