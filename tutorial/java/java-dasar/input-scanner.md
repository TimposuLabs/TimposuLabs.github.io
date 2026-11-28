---
sidebar_position: 18
title: "Input dengan Scanner"
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membaca input dari pengguna.
:::

Agar program bisa menerima data dari pengguna, kita dapat memakai class `Scanner` dari package `java.util`.

## Langkah Dasar

```java title=InputNama.java
import java.util.Scanner;

public class InputNama {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        System.out.print("Nama Anda: ");
        String nama = input.nextLine();

        System.out.println("Halo " + nama);
    }
}
```

1. `import java.util.Scanner;` mengimpor class `Scanner`.
2. `new Scanner(System.in)` membuat pembaca input dari keyboard.
3. `nextLine()` membaca satu baris teks.

## Method Pembaca

| Method | Membaca |
| --- | --- |
| `nextLine()` | Satu baris penuh |
| `next()` | Satu kata |
| `nextInt()` | Bilangan bulat |
| `nextDouble()` | Bilangan desimal |
| `nextBoolean()` | `true` atau `false` |

`nextDouble()` mengikuti *locale* komputer, sehingga pemisah desimal yang diterima bisa berupa titik atau koma.

## Masalah `nextInt()` lalu `nextLine()`

`nextInt()` membaca angkanya saja dan **tidak** membaca sisa baris, termasuk tombol Enter. Akibatnya, `nextLine()` berikutnya langsung menerima teks kosong.

Cara yang konsisten untuk pemula adalah selalu membaca dengan `nextLine()`, lalu mengonversinya.

```java title=InputBiodata.java
import java.util.Scanner;

public class InputBiodata {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        System.out.print("Umur: ");
        int umur = Integer.parseInt(input.nextLine());

        System.out.print("Nama: ");
        String nama = input.nextLine();

        System.out.println(nama + " berumur " + umur + " tahun");
    }
}
```

## Kesalahan Umum

* Lupa menulis `import java.util.Scanner;`.
* Pengguna mengetik huruf saat program meminta angka. `Integer.parseInt` akan menghasilkan `NumberFormatException`.
* Membuat banyak objek `Scanner` untuk `System.in`. Cukup buat satu, lalu pakai berulang kali.

## Latihan

1. Minta panjang dan lebar, lalu tampilkan luas persegi panjang.
2. Minta nama dan tahun lahir, lalu tampilkan perkiraan umur.

## Ringkasan

Gunakan satu objek `Scanner`. Baca teks dengan `nextLine()`, lalu konversi jika membutuhkan angka.
