---
sidebar_position: 30
title: "Package dan Import"
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memahami package dan `import`.
:::

**Package** digunakan untuk mengelompokkan class, mirip folder untuk mengelompokkan file.

## Menggunakan `import`

```java title=ContohImport.java
import java.util.Arrays;
import java.util.Scanner;

public class ContohImport {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        System.out.print("Masukkan kata dipisah spasi: ");

        String[] kata = input.nextLine().split(" ");
        Arrays.sort(kata);

        System.out.println(Arrays.toString(kata));
    }
}
```

Class dari package `java.lang`, seperti `String`, `Math`, dan `System`, otomatis tersedia tanpa `import`.

## Membuat Package

Deklarasi `package` ditulis di baris paling atas, sebelum `import`. Struktur folder sebaiknya sama dengan nama package.

```text
src/
└── com/
    └── contoh/
        └── Utama.java
```

```java title=Utama.java
package com.contoh;

public class Utama {
    public static void main(String[] args) {
        System.out.println("Halo dari package");
    }
}
```

Compile dan jalankan dari folder `src`:

```bash
javac com/contoh/Utama.java
java com.contoh.Utama
```

## Latihan

1. Pindahkan salah satu program Anda ke package `belajar.dasar`, lalu jalankan.
2. Sebutkan dua class yang bisa dipakai tanpa `import`.

## Ringkasan

Package mengelompokkan class, sedangkan `import` membuat class dari package lain bisa dipakai dengan nama pendek.
