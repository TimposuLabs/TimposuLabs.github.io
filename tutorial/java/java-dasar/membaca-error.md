---
sidebar_position: 31
title: "Membaca Pesan Error"
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membaca pesan error dan menemukan penyebabnya.
:::

Error adalah hal biasa saat memprogram. Yang penting adalah tahu cara membacanya.

## Tiga Jenis Masalah

| Jenis | Kapan diketahui | Contoh |
| --- | --- | --- |
| **Compile error** | Saat `javac` dijalankan | Lupa `;`, salah tipe data |
| **Runtime error** (*exception*) | Saat program berjalan | Indeks array di luar batas |
| **Logic error** | Hasilnya salah tanpa pesan error | Rumus yang keliru |

## Membaca Compile Error

Contoh kode yang salah:

```java title=Contoh.java
public class Contoh {
    public static void main(String[] args) {
        int angka = 10
        System.out.println(angka);
    }
}
```

Pesan yang muncul kurang lebih:

```text
Contoh.java:3: error: ';' expected
        int angka = 10
                      ^
1 error
```

* `Contoh.java:3` menunjukkan nama file dan nomor baris.
* `';' expected` menjelaskan masalahnya.
* Tanda `^` menunjukkan posisinya.

Jika ada banyak error, perbaiki dari yang **paling atas**, lalu compile ulang.

## Membaca Runtime Error

```text
Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3
	at Contoh.main(Contoh.java:4)
```

Perhatikan **jenis exception**, **pesannya**, dan **nomor baris** pada bagian `at`.

## Error yang Sering Muncul

| Pesan | Kemungkinan penyebab |
| --- | --- |
| `cannot find symbol` | Salah ketik nama, variabel di luar scope, atau lupa `import` |
| `incompatible types` | Tipe data tidak cocok |
| `might not have been initialized` | Variabel lokal belum diberi nilai |
| `NumberFormatException` | Teks bukan angka yang valid |
| `ArithmeticException: / by zero` | Pembagian bilangan bulat dengan nol |
| `NullPointerException` | Memakai referensi bernilai `null` |
| `ArrayIndexOutOfBoundsException` | Indeks di luar batas array |

## Mencari Logic Error

* Tampilkan nilai variabel dengan `println` pada titik penting.
* Uji dengan data kecil yang hasilnya sudah Anda ketahui.
* Gunakan *debugger* di IDE untuk menjalankan program baris demi baris.

## Latihan

1. Sengaja hapus satu tanda `}` dari program Anda, lalu baca pesan errornya.
2. Buat program yang membagi bilangan bulat dengan nol, lalu temukan nomor baris penyebabnya.

## Ringkasan

Baca jenis error, pesan, dan nomor barisnya sebelum mengubah kode.
