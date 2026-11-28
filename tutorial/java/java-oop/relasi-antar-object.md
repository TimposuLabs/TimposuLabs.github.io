---
sidebar_position: 13
title: 'Relasi Antar Object'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memilih relasi yang sesuai antar class.
:::

## 📌 Pendahuluan

Program OOP tersusun dari object yang saling bekerja sama. Hubungan antar class perlu dirancang dengan jelas.

| Relasi | Makna | Contoh |
| --- | --- | --- |
| **Association** | Object saling mengenal atau memakai | Dosen mengajar Mata Kuliah |
| **Aggregation** | "Memiliki", tetapi bagian dapat hidup sendiri | Kelas memiliki daftar Mahasiswa |
| **Composition** | Bagian dimiliki sepenuhnya oleh keseluruhan | Rumah memiliki Ruangan |
| **Inheritance** | "Adalah sebuah" | Kucing adalah Hewan |

Aggregation dan composition merupakan bentuk khusus association. Java tidak punya keyword khusus untuk membedakannya. Perbedaannya berasal dari **rancangan** kepemilikan dan siklus hidup object.

## 🔗 Aggregation

Object `Mahasiswa` dibuat di luar `Kelas`, sehingga tetap bisa dipakai walaupun kelasnya tidak ada.

```java
class Mahasiswa {
    final String nama;

    Mahasiswa(String nama) {
        this.nama = nama;
    }
}

class Kelas {
    private final Mahasiswa ketua;

    Kelas(Mahasiswa ketua) { // diterima dari luar
        this.ketua = ketua;
    }

    String namaKetua() {
        return ketua.nama;
    }
}

public class Main {
    public static void main(String[] args) {
        Mahasiswa ucup = new Mahasiswa("Ucup");
        Kelas kelas = new Kelas(ucup);

        System.out.println(kelas.namaKetua());
    }
}
```

📌 Output:
```text
Ucup
```

## 🧩 Composition

`Mobil` membuat dan mengelola `Mesin` miliknya sendiri. `Mesin` tidak diberikan ke luar.

```java
class Mesin {
    String nyalakan() {
        return "Mesin menyala";
    }
}

class Mobil {
    private final Mesin mesin = new Mesin();

    void start() {
        System.out.println(mesin.nyalakan());
    }
}

public class Main {
    public static void main(String[] args) {
        new Mobil().start();
    }
}
```

📌 Output:
```text
Mesin menyala
```

## ⚖️ Composition vs Inheritance

Mewarisi class hanya untuk meminjam kodenya sering menghasilkan desain yang janggal. Misalnya, `Mobil extends Mesin` berarti "Mobil adalah Mesin", padahal Mobil **memiliki** Mesin.

| Pertanyaan | Jika ya |
| --- | --- |
| Apakah B benar-benar *adalah sebuah* A, dan bisa menggantikannya? | Pertimbangkan inheritance |
| Apakah B *memiliki* atau *memakai* A? | Gunakan composition atau association |

Anjuran **composition over inheritance** bukan berarti inheritance dilarang.

## Latihan

1. Tentukan relasi untuk: Perpustakaan dan Buku, Buku dan Halaman, Admin dan User.
2. Buat class `Komputer` yang memiliki `Prosesor`.

## 🎯 Ringkasan

Pilih relasi berdasarkan makna, kepemilikan, dan siklus hidup object.
