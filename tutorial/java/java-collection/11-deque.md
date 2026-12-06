---
sidebar_position: 13
title: 'Java Deque'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai `Deque` sebagai antrian maupun tumpukan.
:::

Interface `Deque` singkatan dari double ended queue, artinya queue yang bisa beroperasi dari depan atau belakang
`Deque` dapat dipakai sebagai antrian **FIFO** maupun tumpukan **LIFO** (*Last In First Out*). Hasilnya ditentukan oleh **pasangan method** yang dipakai.
| Perilaku | Memasukkan | Mengambil |
| --- | --- | --- |
| Antrian (FIFO) | `offerLast` | `pollFirst` |
| Tumpukan (LIFO) | `push` | `pop` |

`push` menambahkan data di **depan**, dan `pop` mengambil dari **depan**. Untuk melihat data teratas tanpa menghapusnya, gunakan `peek`.

Contoh:

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        // Antrian: yang pertama masuk, pertama keluar
        Deque<String> antrian = new ArrayDeque<>();
        antrian.offerLast("Surabaya");
        antrian.offerLast("Mataram");
        antrian.offerLast("Solo");

        System.out.println("FIFO:");
        for (String kota = antrian.pollFirst(); kota != null; kota = antrian.pollFirst()) {
            System.out.println(kota);
        }

        // Tumpukan: yang terakhir masuk, pertama keluar
        Deque<String> tumpukan = new ArrayDeque<>();
        tumpukan.push("Surabaya");
        tumpukan.push("Mataram");
        tumpukan.push("Solo");

        System.out.println("LIFO:");
        System.out.println("Teratas: " + tumpukan.peek());
        while (!tumpukan.isEmpty()) {
            System.out.println(tumpukan.pop());
        }
    }
}
```

📌 Output:

```text
FIFO:
Surabaya
Mataram
Solo
LIFO:
Teratas: Solo
Solo
Mataram
Surabaya
```

`pop()` pada deque kosong melempar `NoSuchElementException`, sedangkan `pollFirst()` mengembalikan `null`.

## Latihan

1. Periksa apakah tanda kurung pada sebuah teks berpasangan, menggunakan `Deque` sebagai stack.
2. Apa hasilnya jika data dimasukkan dengan `offerFirst` lalu diambil dengan `pollLast`?

## Ringkasan

Pada `Deque`, perilaku FIFO atau LIFO ditentukan oleh pasangan method. `ArrayDeque` adalah pilihan yang umum untuk keduanya.
