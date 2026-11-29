---
sidebar_position: 5
title: 'Java Generic Interface'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membuat generic interface, mengimplementasikannya, serta memahami pewarisan pada tipe generic.
:::

## Pengertian

Seperti class, **interface** juga dapat memiliki type parameter. Interface generic berisi kontrak yang berlaku untuk berbagai tipe. Contoh dari Java sendiri adalah `Comparable<T>`, `Comparator<T>`, dan `List<E>`.

```java
interface Repository<T, ID> {
    void simpan(T data);
    T cari(ID id);
}
```

Di sini, `T` mewakili tipe data yang disimpan, sedangkan `ID` mewakili tipe kuncinya.

## Cara Implementasi

Ada dua pilihan saat mengimplementasikan generic interface.

| Cara | Bentuk | Hasil |
| --- | --- | --- |
| **Menentukan tipe** | `class SiswaRepository implements Repository<Siswa, Integer>` | Class tidak lagi generic |
| **Tetap generic** | `class MemoryRepository<T> implements Repository<T, String>` | Tipe ditentukan oleh pemakai class |

### Menentukan Tipe

```java
import java.util.HashMap;
import java.util.Map;

public class Main {
    interface Repository<T, ID> {
        void simpan(T data);
        T cari(ID id);
    }

    record Siswa(Integer nis, String nama) {}

    static class SiswaRepository implements Repository<Siswa, Integer> {
        private final Map<Integer, Siswa> data = new HashMap<>();

        @Override
        public void simpan(Siswa siswa) {
            data.put(siswa.nis(), siswa);
        }

        @Override
        public Siswa cari(Integer nis) {
            return data.get(nis);
        }
    }

    public static void main(String[] args) {
        Repository<Siswa, Integer> repository = new SiswaRepository();
        repository.simpan(new Siswa(101, "Ucup"));

        System.out.println(repository.cari(101));
        System.out.println(repository.cari(999));
    }
}
```

📌 Output:

```text
Siswa[nis=101, nama=Ucup]
null
```

### Tetap Generic

Satu class dapat dipakai untuk berbagai tipe data. Cara mengambil kunci diberikan melalui constructor dengan `Function` (lihat [Java Lambda](/java/java-lambda)).

```java
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

public class Main {
    interface Repository<T, ID> {
        void simpan(T data);
        T cari(ID id);
    }

    static class MemoryRepository<T> implements Repository<T, String> {
        private final Map<String, T> data = new HashMap<>();
        private final Function<T, String> ambilKunci;

        MemoryRepository(Function<T, String> ambilKunci) {
            this.ambilKunci = ambilKunci;
        }

        @Override
        public void simpan(T item) {
            data.put(ambilKunci.apply(item), item);
        }

        @Override
        public T cari(String kunci) {
            return data.get(kunci);
        }
    }

    record Buku(String isbn, String judul) {}
    record Kota(String kode, String nama) {}

    public static void main(String[] args) {
        MemoryRepository<Buku> buku = new MemoryRepository<>(Buku::isbn);
        MemoryRepository<Kota> kota = new MemoryRepository<>(Kota::kode);

        buku.simpan(new Buku("978-1", "Belajar Java"));
        kota.simpan(new Kota("KDI", "Kendari"));

        System.out.println(buku.cari("978-1").judul());
        System.out.println(kota.cari("KDI").nama());
    }
}
```

📌 Output:

```text
Belajar Java
Kendari
```

## Generic Record

[Record](/java/java-oop/enum-record) juga dapat memiliki type parameter. Contoh berikut membungkus hasil sebuah proses.

```java
public class Main {
    record Hasil<T>(boolean sukses, T data, String pesan) {
        static <T> Hasil<T> berhasil(T data) {
            return new Hasil<>(true, data, "OK");
        }

        static <T> Hasil<T> gagal(String pesan) {
            return new Hasil<>(false, null, pesan);
        }
    }

    public static void main(String[] args) {
        Hasil<Integer> a = Hasil.berhasil(200);
        Hasil<String> b = Hasil.gagal("Data tidak ditemukan");

        System.out.println(a);
        System.out.println(b);
    }
}
```

📌 Output:

```text
Hasil[sukses=true, data=200, pesan=OK]
Hasil[sukses=false, data=null, pesan=Data tidak ditemukan]
```

## Pewarisan Tipe Generic

Class generic dapat diwariskan. Subtipe berlaku selama **type argument-nya sama**: `ArrayList<String>` adalah subtipe dari `List<String>`, tetapi `List<String>` bukan subtipe dari `List<Object>`.

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    static class Kotak<T> {
        protected T isi;

        Kotak(T isi) {
            this.isi = isi;
        }
    }

    // subclass tetap generic
    static class KotakBerlabel<T> extends Kotak<T> {
        final String label;

        KotakBerlabel(String label, T isi) {
            super(isi);
            this.label = label;
        }
    }

    // subclass menentukan tipenya
    static class KotakAngka extends Kotak<Integer> {
        KotakAngka(Integer isi) {
            super(isi);
        }

        int gandakan() {
            return isi * 2;
        }
    }

    public static void main(String[] args) {
        Kotak<String> a = new KotakBerlabel<>("nama", "Ucup");
        KotakAngka b = new KotakAngka(21);
        List<String> daftar = new ArrayList<>();
        daftar.add(a.isi);

        System.out.println(daftar);
        System.out.println(b.gandakan());
    }
}
```

📌 Output:

```text
[Ucup]
42
```

## Kesalahan Umum

* Menulis `implements Repository` tanpa type argument.
* Mencoba mengimplementasikan interface yang sama dua kali dengan type argument berbeda, misalnya `Comparable<String>` dan `Comparable<Integer>` pada satu class. Compiler akan menolaknya.
* Membuat terlalu banyak type parameter sehingga kontraknya sulit dibaca.

## Latihan

1. Tambahkan method `hapus(ID id)` pada `Repository`.
2. Buat class `Produk` yang mengimplementasikan `Comparable<Produk>` berdasarkan harga.

## Ringkasan

Saat mengimplementasikan generic interface, kita dapat menentukan tipenya atau membiarkan class tetap generic. Pewarisan tetap berlaku pada tipe generic selama type argument-nya sesuai.
