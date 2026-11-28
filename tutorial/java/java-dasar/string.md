---
sidebar_position: 17
title: "String"
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu mengolah dan membandingkan teks.
:::

**String** adalah tipe data untuk menyimpan teks. `String` merupakan **reference type**, bukan tipe primitive.

```java
String nama = "Budi";
```

## Method yang Sering Dipakai

```java title=ContohString.java
public class ContohString {
    public static void main(String[] args) {
        String teks = "  Belajar Java  ";
        String bersih = teks.strip();

        System.out.println(bersih);                  // Belajar Java
        System.out.println(bersih.length());         // 12
        System.out.println(bersih.charAt(0));        // B
        System.out.println(bersih.toUpperCase());    // BELAJAR JAVA
        System.out.println(bersih.contains("Java")); // true
        System.out.println(bersih.indexOf("Java"));  // 8
        System.out.println(bersih.substring(0, 7));  // Belajar
        System.out.println(bersih.replace("Java", "Kotlin")); // Belajar Kotlin
    }
}
```

Beberapa method lain: `isEmpty()`, `isBlank()`, `startsWith()`, `endsWith()`, `split()`, dan `toLowerCase()`.

## String Bersifat Immutable

Isi objek `String` **tidak bisa diubah**. Method seperti `toUpperCase()` menghasilkan nilai baru, sehingga hasilnya perlu disimpan.

```java
String kota = "bandung";

kota.toUpperCase();
System.out.println(kota); // bandung

kota = kota.toUpperCase();
System.out.println(kota); // BANDUNG
```

## Membandingkan String: `equals` vs `==`

* `equals()` membandingkan **isi** teks.
* `==` pada reference type memeriksa apakah keduanya merujuk ke **objek yang sama**.

```java
String a = "java";
String b = new String("java");

System.out.println(a == b);      // false
System.out.println(a.equals(b)); // true

System.out.println("JAVA".equalsIgnoreCase(a)); // true
```

:::warning
Untuk membandingkan isi `String`, gunakan `equals()` atau `equalsIgnoreCase()`, bukan `==`.
:::

## Menggabungkan Teks dengan `StringBuilder`

Operator `+` cukup untuk penggabungan sederhana. Jika teks disusun berulang kali di dalam perulangan, `StringBuilder` lebih efisien. Perulangan dibahas lebih lanjut pada materi [For Loop](./18.for-loop.md).

```java
StringBuilder builder = new StringBuilder();

for (int i = 1; i <= 3; i++) {
    builder.append("Data ").append(i).append("; ");
}

System.out.println(builder.toString()); // Data 1; Data 2; Data 3;
```

## Kesalahan Umum

* Membandingkan isi teks dengan `==`.
* Lupa menyimpan hasil method seperti `replace()`.
* Mengakses indeks di luar teks dengan `charAt()`, sehingga muncul error saat program berjalan.
* Memanggil method pada `String` bernilai `null`, sehingga muncul `NullPointerException`.

## Latihan

1. Simpan nama lengkap Anda, lalu tampilkan jumlah karakter dan versi huruf besarnya.
2. Periksa apakah sebuah alamat email mengandung karakter `@`.
3. Buat teks `1-2-3-4-5` menggunakan `StringBuilder`.

## Ringkasan

`String` menyimpan teks dan bersifat immutable. Bandingkan isinya dengan `equals()`.
