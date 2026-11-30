---
sidebar_position: 19
title: "Class Math"
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai method matematika bawaan.
:::

Class `Math` menyediakan method matematika yang bisa langsung dipakai tanpa `import`.

| Method | Kegunaan | Contoh | Hasil |
| --- | --- | --- | --- |
| `Math.abs(x)` | Nilai mutlak | `Math.abs(-5)` | `5` |
| `Math.max(a, b)` | Nilai terbesar | `Math.max(3, 9)` | `9` |
| `Math.min(a, b)` | Nilai terkecil | `Math.min(3, 9)` | `3` |
| `Math.pow(a, b)` | Pangkat | `Math.pow(2, 3)` | `8.0` |
| `Math.sqrt(x)` | Akar kuadrat | `Math.sqrt(25)` | `5.0` |
| `Math.round(x)` | Pembulatan terdekat | `Math.round(2.5)` | `3` |
| `Math.floor(x)` | Pembulatan ke bawah | `Math.floor(2.9)` | `2.0` |
| `Math.ceil(x)` | Pembulatan ke atas | `Math.ceil(2.1)` | `3.0` |

```java title=ContohMath.java
public class ContohMath {
    public static void main(String[] args) {
        double jariJari = 7;
        double luas = Math.PI * Math.pow(jariJari, 2);

        System.out.printf("Luas lingkaran: %.2f%n", luas);
    }
}
```

## Angka Acak

`Math.random()` menghasilkan nilai dari `0.0` sampai **sebelum** `1.0`.

```java
int dadu = (int) (Math.random() * 6) + 1; // 1 sampai 6
System.out.println(dadu);
```

## Latihan

1. Hitung sisi miring segitiga siku-siku dengan sisi 3 dan 4.
2. Buat angka acak dari 1 sampai 100.

## Ringkasan

`Math` berisi method siap pakai untuk perhitungan umum. Perhatikan tipe hasilnya, karena banyak method menghasilkan `double`.
