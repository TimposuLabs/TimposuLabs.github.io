---
sidebar_position: 1
title: 'Apa itu Lambda Expression?'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menjelaskan apa itu lambda dan syarat interface yang dapat dipakai.
:::

## Apa itu Lambda Expression

Lambda berasal dari lambda calculus, yang mengacu pada anonymous function (function tanpa nama). Tapi, di Java, function/method tidak bisa berdiri sendiri. Jadi kemungkinan pada prakteknya, lambda di Java dan di bahasa pemrograman lain akan berbeda. 

Sebelum Java SE 8 dirilis, yang biasa dilakukan programmer adalah menggunakan class anonim. Java 8 membawa fitur **ekspresi lambda**, yaitu cara yang lebih ringkas untuk membuat implementasi interface yang hanya memiliki satu method abstract.

Nah, dengan Lambda kita tidak perlu menulis code class anonim secara utuh. Selain itu, dalam banyak kasus, berkat penambahan lambda ke bahasa pemrograman Java, kita tidak memerlukan class anonim lagi.

## Anonymous Class

Anonymous class adalah class tanpa nama yang dideklarasikan sekaligus dibuat object-nya. Untuk interface dengan satu method abstract, lambda sering dapat **menggantikan** anonymous class. Namun, keduanya **tidak sama persis**. Contohnya, `this` di dalam lambda menunjuk object di sekitarnya, sedangkan `this` di dalam anonymous class menunjuk object anonymous class itu sendiri. Lambda juga tidak dapat memiliki field. Perbedaannya dibahas pada materi [Variable Capture dan Scope](./variable-capture-dan-scope.md).

## Syarat Lambda

* Tipe tujuannya berupa **interface**.
* Interface tersebut memiliki **tepat satu method abstract**. Interface seperti ini disebut **functional interface**. Method `default` dan `static` boleh lebih dari satu.
* Minimal menggunakan **Java 8**.

Method abstract yang sama dengan method publik milik `Object`, misalnya `equals`, tidak ikut dihitung.

## Apakah `@FunctionalInterface` Wajib?

**Tidak.** Anotasi `@FunctionalInterface` bersifat **opsional**. Manfaatnya, compiler akan memastikan interface tersebut memenuhi syarat. Jika seseorang menambahkan method abstract kedua, kesalahan langsung terlihat pada interface-nya.

```java
public class Main {
    interface Sapaan {                 // tanpa @FunctionalInterface
        void sapa();

        default void pamit() {         // default method diperbolehkan
            System.out.println("Sampai jumpa");
        }
    }

    public static void main(String[] args) {
        Sapaan s = () -> System.out.println("Halo");
        s.sapa();
        s.pamit();
    }
}
```

📌 Output:

```text
Halo
Sampai jumpa
```

## Latihan

1. Tambahkan method abstract kedua pada `Sapaan`, lalu baca pesan compiler-nya.
2. Ulangi percobaan tersebut setelah menambahkan `@FunctionalInterface`.

## Ringkasan

Lambda membuat implementasi functional interface, yaitu interface dengan tepat satu method abstract. `@FunctionalInterface` opsional, tetapi disarankan untuk interface yang memang dibuat bagi lambda.
