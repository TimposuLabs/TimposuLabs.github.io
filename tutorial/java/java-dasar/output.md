---
sidebar_position: 11
title: "Menampilkan Output"
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menampilkan output dengan format yang rapi.
:::

## `print` dan `println`

`println` menampilkan teks lalu pindah baris, sedangkan `print` tidak pindah baris.

```java title=ContohOutput.java
public class ContohOutput {
    public static void main(String[] args) {
        System.out.print("Halo ");
        System.out.print("Java");
        System.out.println("!");
        System.out.println("Baris baru");
    }
}
```

Output:

```text
Halo Java!
Baris baru
```

## `printf`

`printf` menampilkan teks dengan format tertentu.

| Format | Untuk | Contoh hasil |
| --- | --- | --- |
| `%s` | Teks | `Budi` |
| `%d` | Bilangan bulat | `17` |
| `%.2f` | Desimal dengan 2 angka di belakang koma | `87.50` |
| `%b` | Boolean | `true` |
| `%n` | Baris baru | |

```java
String nama = "Budi";
int umur = 17;
double nilai = 87.5;

System.out.printf("Nama: %s, umur: %d, nilai: %.2f%n", nama, umur, nilai);
```

Pemisah desimal (titik atau koma) pada `printf` mengikuti pengaturan *locale* komputer.

## Karakter Escape

| Kode | Hasil |
| --- | --- |
| `\n` | Baris baru |
| `\t` | Tab |
| `\"` | Tanda petik ganda |
| `\\` | Garis miring terbalik |

```java
System.out.println("Dia berkata \"Halo\"");
System.out.println("C:\\Java\\latihan");
```

## Kesalahan Umum

* Jenis format tidak cocok dengan datanya, misalnya `%d` untuk `double`. Program gagal saat dijalankan.
* Menulis `\` tunggal pada path Windows. Gunakan `\\`.

## Latihan

1. Tampilkan biodata Anda dalam tiga baris dengan satu perintah `println` menggunakan `\n`.
2. Tampilkan nama barang dan harganya dengan dua angka desimal menggunakan `printf`.

## Ringkasan

Gunakan `println` untuk output sederhana, dan `printf` jika membutuhkan format.
