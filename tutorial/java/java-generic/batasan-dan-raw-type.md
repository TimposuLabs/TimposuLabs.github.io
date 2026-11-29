---
sidebar_position: 12
title: 'Batasan Generic dan Raw Type'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu mengenali batasan generic, serta menangani raw type dan unchecked warning.
:::

Sebagian besar batasan di bawah ini berkaitan dengan [Type Erasure](./02-generic-class.md#type-erasure).

## Ringkasan Batasan

| Tidak diperbolehkan | Alternatif |
| --- | --- |
| `List<int>` | `List<Integer>` |
| `new T()` | Terima `Supplier<T>` |
| `new T[10]` | Gunakan `List<T>`, atau terima `IntFunction<T[]>` |
| `data instanceof List<String>` | `data instanceof List<?>` |
| `static T nilai;` | Gunakan generic method, atau jadikan field milik instance |
| `class MyError<T> extends Exception` | Buat exception biasa |
| `catch (T e)` | Tangkap tipe exception yang konkret |
| Dua overload yang sama setelah erasure | Beri nama method berbeda |

## Tipe Primitif

```java
List<int> angka;      // ERROR
List<Integer> benar;  // gunakan wrapper class
```

## Membuat Object dan Array dari `T`

Compiler tidak tahu constructor milik `T`, sehingga `new T()` ditolak. Sebagai gantinya, pemanggil memberikan **cara membuatnya**.

```java
import java.util.Arrays;
import java.util.function.IntFunction;
import java.util.function.Supplier;

public class Main {
    static <T> T buat(Supplier<T> pembuat) {
        return pembuat.get();
    }

    static <T> T[] buatArray(IntFunction<T[]> pembuat, int ukuran) {
        return pembuat.apply(ukuran);
    }

    public static void main(String[] args) {
        StringBuilder teks = buat(StringBuilder::new);
        teks.append("dibuat lewat Supplier");

        String[] nama = buatArray(String[]::new, 3);

        System.out.println(teks);
        System.out.println(Arrays.toString(nama));
    }
}
```

📌 Output:

```text
dibuat lewat Supplier
[null, null, null]
```

## `instanceof`

Type argument tidak tersedia pada object saat runtime, sehingga tidak dapat diperiksa.

```java
if (data instanceof List<String>) { }  // ERROR jika data bertipe Object
if (data instanceof List<?>) { }       // boleh
```

Jika `data` sudah bertipe `Collection<String>`, pemeriksaan `data instanceof List<String>` diperbolehkan, karena type argument-nya sudah dipastikan compiler.

## Field `static`

Field `static` dipakai bersama oleh semua instance. `Kotak<String>` dan `Kotak<Integer>` memakai class yang sama, sehingga field static tidak dapat bertipe `T`.

```java
class Kotak<T> {
    static T bawaan;   // ERROR
    private T isi;     // boleh: milik instance
}
```

## Overload yang Bentrok

```java
void proses(List<String> data) { }
void proses(List<Integer> data) { }  // ERROR: erasure-nya sama-sama proses(List)
```

## Raw Type

**Raw type** adalah pemakaian class atau interface generic **tanpa type argument**, misalnya `List` alih-alih `List<String>`. Raw type tetap ada agar kode lama, yang ditulis sebelum Java 5, masih dapat digunakan.

Dengan raw type, sebagian pemeriksaan tipe tidak lagi dilakukan.

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    @SuppressWarnings({"rawtypes", "unchecked"}) // hanya untuk demonstrasi
    static void tambahTanpaTipe(List raw) {
        raw.add(100);
    }

    public static void main(String[] args) {
        List<String> nama = new ArrayList<>();
        nama.add("Ucup");

        tambahTanpaTipe(nama); // lolos compile

        System.out.println(nama.size());
        try {
            String kedua = nama.get(1);
            System.out.println(kedua);
        } catch (ClassCastException e) {
            System.out.println("ClassCastException saat membaca elemen kedua");
        }
    }
}
```

📌 Output:

```text
2
ClassCastException saat membaca elemen kedua
```

Error muncul saat **membaca**, jauh dari baris yang sebenarnya bermasalah. Kondisi ketika variabel bertipe generic merujuk pada data yang tidak sesuai dengan tipenya disebut **heap pollution**.

Gunakan `List<?>` jika tipenya memang tidak diketahui. Berbeda dari raw type, `List<?>` tetap diperiksa compiler.

## Unchecked Warning

Peringatan **unchecked** berarti compiler **tidak dapat menjamin** keamanan tipe pada baris tersebut. Untuk melihat detailnya, jalankan:

```bash
javac -Xlint:unchecked,rawtypes Main.java
```

Cara menanganinya:

1. **Perbaiki kodenya**, biasanya dengan melengkapi type argument.
2. Jika Anda **sudah memastikan** kodenya aman, gunakan `@SuppressWarnings("unchecked")`.
3. Letakkan anotasi pada cakupan **sekecil mungkin**, misalnya satu variabel atau satu method.
4. Beri komentar yang menjelaskan mengapa aman.

## `@SafeVarargs`

Parameter *varargs* dibuat sebagai array, sedangkan array dan generic tidak cocok digabungkan. Karena itu, varargs bertipe generic seperti `T...` menimbulkan peringatan *possible heap pollution*.

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    @SafeVarargs
    static <T> List<T> gabung(List<? extends T>... daftar) {
        List<T> hasil = new ArrayList<>();
        for (List<? extends T> bagian : daftar) { // array hanya dibaca
            hasil.addAll(bagian);
        }
        return hasil;
    }

    public static void main(String[] args) {
        List<String> hasil = gabung(List.of("a", "b"), List.of("c"));
        System.out.println(hasil);
    }
}
```

📌 Output:

```text
[a, b, c]
```

`@SafeVarargs` adalah **janji dari programmer**, bukan pemeriksaan otomatis. Gunakan hanya jika method:

* tidak menyimpan nilai apa pun ke array varargs; dan
* tidak membiarkan array tersebut diakses oleh kode lain yang tidak tepercaya, misalnya dengan mengembalikannya.

Anotasi ini hanya dapat dipakai pada constructor serta method yang `static`, `final`, atau `private`.

## Kesalahan Umum

* Memakai raw type karena lebih singkat.
* Memasang `@SuppressWarnings` pada seluruh class.
* Mengabaikan peringatan karena program masih bisa di-compile.

## Latihan

1. Compile contoh `Integer` pada bagian akhir materi [Generic Class](./02-generic-class.md) dengan `-Xlint:unchecked,rawtypes`. Peringatan apa yang muncul?
2. Perbaiki method `tambahTanpaTipe` agar kesalahannya sudah ditolak saat compile.

## Ringkasan

Banyak batasan generic berasal dari type erasure. Hindari raw type, perlakukan unchecked warning dengan serius, dan gunakan anotasi penekan peringatan hanya jika keamanannya sudah dipastikan.
