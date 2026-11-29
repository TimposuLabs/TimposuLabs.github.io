---
sidebar_position: 6
title: 'Regular Expression'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu mencocokkan, mencari, dan mengganti teks dengan `Pattern` dan `Matcher`.
:::

## 📌 Pengertian

**Regular expression** (*regex*) adalah pola untuk mencocokkan teks. Di Java, class utamanya ada di package `java.util.regex`:

* **`Pattern`**: pola yang sudah di-*compile*.
* **`Matcher`**: mesin yang mencocokkan pola dengan sebuah teks.

## 🔤 Sintaks Dasar

| Pola | Arti |
| --- | --- |
| `.` | Satu karakter apa pun (secara bawaan kecuali baris baru) |
| `\d` | Digit |
| `\w` | Huruf, digit, atau `_` |
| `\s` | Whitespace |
| `[abc]` | Salah satu dari `a`, `b`, atau `c` |
| `[a-z]` | Satu huruf `a` sampai `z` |
| `[^0-9]` | Satu karakter selain `0` sampai `9` |
| `*` | Nol atau lebih |
| `+` | Satu atau lebih |
| `?` | Nol atau satu |
| `{2,4}` | Dua sampai empat kali |
| `^` dan `$` | Awal dan akhir teks (atau baris, pada mode `MULTILINE`) |

Di dalam `String` Java, backslash ditulis dua kali: pola `\d` ditulis `"\\d"`.

## ✅ Mencocokkan Seluruh Teks

`matches()` bernilai `true` hanya jika **seluruh teks** cocok dengan pola.

```java
import java.util.regex.Pattern;

public class Main {
    private static final Pattern USERNAME = Pattern.compile("[a-z][a-z0-9_]{3,11}");

    public static void main(String[] args) {
        String[] contoh = {"budi_99", "9budi", "ab", "Budi123", "santi"};

        for (String teks : contoh) {
            System.out.println(teks + " -> " + USERNAME.matcher(teks).matches());
        }
    }
}
```

📌 Output:

```text
budi_99 -> true
9budi -> false
ab -> false
Budi123 -> false
santi -> true
```

Pola tersebut berarti: diawali huruf kecil, lalu 3 sampai 11 karakter berupa huruf kecil, angka, atau garis bawah.

## 🔍 Mencari Bagian Teks

`find()` mencari kecocokan berikutnya di dalam teks. `group()` mengambil teks yang cocok.

```java
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
    public static void main(String[] args) {
        String teks = "Pesanan A12 berisi 3 buku dan 15 pena";
        Matcher m = Pattern.compile("\\d+").matcher(teks);

        while (m.find()) {
            System.out.println(m.group() + " pada indeks " + m.start());
        }
    }
}
```

📌 Output:

```text
12 pada indeks 9
3 pada indeks 19
15 pada indeks 30
```

## 🧩 Group dan Named Group

Tanda kurung membuat **group**. Group dapat diberi nama dengan `(?<nama>...)`.

```java
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
    public static void main(String[] args) {
        Pattern pola = Pattern.compile("(?<kode>[A-Z]{3})-(?<tahun>\\d{4})-(?<nomor>\\d+)");
        Matcher m = pola.matcher("INV-2026-0042");

        if (m.matches()) {
            System.out.println("Kode : " + m.group("kode"));
            System.out.println("Tahun: " + m.group("tahun"));
            System.out.println("Nomor: " + m.group(3));
        }
    }
}
```

📌 Output:

```text
Kode : INV
Tahun: 2026
Nomor: 0042
```

## 🔁 Mengganti Teks

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Java    itu     seru".replaceAll("\\s+", " "));
        System.out.println("0812-3456-7890".replaceAll("\\D", ""));
        System.out.println("2026-11-29".replaceAll("(\\d{4})-(\\d{2})-(\\d{2})", "$3/$2/$1"));
    }
}
```

📌 Output:

```text
Java itu seru
081234567890
29/11/2026
```

`$1`, `$2`, dan `$3` merujuk pada group sesuai urutannya.

:::tip
Jika ingin mencari teks apa adanya, gunakan `Pattern.quote(teks)` agar karakter khususnya tidak dianggap bagian dari pola. `String.replace` juga bekerja dengan teks biasa, bukan regex.
:::

## ⚠️ Kesalahan Umum

* Memakai `matches()` saat sebenarnya ingin mencari sebagian teks. Untuk itu gunakan `find()`.
* Meng-*compile* pola yang sama berulang kali di dalam loop. Simpan `Pattern` sebagai konstanta.
* Memanggil `group()` tanpa memastikan `find()` atau `matches()` bernilai `true`.
* Menulis pola dengan pengulangan bersarang seperti `(a+)+` untuk input dari luar. Pola semacam ini dapat membuat pencocokan sangat lambat.
* Menganggap regex bisa memastikan alamat email benar-benar ada. Regex hanya memeriksa bentuk teks.

## Latihan

1. Buat pola untuk memeriksa kode pos yang terdiri dari lima digit.
2. Ambil semua *hashtag* dari sebuah kalimat.

## 🎯 Ringkasan

Gunakan `matches()` untuk memeriksa seluruh teks, `find()` untuk mencari, group untuk mengambil bagian tertentu, dan simpan `Pattern` yang sering dipakai.
