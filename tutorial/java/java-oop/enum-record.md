---
sidebar_position: 12
title: 'Enum dan Record'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai `enum` dan `record` pada situasi yang sesuai.
:::

## 📌 Enum

**Enum** adalah tipe khusus untuk sekumpulan nilai yang **tetap**, misalnya status pesanan. Enum lebih aman dibanding `String` bebas, karena salah ketik terdeteksi saat compile.

```java
enum Status {
    BARU, DIPROSES, SELESAI
}

public class Main {
    public static void main(String[] args) {
        Status status = Status.DIPROSES;

        String pesan = switch (status) {
            case BARU -> "Menunggu";
            case DIPROSES -> "Sedang dikerjakan";
            case SELESAI -> "Sudah selesai";
        };

        System.out.println(pesan);

        for (Status s : Status.values()) {
            System.out.println(s);
        }
    }
}
```

📌 Output:
```text
Sedang dikerjakan
BARU
DIPROSES
SELESAI
```

### Enum dengan Data

Enum dapat memiliki attribute, constructor, dan method.

```java
enum Ukuran {
    KECIL(10_000),
    BESAR(15_000);

    private final int harga;

    Ukuran(int harga) {
        this.harga = harga;
    }

    int getHarga() {
        return harga;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(Ukuran.BESAR.getHarga());
    }
}
```

📌 Output:
```text
15000
```

## 📦 Record (Java 16+)

**Record** adalah bentuk ringkas class untuk **membawa data**. Compiler menyediakan constructor, method akses, `equals()`, `hashCode()`, dan `toString()`.

```java
record Produk(String nama, int harga) {
    Produk { // compact constructor: untuk validasi
        if (harga < 0) {
            throw new IllegalArgumentException("Harga tidak boleh negatif");
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Produk a = new Produk("Buku", 50000);
        Produk b = new Produk("Buku", 50000);

        System.out.println(a.nama());
        System.out.println(a.equals(b));
        System.out.println(a);
    }
}
```

📌 Output:
```text
Buku
true
Produk[nama=Buku, harga=50000]
```

Method aksesnya bernama `nama()`, bukan `getNama()`. Attribute record bersifat `final`, tetapi jika isinya object yang bisa berubah (misalnya array), isi tersebut masih dapat berubah.

## Latihan

1. Buat enum `Hari`, lalu tentukan hari kerja atau akhir pekan.
2. Buat record `Mahasiswa` yang menolak NIM kosong.

## 🎯 Ringkasan

Gunakan **enum** untuk pilihan yang tetap, dan **record** untuk pembawa data yang ringkas.
