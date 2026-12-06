---
sidebar_position: 10
title: 'Lambda pada Optional'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai `Optional` untuk menangani nilai yang mungkin tidak ada.
:::

Di Java 8, java menyediakan sebuah class baru bernama `Optional` class yang berada di package `java.util`. Class ini digunakan sebagai wrapper untuk value yang bisa bernilai null. Optional didesain agar kita lebih mudah ketika beroperasi dengan object yang bisa null. Karena `NullPointerException` adalah salah satu hal yang sering sekali ditemui oleh Programmer Java.

:::info
📑 Baca Juga: [Tips menangani NullPointerException dengan Java Optional](/blog/java-optional)
:::

### Cara Tradisional

Pada cara tradisional yang biasa dilakukan para programmer Java dengan melakukan validasi manual menggunakan kondisi `if`:

```java
String message = null; // misalnya hasil pencarian yang tidak ditemukan

if (message != null) {
    String messageUpper = message.toUpperCase();
    System.out.println(messageUpper);
}
```

Jika method seperti `message.toUpperCase()` dipanggil tanpa pemeriksaan saat `message` bernilai `null`, program akan menimbulkan `NullPointerException`.

### Menggunakan `Optional` class

`Optional` membuat kemungkinan "tidak ada nilai" terlihat jelas, dan menyediakan method untuk menanganinya. Namun, `Optional` **bukan jaminan** program bebas dari `NullPointerException`. Contohnya, `Optional.of(null)` melempar `NullPointerException`, dan `get()` pada Optional kosong melempar `NoSuchElementException`.

```java
Optional<String> optionalName = Optional.ofNullable(message);  // melakukan validasi message null atau tidak
Optional<String> optionalNameUpper = optionalName.map((value) -> value.toUpperCase()); // mengubah data string menjadi uppercase
optionalNameUpper.ifPresent(value -> System.out.println(value)); // jika data ada maka di cetak
```

Kelihatan memang lebih repot tapi sebenarnya aliran programnya bisa dibuat lebih sederhana seperti berikut:

```java
Optional.ofNullable(message)
        .map(String::toUpperCase)
//                .ifPresent(System.out::println); //satu kondisi
        .ifPresentOrElse(
                value -> System.out.println(value),
                () -> System.out.println("Data message kosong")
        );
```

Berikut contoh menggunakan Lambda expression pada Optional Class:

```java
import java.util.Optional;

public class DemoLambdaOptionalClass {
    public static void main(String[] args) {
        sayHello("Hallo Bro!!!"); // menggunakan lambda
        sayHelloLambdaSimple("Masuk Pak Eko"); // menggunakan lambda yang lebih simple
    }

    static void sayHello(String message) {
        // menggunakan if check null
//        if (message != null) {
//            String messageUpper = message.toUpperCase();
//            System.out.println(messageUpper);
//        }

        // menggunakan optional lambda
        Optional<String> optionalName = Optional.ofNullable(message);
//        Optional<String> optionalNameUpper = optionalName.map(new Function<String, String>() {
//            @Override
//            public String apply(String value) {
//                return value.toUpperCase();
//            }
//        });
        Optional<String> optionalNameUpper = optionalName.map((value) -> value.toUpperCase());

//        optionalNameUpper.ifPresent(new Consumer<String>() {
//            @Override
//            public void accept(String value) {
//                System.out.println(value);
//            }
//        });
        optionalNameUpper.ifPresent(value -> System.out.println(value));
    }

    private static void sayHelloLambdaSimple(String message) {
        Optional.ofNullable(message)
                .map(String::toUpperCase)
//                .ifPresent(System.out::println); //satu kondisi
                .ifPresentOrElse(
                        value -> System.out.println(value),
                        () -> System.out.println("OKE DEH")
                );
    }

}
```

📌 Output:

```text
HALLO BRO!!!
MASUK PAK EKO
```


Method `ifPresentOrElse` tersedia sejak **Java 9**. Rangkaian `map` seperti ini mirip dengan operasi pada [Java Stream](/java/java-stream).

## Membuat `Optional`

| Method | Kegunaan |
| --- | --- |
| `Optional.of(nilai)` | Nilai pasti tidak `null` |
| `Optional.ofNullable(nilai)` | Nilai boleh `null` |
| `Optional.empty()` | Tidak ada nilai |

```java
import java.util.NoSuchElementException;
import java.util.Optional;

public class Main {
    public static void main(String[] args) {
        try {
            Optional.of(null);
        } catch (NullPointerException e) {
            System.out.println("of(null): NullPointerException");
        }

        try {
            Optional.empty().get();
        } catch (NoSuchElementException e) {
            System.out.println("get() kosong: " + e.getMessage());
        }

        System.out.println(Optional.ofNullable(null));
    }
}
```

📌 Output:

```text
of(null): NullPointerException
get() kosong: No value present
Optional.empty
```

## Mengambil Nilai

| Method | Jika kosong |
| --- | --- |
| `orElse(nilai)` | Mengembalikan nilai pengganti |
| `orElseGet(supplier)` | Menjalankan supplier |
| `orElseThrow()` | Melempar `NoSuchElementException` |
| `orElseThrow(supplier)` | Melempar exception dari supplier |

### `orElse` vs `orElseGet`

Argumen `orElse` **selalu dievaluasi**, walaupun Optional berisi. Ini sama dengan *eager parameter* pada materi [Lazy Parameter](./07-lambda-lazy-parameter.md). `orElseGet` hanya menjalankan supplier saat Optional kosong.

```java
import java.util.Optional;

public class Main {
    public static void main(String[] args) {
        Optional<String> nama = Optional.of("Ucup");

        System.out.println(nama.orElse(buatBawaan("orElse")));
        System.out.println(nama.orElseGet(() -> buatBawaan("orElseGet")));
    }

    static String buatBawaan(String sumber) {
        System.out.println(sumber + ": membuat nilai bawaan");
        return "Tamu";
    }
}
```

📌 Output:

```text
orElse: membuat nilai bawaan
Ucup
Ucup
```

## `filter`, `map`, dan `flatMap`

* `filter` mempertahankan nilai hanya jika memenuhi syarat.
* `map` mengubah nilai. Jika function mengembalikan `null`, hasilnya Optional kosong.
* `flatMap` dipakai jika function sudah mengembalikan `Optional`, agar tidak menjadi Optional bertingkat.

```java
import java.util.Map;
import java.util.Optional;

public class Main {
    private static final Map<String, String> EMAIL = Map.of("ucup", "ucup@example.com");

    static Optional<String> cariEmail(String user) {
        return Optional.ofNullable(EMAIL.get(user));
    }

    public static void main(String[] args) {
        for (String user : new String[] {"ucup", "ade"}) {
            String domain = Optional.of(user)
                    .filter(u -> !u.isBlank())
                    .flatMap(Main::cariEmail)
                    .map(email -> email.substring(email.indexOf('@') + 1))
                    .orElse("(tidak ada)");

            System.out.println(user + " -> " + domain);
        }
    }
}
```

📌 Output:

```text
ucup -> example.com
ade -> (tidak ada)
```

## Kapan Tidak Memakai `Optional`?

`Optional` terutama dirancang sebagai **tipe return** yang mungkin tidak memiliki hasil. Hindari memakainya sebagai field atau parameter tanpa alasan kuat. Untuk collection tanpa isi, kembalikan collection kosong. Jangan pernah mengembalikan `null` dari method bertipe `Optional`.

## Latihan

1. Buat method yang mengembalikan `Optional<Integer>` dari teks yang mungkin bukan angka.
2. Ganti pemakaian `isPresent()` dan `get()` dengan `map` dan `orElse`.

## Ringkasan

`Optional` memperjelas kemungkinan nilai kosong. Pilih `orElseGet` jika nilai penggantinya perlu dihitung, dan hindari `get()` tanpa kepastian.

## Baca Juga

* [Tips menangani NullPointerException dengan Java Optional](/blog/java-optional)
