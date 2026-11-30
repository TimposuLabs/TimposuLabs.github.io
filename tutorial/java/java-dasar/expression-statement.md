---
sidebar_position: 16
title: "Expression vs Statement"
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membedakan expression, statement, dan block.
:::

Dua istilah ini sering muncul saat belajar Java. Memahaminya akan membantu Anda membaca kode dan pesan error.

## Apa Itu Expression?

**Expression** (ekspresi) adalah potongan kode yang **dievaluasi** dan umumnya **menghasilkan sebuah nilai**. Expression dapat tersusun dari nilai, variabel, operator, dan pemanggilan method.

| Expression | Hasil | Tipe hasil |
| --- | --- | --- |
| `10` | `10` | `int` |
| `5 + 3` | `8` | `int` |
| `10 > 5` | `true` | `boolean` |
| `"Halo " + "Java"` | `"Halo Java"` | `String` |
| `Math.max(3, 9)` | `9` | `int` |

:::note
Pemanggilan method `void`, misalnya `System.out.println("Halo")`, juga tergolong expression, tetapi **tidak menghasilkan nilai**. Karena itu, hasilnya tidak bisa disimpan ke variabel.
:::

## Apa Itu Statement?

**Statement** (pernyataan) adalah satu **perintah** yang dijalankan program. Banyak statement diakhiri dengan `;`, tetapi statement seperti `if` dan `for` dengan blok tidak memerlukannya.

| Jenis | Kegunaan | Contoh |
| --- | --- | --- |
| **Declaration statement** | Mendeklarasikan variabel | `int umur = 17;` |
| **Expression statement** | Expression tertentu yang dijadikan perintah | `umur++;` |
| **Control flow statement** | Mengatur alur program | `if`, `for`, `while`, `break` |

Secara resmi, Java menggolongkan deklarasi variabel lokal secara terpisah dari statement. Dalam pembelajaran, deklarasi umum disebut *declaration statement*.

## Melihat Keduanya dalam Satu Baris

```java
int total = 5 + 3;
```

| Bagian | Nama |
| --- | --- |
| `5` dan `3` | Expression |
| `5 + 3` | Expression yang menghasilkan `8` |
| `int total = 5 + 3;` | Declaration statement |

Jadi, sebuah statement dapat **berisi** satu atau beberapa expression.

## Expression Statement

Tidak semua expression boleh berdiri sendiri sebagai statement. Yang diperbolehkan adalah:

* assignment, misalnya `x = 10;` atau `x += 2;`
* increment dan decrement, misalnya `x++;` atau `--x;`
* pemanggilan method, misalnya `System.out.println(x);`
* pembuatan objek, misalnya `new StringBuilder();`

```java title=ContohStatement.java
public class ContohStatement {
    public static void main(String[] args) {
        int x = 0;

        x = 10;                 // assignment
        x++;                    // increment
        System.out.println(x);  // pemanggilan method

        // x + 5;               // error: not a statement
        // x > 5;               // error: not a statement
    }
}
```

Outputnya adalah `11`.

`x + 5` menghasilkan nilai, tetapi nilai itu tidak dipakai untuk apa pun, sehingga Java menolaknya. Perbaiki dengan menyimpan atau menampilkan hasilnya:

```java
int x = 11;

int hasil = x + 5;
System.out.println(x + 5); // Output: 16
```

## Assignment Juga Menghasilkan Nilai

Assignment adalah expression yang nilainya sama dengan nilai yang baru disimpan.

```java
int a;
int b;

a = b = 5;
System.out.println(a + " " + b); // Output: 5 5

boolean aktif = false;
System.out.println(aktif = true); // Output: true
```

:::warning
Hati-hati menukar `=` dengan `==` pada kondisi `boolean`. Kode `if (aktif = true)` tetap bisa di-compile, tetapi mengisi `aktif`, bukan membandingkannya. Cukup tulis `if (aktif)`.
:::

## Block

**Block** adalah kumpulan nol atau lebih statement di dalam `{ }`. Block dapat dipakai di tempat yang membutuhkan satu statement.

```java
int nilai = 80;

if (nilai >= 75) {
    System.out.println("Lulus");
    System.out.println("Selamat");
}
```

Pembahasan scope ada di materi [Blok Program](./09.blok-program.md).

## `if` Statement vs Ternary Expression

`if` adalah **statement**, sehingga tidak menghasilkan nilai. **Operator ternary** adalah **expression**, sehingga hasilnya bisa disimpan.

```java
int nilai = 80;

// if statement
String hasilIf;
if (nilai >= 75) {
    hasilIf = "Lulus";
} else {
    hasilIf = "Tidak Lulus";
}

// ternary expression
String hasilTernary = (nilai >= 75) ? "Lulus" : "Tidak Lulus";

System.out.println(hasilIf);      // Output: Lulus
System.out.println(hasilTernary); // Output: Lulus
```

## `switch`: Statement dan Expression

Sejak Java 14, `switch` bisa dipakai sebagai statement maupun expression.

```java
int hari = 6;

// switch statement: menjalankan perintah
switch (hari) {
    case 6, 7 -> System.out.println("Weekend");
    default -> System.out.println("Hari kerja");
}

// switch expression: menghasilkan nilai
String jenis = switch (hari) {
    case 6, 7 -> "Weekend";
    default -> "Hari kerja";
};

System.out.println(jenis); // Output: Weekend
```

Perhatikan `;` setelah `}` pada bentuk kedua. Tanda itu mengakhiri declaration statement. Detailnya ada di materi [Switch](./17.switch.md).

## Perbandingan

| Aspek | Expression | Statement |
| --- | --- | --- |
| Peran | Dievaluasi, umumnya menghasilkan nilai | Menjalankan perintah |
| Posisi | Bisa menjadi bagian dari expression atau statement | Menyusun isi method dan block |
| Titik koma | Tidak termasuk bagian expression | Dipakai oleh banyak jenis statement |
| Contoh | `a + b` | `int c = a + b;` |

## Kesalahan Umum

* Menulis expression tanpa memakai hasilnya, misalnya `a + b;`.
* Menyimpan hasil method `void` ke variabel.
* Lupa `;` setelah *switch expression* pada deklarasi variabel.

## Latihan

1. Pada baris `double luas = 3.14 * r * r;`, tandai expression dan statement-nya.
2. Manakah yang boleh berdiri sendiri: `i++`, `i + 1`, `i = 1`, `i == 1`? Buktikan dengan compile.
3. Ubah sebuah `if-else` yang mengisi satu variabel menjadi ternary expression.

## Ringkasan

* **Expression** dievaluasi dan umumnya menghasilkan nilai.
* **Statement** adalah perintah yang dijalankan.
* Statement dapat berisi expression, tetapi tidak semua expression boleh menjadi statement.
* **Block** mengelompokkan statement di dalam `{ }`.
