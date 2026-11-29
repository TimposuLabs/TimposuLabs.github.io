---
sidebar_position: 28
title: 'Concurrent Collection'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu mengenali collection yang dirancang untuk dipakai banyak thread.
:::

## Mengapa Diperlukan?

Collection seperti `ArrayList` dan `HashMap` **tidak thread-safe**. Jika beberapa thread mengubahnya tanpa sinkronisasi, hasilnya tidak dapat diandalkan. Package `java.util.concurrent` menyediakan collection untuk kebutuhan tersebut.

| Class atau interface | Cocok untuk |
| --- | --- |
| `ConcurrentHashMap` | Map yang dibaca dan diubah banyak thread |
| `CopyOnWriteArrayList` | Data yang **sering dibaca** dan **jarang diubah** |
| `BlockingQueue` | Mengirim pekerjaan antarthread |

Pembahasan thread secara mendalam berada di luar seri ini.

## `ConcurrentHashMap`

Empat tugas berikut menambah penghitung yang sama secara bersamaan.

```java
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class Main {
    public static void main(String[] args) {
        var hitung = new ConcurrentHashMap<String, Integer>();

        try (ExecutorService executor = Executors.newFixedThreadPool(4)) {
            for (int t = 0; t < 4; t++) {
                executor.submit(() -> {
                    for (int i = 0; i < 1000; i++) {
                        hitung.merge("klik", 1, Integer::sum);
                    }
                });
            }
        } // menunggu semua tugas selesai (Java 19+)

        System.out.println(hitung.get("klik"));
    }
}
```

📌 Output:

```text
4000
```

`merge` pada `ConcurrentHashMap` berjalan secara **atomic**. Sebaliknya, gabungan `get` lalu `put` bukan satu operasi atomic, sehingga penambahan dapat saling menimpa walaupun map-nya concurrent.

`ConcurrentHashMap` tidak menerima key maupun value `null`.

## `CopyOnWriteArrayList`

Setiap perubahan membuat **salinan** array di baliknya. Iterator melihat isi pada saat iterator dibuat, sehingga tidak melempar `ConcurrentModificationException`.

```java
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

public class Main {
    public static void main(String[] args) {
        var data = new CopyOnWriteArrayList<>(List.of("A", "B"));

        for (String item : data) {
            data.add(item + "-salinan");
        }

        System.out.println(data);
    }
}
```

📌 Output:

```text
[A, B, A-salinan, B-salinan]
```

Karena setiap perubahan menyalin data, collection ini mahal untuk data yang sering diubah.

## `BlockingQueue`

`put` menunggu jika antrian penuh, dan `take` menunggu jika antrian kosong. Pola ini disebut **producer-consumer**.

```java
import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.BlockingQueue;

public class Main {
    private static final String SELESAI = "SELESAI";

    public static void main(String[] args) throws InterruptedException {
        BlockingQueue<String> antrian = new ArrayBlockingQueue<>(2);

        Thread pekerja = new Thread(() -> {
            try {
                String tugas;
                while (!(tugas = antrian.take()).equals(SELESAI)) {
                    System.out.println("Memproses " + tugas);
                }
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });
        pekerja.start();

        for (String tugas : new String[] {"pesanan-1", "pesanan-2", "pesanan-3"}) {
            antrian.put(tugas);
        }
        antrian.put(SELESAI);
        pekerja.join();
    }
}
```

📌 Output:

```text
Memproses pesanan-1
Memproses pesanan-2
Memproses pesanan-3
```

## `Collections.synchronizedList`

`Collections.synchronizedList` membungkus list agar setiap method-nya tersinkronisasi. Namun, **iterasi** tetap harus disinkronkan sendiri.

```java
List<String> data = Collections.synchronizedList(new ArrayList<>());

synchronized (data) {
    for (String item : data) {
        System.out.println(item);
    }
}
```

## Kesalahan Umum

* Menganggap rangkaian beberapa operasi otomatis atomic karena collection-nya thread-safe.
* Memakai `CopyOnWriteArrayList` untuk data yang sering ditulis.
* Menganggap object di dalam collection ikut menjadi thread-safe.

## Latihan

1. Hitung frekuensi kata dari beberapa list memakai `ConcurrentHashMap`.
2. Tambahkan satu pekerja lagi pada contoh `BlockingQueue`. Berapa penanda `SELESAI` yang diperlukan?

## Ringkasan

Pilih collection concurrent sesuai pola akses: `ConcurrentHashMap` untuk map, `CopyOnWriteArrayList` untuk data yang jarang berubah, dan `BlockingQueue` untuk antrian pekerjaan.
