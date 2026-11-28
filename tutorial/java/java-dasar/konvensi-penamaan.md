---
sidebar_position: 10
title: "Konvensi Penamaan"
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memberi nama sesuai konvensi Java.
:::

**Konvensi penamaan** adalah kebiasaan yang disepakati dalam memberi nama. Compiler umumnya tidak mewajibkannya, tetapi kode yang mengikuti konvensi jauh lebih mudah dibaca.

| Yang diberi nama | Gaya | Contoh |
| --- | --- | --- |
| Class dan interface | *PascalCase* | `DataSiswa` |
| Variable dan method | *camelCase* | `namaLengkap`, `hitungRata` |
| Konstanta | *UPPER_SNAKE_CASE* | `NILAI_MAKSIMAL` |
| Package | huruf kecil semua | `com.contoh.sekolah` |

## Contoh

```java title=DataSiswa.java
public class DataSiswa {
    static final int NILAI_MAKSIMAL = 100;

    public static void main(String[] args) {
        String namaLengkap = "Budi Santoso";
        System.out.println(namaLengkap + " - " + NILAI_MAKSIMAL);
    }
}
```

## Tips

* Pilih nama yang menjelaskan isinya: `totalHarga` lebih jelas daripada `th`.
* Nama method biasanya diawali kata kerja, misalnya `cetakLaporan`.
* Nama variable `boolean` biasanya berbentuk pertanyaan, misalnya `isAktif` atau `sudahBayar`.
* Nama file harus sama dengan nama class `public` di dalamnya.

## Latihan

1. Perbaiki nama berikut agar sesuai konvensi: class `data_buku`, variable `Harga_Buku`, method `HitungTotal`.
2. Buat nama konstanta untuk batas maksimal peminjaman buku.

## Ringkasan

Gunakan *PascalCase* untuk class, *camelCase* untuk variable dan method, serta huruf besar untuk konstanta.
