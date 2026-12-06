---
sidebar_position: 5
title: 'Pengolahan Teks'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menyusun, menggabungkan, dan memecah teks dengan API yang tepat.
:::

Method dasar `String` sudah dibahas pada materi [String](/java/java-dasar/string). Di sini kita melengkapinya.

## 🧱 `StringBuilder`

`String` bersifat **immutable**, sedangkan `StringBuilder` dapat diubah. `StringBuilder` cocok untuk menyusun teks secara bertahap.

```java
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("Java");

        sb.append(" Library");
        System.out.println(sb);

        sb.insert(0, "Belajar ");
        System.out.println(sb);

        sb.replace(0, 7, "Latihan");
        System.out.println(sb);

        sb.delete(0, 8);
        System.out.println(sb);

        System.out.println(sb.reverse());
    }
}
```

📌 Output:

```text
Java Library
Belajar Java Library
Latihan Java Library
Java Library
yrarbiL avaJ
```

:::note
`StringBuilder` tidak *thread-safe*. `StringBuffer` memiliki method serupa yang tersinkronisasi, tetapi untuk teks yang hanya dipakai satu thread, `StringBuilder` adalah pilihan yang umum.
:::

## 🔗 Menggabungkan Teks

`String.join` menggabungkan teks dengan pemisah. `StringJoiner` menambahkan dukungan awalan dan akhiran.

```java
import java.util.List;
import java.util.StringJoiner;

public class Main {
    public static void main(String[] args) {
        List<String> buah = List.of("apel", "jeruk", "mangga");
        System.out.println(String.join(", ", buah));

        StringJoiner joiner = new StringJoiner(", ", "[", "]");
        joiner.setEmptyValue("(kosong)");
        System.out.println(joiner);

        buah.forEach(joiner::add);
        System.out.println(joiner);
    }
}
```

📌 Output:

```text
apel, jeruk, mangga
(kosong)
[apel, jeruk, mangga]
```

## ✂️ Memecah Teks

`split` menerima **regular expression**. Karakter seperti `.` dan `|` memiliki arti khusus, sehingga perlu di-*escape*.

```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        System.out.println(Arrays.toString("a,b,,c,,".split(",")));
        System.out.println(Arrays.toString("a,b,,c,,".split(",", -1)));
        System.out.println(Arrays.toString("192.168.1.1".split("\\.")));
        System.out.println("192.168.1.1".split(".").length);
    }
}
```

📌 Output:

```text
[a, b, , c]
[a, b, , c, , ]
[192, 168, 1, 1]
0
```

Perhatikan dua hal:

* Secara bawaan, teks kosong **di bagian akhir** dibuang. Batas `-1` mempertahankannya.
* `split(".")` menghasilkan array kosong, karena `.` cocok dengan karakter apa pun.

## 🧹 Method Teks Modern

```java
public class Main {
    public static void main(String[] args) {
        String teks = "  Java  ";

        System.out.println("[" + teks.strip() + "]");
        System.out.println("[" + teks.stripLeading() + "]");
        System.out.println("   ".isBlank());
        System.out.println("=".repeat(20));
        "satu\ndua\ntiga".lines().forEach(baris -> System.out.println("- " + baris));
    }
}
```

📌 Output:

```text
[Java]
[Java  ]
true
====================
- satu
- dua
- tiga
```

`strip()` tersedia sejak Java 11 dan mengikuti definisi *whitespace* Unicode, sedangkan `trim()` hanya membuang karakter dengan kode sampai spasi (U+0020).

## 📄 Text Block

**Text block** (Java 15) memudahkan penulisan teks beberapa baris. Indentasi yang sama pada semua baris akan dibuang.

```java
public class Main {
    public static void main(String[] args) {
        String json = """
                {
                  "nama": "%s",
                  "umur": %d
                }
                """.formatted("Budi", 20);

        System.out.print(json);
    }
}
```

📌 Output:

```text
{
  "nama": "Budi",
  "umur": 20
}
```

:::warning
Contoh di atas hanya memperlihatkan text block. Menyusun JSON dari input pengguna dengan format teks tidak aman, karena karakter seperti tanda kutip harus di-*escape*. Gunakan library JSON untuk data sungguhan.
:::

## ⚠️ Kesalahan Umum

* Menyambung `String` dengan `+=` berulang kali di dalam loop besar.
* Lupa bahwa method `String` mengembalikan teks baru.
* Memakai `split(".")` atau `split("|")` tanpa escape.

## Latihan

1. Susun tabel perkalian 1 sampai 5 menggunakan satu `StringBuilder`.
2. Ubah `"budi|santi|andi"` menjadi `"Budi, Santi, Andi"`.

## 🎯 Ringkasan

Gunakan `StringBuilder` untuk menyusun teks bertahap, `String.join` atau `StringJoiner` untuk menggabungkan, dan ingat bahwa `split` memakai regular expression.
