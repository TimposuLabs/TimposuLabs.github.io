---
sidebar_position: 5
title: 'Functional Interface'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memilih functional interface yang sesuai, termasuk membuatnya sendiri.
:::

Pada Java 8, fitur Lambda diperkenalkan dan juga menyediakan package baru yang bernama `java.util.function`, yang berisi banyak functional interface yang bisa digunakan dalam menggunakan lambda. Dengan menggunakan interface-interface tersebut, kita tidak perlu membuat sendiri functional interface secara manual.

Beberapa functional interface yang sering digunakan:

## Consumer

Functional interface `Consumer` biasa digunakan ketika butuh ekspresi lambda untuk menerima data.

Berikut class anonymous `Consumer`:

```java
Consumer<String> consumer = new Consumer<String>() {
    @Override
    public void accept(String value) {
        System.out.println(value);
    }
};
```

Jika menggunakan ekspresi lambda maka kode dapat disederhanakan seperti berikut:

```java
Consumer<String> consumer = (value) -> System.out.println(value);
```

## Function

`Function<T, R>`, digunakan untuk memasukkan Type (T) dan mengembalikan Result (R), dimana T adalah parameter-nya dan R adalah return value-nya.

Berikut class anonymous `Function`:

```java
Function<String, Integer> functionLength = new Function<String, Integer>() {
    @Override
    public Integer apply(String s) {
        return s.length();
    }
};
```

Jika menggunakan ekspresi lambda maka kode dapat disederhanakan seperti berikut:

```java
Function<String, Integer>  functionLength = (s) -> s.length();
```

## Predicate

`Predicate` adalah function yang akan mengembalikan nilai boolean menurut argumen yang dimasukkan, mengembalikan `true` jika input argumen yang dimasukkan sesuai dalam method test, dan `false` jika sebaliknya.

```java
Predicate<String> predicate = new Predicate<String>() {
    @Override
    public boolean test(String s) {
        return s.isBlank();
    }
};
```

## Supplier

`Supplier` function yang digunakan untuk mengembalikan result tanpa perlu mengirim parameter.

Berikut contoh class anonymous `Supplier`:

```java
Supplier<String> supplier = new Supplier<String>() {		
	@Override
	public String get() {
		return "Hallo Bro!!!!";
	}
};
```

Jika menggunakan ekspresi lambda maka kode dapat disederhanakan seperti berikut:

```java
Supplier<String> supplier = () -> "Hallo Bro!!!";
```

Berikut kode full contoh di atas:

```java
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.Supplier;

public class DemoLambdaFunctionalInterface {
    public static void main(String[] args) {

        // functional interface Consumer
        // biasa digunakan ketika butuh lambda untuk menerima data
        //
        //Consumer<String> consumer = new Consumer<String>() {
        //    @Override
        //    public void accept(String value) {
        //        System.out.println(value);
        //    }
        // };

        Consumer<String> consumer = (value) -> System.out.println(value);

        consumer.accept("Halo Bro!!!");

        // Function<T, R>, digunakan untuk memasukkan Type (T) dan mengembalikan Result (R)
        // dimana T adalah parameter-nya dan R adalah return value-nya.
        //
        // Function<String, Integer> functionLength = new Function<String, Integer>() {
        //    @Override
        //    public Integer apply(String s) {
        //        return s.length();
        //    }
        //  };

        Function<String, Integer>  functionLength = (s) -> s.length();
        System.out.println(functionLength.apply("Ucup"));

        // Predicate: function yang akan mengembalikan nilai boolean menurut argumen yang dimasukkan,
        // mengembalikan true jika input argumen yang dimasukkan sesuai dalam method test,
        // dan false jika sebaliknya.
        //
        // Predicate<String> predicate = new Predicate<String>() {
        //    @Override
        //    public boolean test(String s) {
        //        return s.isBlank();
        //   }
        // };

        Predicate<String> predicate = (s) -> s.isBlank();
        System.out.println(predicate.test(""));
        
        // Supplier: function yang digunakan untuk mengembalikan result tanpa perlu mengirim parameter
        // 
        // Supplier<String> supplier = new Supplier<String>() {		
		//	@Override
		//	public String get() {
		//		return "Hallo Bro!!!!";
		//	}
		// };
        
        Supplier<String> supplier = () -> "Hallo Bro!!!";
		
		System.out.println(supplier.get());
    }
}
```

📌 Output:

```text
Halo Bro!!!
4
true
Hallo Bro!!!
```

## Variasi Lain

| Interface | Method | Bentuk |
| --- | --- | --- |
| `BiFunction<T, U, R>` | `apply` | Dua input, satu hasil |
| `BiConsumer<T, U>` | `accept` | Dua input, tanpa hasil |
| `BiPredicate<T, U>` | `test` | Dua input, hasil `boolean` |
| `UnaryOperator<T>` | `apply` | Input dan hasil bertipe sama |
| `BinaryOperator<T>` | `apply` | Dua input dan hasil bertipe sama |
| `Runnable` (`java.lang`) | `run` | Tanpa input dan tanpa hasil |

```java
import java.util.function.BiConsumer;
import java.util.function.BiFunction;
import java.util.function.BiPredicate;
import java.util.function.BinaryOperator;
import java.util.function.UnaryOperator;

public class Main {
    public static void main(String[] args) {
        BiFunction<String, Integer, String> ulang = (teks, n) -> teks.repeat(n);
        BiConsumer<String, Integer> cetak = (nama, umur) -> System.out.println(nama + " " + umur);
        BiPredicate<String, Integer> lebihPanjang = (teks, n) -> teks.length() > n;
        UnaryOperator<String> besar = String::toUpperCase;
        BinaryOperator<Integer> tambah = Integer::sum;
        Runnable selesai = () -> System.out.println("Selesai");

        System.out.println(ulang.apply("ha", 3));
        cetak.accept("Ucup", 27);
        System.out.println(lebihPanjang.test("Java", 3));
        System.out.println(besar.apply("java"));
        System.out.println(tambah.apply(20, 5));
        selesai.run();
    }
}
```

📌 Output:

```text
hahaha
Ucup 27
true
JAVA
25
Selesai
```

## Versi Primitif

Generic tidak menerima tipe primitif, sehingga `Function<Integer, Integer>` melibatkan *boxing*. Tersedia versi khusus untuk primitif.

| Interface | Arti |
| --- | --- |
| `IntFunction<R>` | Menerima `int`, menghasilkan `R` |
| `ToIntFunction<T>` | Menerima `T`, menghasilkan `int` |
| `IntPredicate` | Menguji `int` |
| `IntUnaryOperator` | `int` menjadi `int` |
| `IntSupplier` | Menghasilkan `int` |

```java
import java.util.function.IntFunction;
import java.util.function.IntPredicate;
import java.util.function.IntUnaryOperator;
import java.util.function.ToIntFunction;

public class Main {
    public static void main(String[] args) {
        IntPredicate genap = n -> n % 2 == 0;
        IntUnaryOperator kuadrat = n -> n * n;
        ToIntFunction<String> panjang = String::length;
        IntFunction<String> bintang = "*"::repeat;

        System.out.println(genap.test(10));
        System.out.println(kuadrat.applyAsInt(9));
        System.out.println(panjang.applyAsInt("lambda"));
        System.out.println(bintang.apply(5));
    }
}
```

📌 Output:

```text
true
81
6
*****
```

## Functional Interface Sendiri

Buat interface sendiri jika bentuk yang dibutuhkan tidak tersedia, atau jika nama yang spesifik membuat kode lebih jelas. Contoh berikut menerima tiga input.

```java
public class Main {
    @FunctionalInterface
    interface TriFunction<A, B, C, R> {
        R apply(A a, B b, C c);
    }

    public static void main(String[] args) {
        TriFunction<Integer, Integer, Integer, Integer> volume = (p, l, t) -> p * l * t;
        TriFunction<String, String, String, String> gabung = (a, b, c) -> String.join("-", a, b, c);

        System.out.println(volume.apply(2, 3, 4));
        System.out.println(gabung.apply("a", "b", "c"));
    }
}
```

📌 Output:

```text
24
a-b-c
```

## Latihan

1. Buat `BiFunction` yang menghitung harga setelah diskon.
2. Ganti `Function<String, Integer>` untuk menghitung panjang teks dengan `ToIntFunction<String>`.

## Ringkasan

Package `java.util.function` menyediakan bentuk yang umum, termasuk versi dua input dan versi primitif.
