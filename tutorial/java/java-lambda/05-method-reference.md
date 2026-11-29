---
sidebar_position: 7
title: 'Method Reference'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai keempat jenis method reference.
:::

Method Reference berfungsi untuk mempersingkat gaya penulisan yang berasal dari isi lambda yang sudah ada.  Method reference hanya mengakses method lain atau mengakses method yang ada di parameter method lambda-nya. Jadi singkatnya method reference menyederhanakan gaya lambda yang sudah ada menjadi lebih sederhana.

Method reference dapat dipakai saat isi lambda **hanya memanggil satu method atau constructor** dengan argumen yang diteruskan apa adanya. Method yang dirujuk boleh berisi logika apa pun, termasuk kondisi, dan boleh tidak mengembalikan nilai. Contohnya `System.out::println` sebagai `Consumer`.

## Empat Jenis Method Reference

| Jenis | Bentuk | Setara dengan lambda |
| --- | --- | --- |
| Static method | `Integer::parseInt` | `s -> Integer.parseInt(s)` |
| Instance method dari object tertentu | `app::isUpperCase` | `s -> app.isUpperCase(s)` |
| Instance method dari sebuah tipe | `String::toUpperCase` | `s -> s.toUpperCase()` |
| Constructor | `ArrayList::new` | `() -> new ArrayList<>()` |

Perhatikan contoh ekspresi lambda di bawah ini:

```java
Predicate<String> predicate = (s) -> s.isBlank();
```

Dengan menggunakan ekspresi kode lambda di atas dapat disederhanakan dengan method reference menggunakan karakter `::` contohnya di bawah ini:

```java
Predicate<String> predicate = String::isBlank;
```

## Menggunakan Method Reference Static

Di sini kita akan mencoba menggunakan object lain sebagai type data dalam method reference pada ekspresi lambda. Di sini saya membuat sebuah class String utils sederhana yang akan melakukan pengecekan apakah karakter String lowercase atau tidak dengan menggunakan static method `isLowerCase`, jika semua karakter string lowercase maka akan mengembalikan true jika ada salah satu yang tidak lowercase maka akan mengembalikan false.

```java
class StringUtils {
    static boolean isLowerCase(String value) {
        for (var c : value.toCharArray()) {
            if (!Character.isLowerCase(c)) return false;
        }
        return true;
    }
}
```

Kita dapat menggunakan class `StringUtils` di atas dengan menggunakan lambda ekspresi seperti contoh di bawah ini:

```java
Predicate<String> predicate1 = (s) -> StringUtils.isLowerCase(s);
```

Jika menggunakan method reference maka dapat ditulis seperti di bawah ini:

```java
Predicate<String> predicate1 = StringUtils::isLowerCase;
```

:::info
📝 __Catatan__: Pada method reference seperti contoh di atas, kita tidak perlu menuliskan parameter pada `isLowerCase`. Compiler meneruskan parameter dari functional interface ke method tersebut, sehingga tipe parameternya harus **cocok** (*kompatibel*), tidak harus sama persis.
:::

Dengan menggunakan method reference maka kode ekspresi lambda menjadi lebih ringkas 👌.

## Menggunakan Method Reference Non Static

Pada method reference non static, kita dapat menggunakan keyword `this` jika method reference berada pada object yang sama, atau membuat object baru jika kita memanggil object yang lain.

### 1️⃣ Mengakses method reference menggunakan `this` untuk object yang sama

Misalnya terdapat method sederhana yang berada pada object yang sama, dengan fungsi method yang akan mengecek apakah karakter String adalah Uppercase:

```java
boolean isUpperCase(String value) {
    for (var c : value.toCharArray()) {
        if (!Character.isUpperCase(c)) return false;
    }
    return true;
}
```

Jika menggunakan method reference maka dapat ditulis seperti di bawah ini:

```java
// Predicate<String> predicate = (s) -> MethodReferenceApp.this.isUpperCase(s); // tanpa method reference
Predicate<String> predicate = this::isUpperCase;
```

Berikut contoh full code mengakses method reference jika berada pada object yang sama.

```java
class MethodReferenceApp {

    void toDo() {
        // Method Reference mengakses dalam object yang sama
        // Predicate<String> predicate = (s) -> MethodReferenceApp.this.isUpperCase(s);
        Predicate<String> predicate = this::isUpperCase;

        System.out.println(predicate.test("ucup"));
        System.out.println(predicate.test("UCUP"));
    }   

    boolean isUpperCase(String value) {
        for (var c : value.toCharArray()) {
            if (!Character.isUpperCase(c)) return false;
        }
        return true;
    }
}
```

### 2️⃣ Mengakses method reference untuk object

Pada contoh sebelumnya kita menggunakan `this` untuk mengakses method reference dalam object yang sama, nah bagaimana jika object berasal dari object lain, caranya cukup mendefinisikan object tersebut lebih dahulu:

```java
MethodReferenceApp app = new MethodReferenceApp(); // membuat object terlebih dahulu

// Predicate<String> predicate2 = (s) -> app.isUpperCase(s);
Predicate<String> predicate2 = app::isUpperCase;
```

## Instance Method dari Sebuah Tipe

Pada jenis ini, **parameter pertama lambda menjadi object** yang method-nya dipanggil. Jenis ini sering disebut *unbound method reference*. Contoh lambda yang hanya memanggil method milik parameternya:

Contoh:

```java
Function<String, String> toUpper = (String s) -> s.toUpperCase();
```

Atau lebih sederhananya:

```java
Function<String, String> toUpper = (s) -> s.toUpperCase();
```

Pada ekspresi lambda di atas dapat disederhanakan lagi dengan menggunakan method reference, karena pada parameter `String s` yang mana `s` adalah bertype data `String` yang memiliki method `toUpperCase()`, yang dimana parameternya `String` sama dengan `s`. Sehingga ekspresi lambda jika menggunakan method reference tidak perlu lagi menggunakan `s`:

```java
Function<String, String> toUpper = String::toUpperCase;
```

## Full Code 

Berikut contoh lengkap full code method reference:

```java
import java.util.function.Function;
import java.util.function.Predicate;

public class DemoLambdaMethodReference {
    public static void main(String[] args) {

        // Method reference untuk mempersingkat gaya penulisan yang berasal dari isi
        // lambda yang hanya mengakses method lain atau mengakses method yang ada di parameter
        // method lambda-nya. Jadi singkatnya method reference menyederhanakan gaya lambda yang sudah ada
    	// menjadi lebih sederhana.

        // Method reference dipakai saat isi lambda hanya memanggil satu method
        // atau constructor dengan argumen yang diteruskan apa adanya.
        //
        // Predicate<String> predicate = (s) -> s.isBlank();
        Predicate<String> predicate = String::isBlank;

        System.out.println(predicate.test("Budi"));

        // 1. Method reference method static
        // Predicate<String> predicate1 = (s) -> StringUtils.isLowerCase(s);
        Predicate<String> predicate1 = StringUtils::isLowerCase;

        System.out.println(predicate1.test("ucup"));
        System.out.println(predicate1.test("UCUP"));

        // 2. Method reference dalam object yang sama.
        new MethodReferenceApp().toDo();
        
        // 3. Method reference dengan object
        
        MethodReferenceApp app = new MethodReferenceApp(); // membuat object terlebih dahulu
        // Predicate<String> predicate2 = (s) -> app.isUpperCase(s);
        Predicate<String> predicate2 = app::isUpperCase;
        
        System.out.println(predicate2.test("ucup"));
        System.out.println(predicate2.test("UCUP"));
        
        // 4. Method reference instance method dari sebuah tipe.
        // Function<String, String> toUpper = (String s) -> s.toUpperCase(); // contoh method reference di parameter (String s)
        Function<String, String> toUpper = String::toUpperCase;
        
        System.out.println(toUpper.apply("yudi"));
    }
}

class StringUtils {
    static boolean isLowerCase(String value) {
        for (var c : value.toCharArray()) {
            if (!Character.isLowerCase(c)) return false;
        }
        return true;
    }
}

class MethodReferenceApp {

    void toDo() {
        // Method Reference mengakses dalam object yang sama
        // Predicate<String> predicate = (s) -> MethodReferenceApp.this.isUpperCase(s);
         Predicate<String> predicate = this::isUpperCase;

        System.out.println(predicate.test("ucup"));
        System.out.println(predicate.test("UCUP"));
    }

    boolean isUpperCase(String value) {
        for (var c : value.toCharArray()) {
            if (!Character.isUpperCase(c)) return false;
        }
        return true;
    }
}
```

📌 Output:

```text
false
true
false
false
true
false
true
YUDI
```

## Constructor Reference

`NamaClass::new` merujuk pada constructor. Constructor yang dipilih mengikuti parameter functional interface-nya.

```java
import java.util.ArrayList;
import java.util.List;
import java.util.function.BiFunction;
import java.util.function.Function;
import java.util.function.IntFunction;
import java.util.function.Supplier;

public class Main {
    record Buku(String judul, int tahun) {
        Buku(String judul) {
            this(judul, 2026);
        }
    }

    public static void main(String[] args) {
        Supplier<List<String>> buatList = ArrayList::new;   // () -> new ArrayList<>()
        Function<String, Buku> satu = Buku::new;            // constructor 1 parameter
        BiFunction<String, Integer, Buku> dua = Buku::new;  // constructor 2 parameter
        IntFunction<String[]> buatArray = String[]::new;    // n -> new String[n]

        List<String> data = buatList.get();
        data.add("Java");

        System.out.println(data);
        System.out.println(satu.apply("Lambda"));
        System.out.println(dua.apply("Generic", 2004));
        System.out.println(buatArray.apply(3).length);
    }
}
```

📌 Output:

```text
[Java]
Buku[judul=Lambda, tahun=2026]
Buku[judul=Generic, tahun=2004]
3
```

## `super::method`

Di dalam subclass, `super::namaMethod` merujuk pada implementasi milik superclass.

## Kapan Memakai Lambda?

Gunakan lambda jika argumen perlu diubah, urutannya diganti, atau ada lebih dari satu operasi. Contoh `x -> hitung(x, 10)` tidak dapat ditulis sebagai method reference tanpa method tambahan.

## Latihan

1. Ubah `s -> Integer.parseInt(s)` menjadi method reference.
2. Buat `Function<String, StringBuilder>` dengan constructor reference.

## Ringkasan

Method reference mempersingkat lambda yang hanya meneruskan argumen ke method atau constructor. Ada empat jenis: static, instance dari object, instance dari tipe, dan constructor.
