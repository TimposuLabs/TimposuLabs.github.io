---
sidebar_position: 4
title: 'Variable Capture dan Scope'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai variabel dari luar lambda dan memahami perbedaan *scope* lambda dengan anonymous class.
:::

## Memakai Variabel dari Luar

Lambda dapat membaca variabel yang berada di sekitarnya. Hal ini disebut **variable capture**.

```java
public class Main {
    interface Sapaan {
        String sapa(String nama);
    }

    public static void main(String[] args) {
        String salam = "Halo";

        Sapaan sapaan = nama -> salam + ", " + nama;

        System.out.println(sapaan.sapa("Ucup"));
    }
}
```

📌 Output:

```text
Halo, Ucup
```

## Aturan *Effectively Final*

**Variabel lokal** yang dipakai di dalam lambda harus `final` atau **effectively final**, yaitu tidak pernah diubah setelah diberi nilai.

```java
int jumlah = 1;
jumlah++; // jumlah diubah, sehingga tidak effectively final

Runnable cetak = () -> System.out.println(jumlah); // ERROR
```

Compiler menolak kode tersebut dengan pesan:

```text
local variables referenced from a lambda expression must be final or effectively final
```

Lambda juga **tidak boleh mengubah** variabel lokal dari luar:

```java
int total = 0;
List.of(1, 2, 3).forEach(n -> total += n); // ERROR
```

Jika membutuhkan satu nilai baru, salin ke variabel lain yang tidak diubah, atau buat lambda yang **mengembalikan** hasil.

```java
import java.util.List;

public class Main {
    public static void main(String[] args) {
        int batas = 5;
        batas = batas + 5;

        final int batasAkhir = batas; // salinan yang tidak diubah

        List<Integer> angka = List.of(4, 12, 8, 20);
        int total = angka.stream().mapToInt(Integer::intValue).sum();

        angka.forEach(n -> {
            if (n > batasAkhir) {
                System.out.println(n);
            }
        });
        System.out.println("Total: " + total);
    }
}
```

📌 Output:

```text
12
20
Total: 44
```

## Field dan Isi Object

Aturan *effectively final* berlaku untuk **variabel lokal** (termasuk parameter), bukan field. Isi object juga tetap dapat diubah, selama variabelnya tidak menunjuk object lain.

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    private static int hitungan = 0;

    public static void main(String[] args) {
        List<String> catatan = new ArrayList<>();

        Runnable aksi = () -> {
            hitungan++;                      // field boleh diubah
            catatan.add("jalan " + hitungan); // isi list boleh diubah
        };

        aksi.run();
        aksi.run();

        System.out.println(hitungan);
        System.out.println(catatan);
    }
}
```

📌 Output:

```text
2
[jalan 1, jalan 2]
```

:::warning
Diperbolehkan compiler tidak berarti selalu aman. Mengubah field atau collection dari lambda yang dijalankan banyak thread memerlukan sinkronisasi atau [Concurrent Collection](/java/java-collection/concurrent-collection).
:::

## `this` dan Scope

Lambda **tidak membuat scope `this` yang baru**. Di dalam lambda, `this` menunjuk object di sekitarnya. Pada anonymous class, `this` menunjuk object anonymous class itu sendiri.

```java
public class Main {
    private final String nama = "object luar";

    void uji() {
        Runnable anonim = new Runnable() {
            private final String nama = "anonymous class";

            @Override
            public void run() {
                System.out.println(this.nama);
            }
        };

        Runnable lambda = () -> System.out.println(this.nama);

        anonim.run();
        lambda.run();
    }

    public static void main(String[] args) {
        new Main().uji();
    }
}
```

📌 Output:

```text
anonymous class
object luar
```

Karena berbagi scope, parameter lambda juga **tidak boleh bernama sama** dengan variabel lokal di sekitarnya.

```java
String nama = "Ade";
Function<String, Integer> panjang = nama -> nama.length(); // ERROR: nama sudah dipakai
```

## Lambda vs Anonymous Class

| Aspek | Lambda | Anonymous class |
| --- | --- | --- |
| Dapat dipakai untuk | Functional interface | Interface apa pun, abstract class, atau class biasa |
| Banyak method | Tidak | Ya |
| Field sendiri | Tidak | Ya |
| `this` | Object di sekitarnya | Object anonymous class |
| Variabel bernama sama dengan variabel lokal luar | Tidak boleh | Boleh, di dalam method-nya |

## Latihan

1. Buat lambda yang menambahkan awalan dari variabel lokal ke sebuah teks.
2. Perbaiki contoh `forEach` yang mengubah `total` agar bisa di-compile.

## Ringkasan

Lambda dapat membaca variabel lokal yang *effectively final*. `this` di dalam lambda menunjuk object di sekitarnya, berbeda dengan anonymous class.
