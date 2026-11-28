---
sidebar_position: 7
title: 'Keyword final'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menggunakan `final` pada variabel, method, dan class.
:::

## 📌 Pengertian

Makna `final` bergantung pada tempat ia dipakai.

| Dipakai pada | Akibat |
| --- | --- |
| Variabel | Tidak bisa diberi nilai ulang |
| Method | Tidak bisa di-override (untuk static method: tidak bisa disembunyikan) |
| Class | Tidak bisa diturunkan |

## 🧱 Final Attribute

Final instance attribute harus mendapat nilai tepat satu kali, misalnya saat deklarasi atau di setiap alur constructor.

```java
class Mahasiswa {
    private final String nim;

    Mahasiswa(String nim) {
        this.nim = nim;
    }

    String getNim() {
        return nim;
    }
}
```

## ⚠️ Final pada Referensi

`final` mengunci **referensinya**, bukan isi object yang ditunjuk.

```java
public class Main {
    public static void main(String[] args) {
        final int[] angka = {1, 2, 3};

        angka[0] = 100;          // boleh: isi array berubah
        // angka = new int[3];   // error: referensi tidak bisa diganti

        System.out.println(angka[0]);
    }
}
```

📌 Output:
```text
100
```

## 🔒 Final Method dan Class

```java
class Dasar {
    final void validasi() {
        System.out.println("Validasi");
    }
}

final class KodeUnik {}
```

`String` merupakan contoh class bawaan yang `final`.

## 🧊 Immutable Object

Object **immutable** tidak berubah keadaannya setelah dibuat. Langkah dasarnya: attribute `private final`, tidak ada setter, class tidak diturunkan, dan data yang bisa berubah tidak dibagikan langsung. Menandai attribute `final` saja belum tentu cukup.

```java
final class Titik {
    private final int x;
    private final int y;

    Titik(int x, int y) {
        this.x = x;
        this.y = y;
    }

    Titik geserX(int jarak) {
        return new Titik(x + jarak, y); // object baru
    }

    int getX() {
        return x;
    }
}
```

## Latihan

1. Buat class `Buku` dengan ISBN yang tidak bisa diubah.
2. Coba turunkan class `final`, lalu baca pesan errornya.

## 🎯 Ringkasan

`final` pada variabel mencegah pemberian nilai ulang, pada method mencegah overriding, dan pada class mencegah inheritance.
