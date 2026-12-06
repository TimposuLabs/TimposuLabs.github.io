---
sidebar_position: 12
title: 'Random, SecureRandom, dan UUID'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memilih cara yang tepat untuk membuat angka acak dan ID unik.
:::

## 🎲 `Random`

Materi [Class Math](/java/java-dasar/class-math) sudah mengenalkan `Math.random()`. Class `java.util.Random` menyediakan lebih banyak method.

```java
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random acak = new Random();

        System.out.println(acak.nextInt(10));        // 0 sampai 9
        System.out.println(acak.nextInt(1, 7));      // 1 sampai 6
        System.out.println(acak.nextDouble());       // 0.0 sampai < 1.0
        System.out.println(acak.nextBoolean());
    }
}
```

📌 Contoh output (nilainya akan berbeda di komputer Anda):

```text
0
6
0.29686546184217855
true
```

Batas atas `nextInt` **tidak termasuk** dalam hasil. `nextInt(min, max)` tersedia mulai Java 17.

## 🌱 Seed

Dua object `Random` dengan **seed** sama akan menghasilkan urutan yang sama jika method yang dipanggil juga sama. Ini berguna untuk pengujian.

```java
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random a = new Random(42);
        Random b = new Random(42);

        for (int i = 0; i < 5; i++) {
            int x = a.nextInt(100);
            int y = b.nextInt(100);
            System.out.println(x + " " + y);
        }
    }
}
```

📌 Output:

```text
30 30
63 63
48 48
84 84
70 70
```

## 🧵 `ThreadLocalRandom`

Untuk program dengan banyak thread, `ThreadLocalRandom` menghindari perebutan satu generator bersama.

```java
import java.util.concurrent.ThreadLocalRandom;

public class Main {
    public static void main(String[] args) {
        int dadu = ThreadLocalRandom.current().nextInt(1, 7);
        System.out.println(dadu);
    }
}
```

📌 Contoh output (nilainya akan berbeda di komputer Anda):

```text
2
```

## 🔐 `SecureRandom`

Hasil `Random` dapat diperkirakan, sehingga **tidak boleh** dipakai untuk keamanan. Untuk token atau kode rahasia, gunakan `java.security.SecureRandom`.

```java
import java.security.SecureRandom;
import java.util.HexFormat;

public class Main {
    public static void main(String[] args) {
        SecureRandom aman = new SecureRandom();

        byte[] token = new byte[16];
        aman.nextBytes(token);
        System.out.println(HexFormat.of().formatHex(token));

        System.out.println(String.format("%06d", aman.nextInt(1_000_000)));
    }
}
```

📌 Contoh output (nilainya akan berbeda di komputer Anda):

```text
f68367d239dd86a5b13b4555742f1142
930817
```

:::note
Kode enam digit hanya memiliki satu juta kemungkinan. Sistem sungguhan juga perlu masa berlaku dan batas percobaan.
:::

## 🆔 `UUID`

**UUID** adalah ID sepanjang 128 bit. `UUID.randomUUID()` membuat UUID versi 4. Kemungkinan dua nilai acak sama sangat kecil, tetapi database tetap sebaiknya memakai *unique constraint*.

```java
import java.util.UUID;

public class Main {
    public static void main(String[] args) {
        UUID id = UUID.randomUUID();

        System.out.println(id);
        System.out.println(id.version());
        System.out.println(id.toString().length());
    }
}
```

📌 Contoh output (nilainya akan berbeda di komputer Anda):

```text
7ed2137e-3bd2-4dda-940c-af91b840eeed
4
36
```

`nameUUIDFromBytes` membuat UUID yang **selalu sama** untuk byte yang sama.

```java
import java.nio.charset.StandardCharsets;
import java.util.UUID;

public class Main {
    public static void main(String[] args) {
        byte[] data = "budi@example.com".getBytes(StandardCharsets.UTF_8);

        UUID a = UUID.nameUUIDFromBytes(data);
        UUID b = UUID.nameUUIDFromBytes(data);

        System.out.println(a);
        System.out.println(a.equals(b));
        System.out.println(a.version());
    }
}
```

📌 Output:

```text
63c7a0cf-69f5-369b-88cb-febc1dc4a2f0
true
3
```

## 🧭 Memilih

| Kebutuhan | Pilihan |
| --- | --- |
| Simulasi atau permainan sederhana | `Random` |
| Hasil yang dapat diulang saat pengujian | `Random` dengan seed |
| Angka acak di banyak thread, bukan untuk keamanan | `ThreadLocalRandom` |
| Token, kode rahasia, atau kunci | `SecureRandom` |
| ID unik | `UUID` |

## ⚠️ Kesalahan Umum

* Memakai `Random` untuk password atau token.
* Memberi seed tetap pada program yang hasilnya harus tidak terduga.
* Menganggap setiap UUID aman dijadikan rahasia. Pakai token khusus dari `SecureRandom` untuk kebutuhan keamanan.

## Latihan

1. Buat permainan tebak angka 1 sampai 100.
2. Buat password acak 12 karakter dengan `SecureRandom` dari daftar karakter pilihan Anda.

## 🎯 Ringkasan

Pilih generator sesuai tujuan: `Random` untuk kebutuhan umum, `SecureRandom` untuk keamanan, dan `UUID` untuk identitas unik.
