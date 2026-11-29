---
sidebar_position: 7
title: 'BigInteger dan BigDecimal'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai `BigInteger` untuk bilangan bulat besar dan `BigDecimal` untuk perhitungan desimal yang presisi.
:::

## 🧨 Masalah pada Tipe Primitif

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(0.1 + 0.2);
        System.out.println(1.0 - 0.9);
        System.out.println(Integer.MAX_VALUE + 1);
    }
}
```

📌 Output:

```text
0.30000000000000004
0.09999999999999998
-2147483648
```

* `double` memakai pecahan **biner**, sehingga banyak pecahan desimal tidak dapat disimpan persis.
* `int` memiliki batas. Saat terlampaui, nilainya berputar (**overflow**) tanpa pesan error. Method seperti `Math.addExact` akan melempar exception saat itu terjadi.

Class pada package `java.math` mengatasi kedua keterbatasan tersebut.

## 🔢 `BigInteger`

`BigInteger` menyimpan bilangan bulat yang jauh melampaui batas `long`. Ukurannya dibatasi oleh memori dan batas implementasi.

```java
import java.math.BigInteger;

public class Main {
    public static void main(String[] args) {
        BigInteger faktorial = BigInteger.ONE;
        for (int i = 1; i <= 30; i++) {
            faktorial = faktorial.multiply(BigInteger.valueOf(i));
        }
        System.out.println("30! = " + faktorial);
        System.out.println(BigInteger.TWO.pow(100));
    }
}
```

📌 Output:

```text
30! = 265252859812191058636308480000000
1267650600228229401496703205376
```

Operator `+`, `-`, `*`, dan `/` tidak dapat dipakai. Gunakan method `add`, `subtract`, `multiply`, dan `divide`.

## 💰 `BigDecimal`

`BigDecimal` cocok untuk perhitungan yang menuntut ketelitian desimal, misalnya **uang**. Buat nilainya dari **`String`**.

```java
import java.math.BigDecimal;

public class Main {
    public static void main(String[] args) {
        System.out.println(new BigDecimal(0.1));
        System.out.println(new BigDecimal("0.1"));
        System.out.println(BigDecimal.valueOf(0.1));

        BigDecimal a = new BigDecimal("0.1");
        BigDecimal b = new BigDecimal("0.2");
        System.out.println(a.add(b));
    }
}
```

📌 Output:

```text
0.1000000000000000055511151231257827021181583404541015625
0.1
0.1
0.3
```

`new BigDecimal(0.1)` menyalin nilai biner `double` apa adanya, lengkap dengan selisihnya.

## ➗ Pembagian dan Pembulatan

Pembagian yang hasil desimalnya tidak pernah berhenti akan melempar `ArithmeticException`, kecuali kita menentukan cara membulatkannya.

```java
import java.math.BigDecimal;
import java.math.RoundingMode;

public class Main {
    public static void main(String[] args) {
        BigDecimal sepuluh = new BigDecimal("10");
        BigDecimal tiga = new BigDecimal("3");

        try {
            sepuluh.divide(tiga);
        } catch (ArithmeticException e) {
            System.out.println(e.getMessage());
        }

        System.out.println(sepuluh.divide(tiga, 2, RoundingMode.HALF_UP));
        System.out.println(new BigDecimal("2.345").setScale(2, RoundingMode.HALF_UP));
        System.out.println(new BigDecimal("2.345").setScale(2, RoundingMode.HALF_EVEN));
    }
}
```

📌 Output:

```text
Non-terminating decimal expansion; no exact representable decimal result.
3.33
2.35
2.34
```

| `RoundingMode` | Perilaku |
| --- | --- |
| `HALF_UP` | Ke nilai terdekat; jika tepat di tengah, menjauhi nol |
| `HALF_EVEN` | Ke nilai terdekat; jika tepat di tengah, ke digit genap |
| `DOWN` | Ke arah nol |
| `UP` | Menjauhi nol |

Aturan pembulatan untuk transaksi mengikuti ketentuan bisnis yang berlaku.

## ⚖️ Membandingkan Nilai

```java
import java.math.BigDecimal;

public class Main {
    public static void main(String[] args) {
        BigDecimal a = new BigDecimal("2.0");
        BigDecimal b = new BigDecimal("2.00");

        System.out.println(a.equals(b));
        System.out.println(a.compareTo(b) == 0);
    }
}
```

📌 Output:

```text
false
true
```

`equals()` ikut membandingkan **scale** (jumlah angka di belakang koma). Untuk membandingkan **nilai**, gunakan `compareTo()`.

## 🧾 Contoh: Total Belanja

```java
import java.math.BigDecimal;
import java.math.RoundingMode;

public class Main {
    public static void main(String[] args) {
        BigDecimal harga = new BigDecimal("19999.99");
        BigDecimal jumlah = BigDecimal.valueOf(3);
        BigDecimal tarifPajak = new BigDecimal("0.11"); // contoh tarif

        BigDecimal subtotal = harga.multiply(jumlah);
        BigDecimal pajak = subtotal.multiply(tarifPajak).setScale(2, RoundingMode.HALF_UP);
        BigDecimal total = subtotal.add(pajak);

        System.out.println("Subtotal: " + subtotal);
        System.out.println("Pajak   : " + pajak);
        System.out.println("Total   : " + total);
    }
}
```

📌 Output:

```text
Subtotal: 59999.97
Pajak   : 6600.00
Total   : 66599.97
```

## ⚠️ Kesalahan Umum

* Lupa menyimpan hasil operasi. `BigDecimal` dan `BigInteger` bersifat **immutable**.
* Membuat `BigDecimal` dengan `new BigDecimal(double)`.
* Memanggil `divide` tanpa aturan pembulatan.
* Membandingkan nilai dengan `equals()`.

## Latihan

1. Hitung 50 faktorial.
2. Bagi tagihan `100000` untuk 3 orang. Pastikan jumlah ketiga bagiannya tetap `100000`.

## 🎯 Ringkasan

Gunakan `BigInteger` untuk bilangan bulat sangat besar. Untuk perhitungan desimal presisi, gunakan `BigDecimal` dari `String`, tentukan pembulatannya, dan bandingkan dengan `compareTo()`.
