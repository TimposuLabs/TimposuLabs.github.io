---
sidebar_position: 17
title: 'Mini Project Java OOP'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menerapkan konsep OOP dalam satu aplikasi.
:::

## 📌 Deskripsi

Kita membuat **Sistem Akademik** sederhana yang berjalan di konsol:

- mengelola data **Mahasiswa**, **Dosen**, dan **Mata Kuliah**;
- mendaftarkan mata kuliah ke mahasiswa dengan batas SKS;
- menolak pendaftaran ganda atau yang melebihi batas.

## 🧱 Desain Class

```mermaid
classDiagram
    class Orang {
        <<abstract>>
        -String nama
        +getNama() String
        +peran() String
        +identitas() String
    }
    class Dosen {
        -String nidn
    }
    class Mahasiswa {
        -String nim
        -List~MataKuliah~ daftar
        +ambil(MataKuliah mk)
    }
    class MataKuliah {
        <<record>>
        String kode
        String nama
        int sks
        Dosen pengampu
    }
    Orang <|-- Dosen
    Orang <|-- Mahasiswa
    Mahasiswa o-- MataKuliah : mengambil
    MataKuliah --> Dosen : diampu
```

## 🔧 Implementasi

Simpan setiap class di file yang sesuai, semuanya dalam **satu folder**.

### 📁 `Orang.java`
```java title=Orang.java
public abstract class Orang {
    private final String nama;

    protected Orang(String nama) {
        if (nama == null || nama.isBlank()) {
            throw new IllegalArgumentException("Nama wajib diisi");
        }
        this.nama = nama;
    }

    public String getNama() {
        return nama;
    }

    public abstract String peran();

    public abstract String identitas();

    @Override
    public String toString() {
        return peran() + " " + identitas() + " - " + nama;
    }
}
```

### 📁 `Dosen.java`
```java title=Dosen.java
public class Dosen extends Orang {
    private final String nidn;

    public Dosen(String nidn, String nama) {
        super(nama);
        this.nidn = nidn;
    }

    @Override
    public String peran() {
        return "Dosen";
    }

    @Override
    public String identitas() {
        return nidn;
    }
}
```

### 📁 `MataKuliah.java`
```java title=MataKuliah.java
public record MataKuliah(String kode, String nama, int sks, Dosen pengampu) {

    public MataKuliah {
        if (sks <= 0) {
            throw new IllegalArgumentException("SKS harus lebih dari 0");
        }
    }

    public String info() {
        return kode + " - " + nama + " (" + sks + " SKS, " + pengampu.getNama() + ")";
    }
}
```

### 📁 `PendaftaranException.java`
```java title=PendaftaranException.java
public class PendaftaranException extends Exception {
    public PendaftaranException(String pesan) {
        super(pesan);
    }
}
```

### 📁 `Mahasiswa.java`
```java title=Mahasiswa.java
import java.util.ArrayList;
import java.util.List;

public class Mahasiswa extends Orang {
    private static final int BATAS_SKS = 6;

    private final String nim;
    private final List<MataKuliah> daftar = new ArrayList<>();

    public Mahasiswa(String nim, String nama) {
        super(nama);
        this.nim = nim;
    }

    public void ambil(MataKuliah mk) throws PendaftaranException {
        if (daftar.contains(mk)) {
            throw new PendaftaranException(mk.kode() + " sudah diambil");
        }
        if (totalSks() + mk.sks() > BATAS_SKS) {
            throw new PendaftaranException("Batas " + BATAS_SKS + " SKS terlampaui");
        }
        daftar.add(mk);
    }

    public int totalSks() {
        int total = 0;
        for (MataKuliah mk : daftar) {
            total += mk.sks();
        }
        return total;
    }

    public void tampilkanKrs() {
        System.out.println("KRS " + getNama() + ":");
        for (MataKuliah mk : daftar) {
            System.out.println("- " + mk.info());
        }
        System.out.println("Total SKS: " + totalSks());
    }

    @Override
    public String peran() {
        return "Mahasiswa";
    }

    @Override
    public String identitas() {
        return nim;
    }
}
```

### 📁 `Main.java`
```java title=Main.java
public class Main {
    public static void main(String[] args) {
        Dosen budi = new Dosen("D001", "Pak Budi");
        Mahasiswa ucup = new Mahasiswa("M001", "Ucup");

        Orang[] orang = {budi, ucup};
        for (Orang o : orang) {
            System.out.println(o);
        }

        MataKuliah java = new MataKuliah("IF101", "Pemrograman Java", 3, budi);
        MataKuliah struktur = new MataKuliah("IF102", "Struktur Data", 3, budi);
        MataKuliah basisData = new MataKuliah("IF103", "Basis Data", 3, budi);

        MataKuliah[] pilihan = {java, java, struktur, basisData};
        for (MataKuliah mk : pilihan) {
            try {
                ucup.ambil(mk);
                System.out.println("Berhasil: " + mk.kode());
            } catch (PendaftaranException e) {
                System.out.println("Gagal: " + e.getMessage());
            }
        }

        ucup.tampilkanKrs();
    }
}
```

## ▶️ Menjalankan

```bash
javac *.java
java Main
```

📌 Output:
```text
Dosen D001 - Pak Budi
Mahasiswa M001 - Ucup
Berhasil: IF101
Gagal: IF101 sudah diambil
Berhasil: IF102
Gagal: Batas 6 SKS terlampaui
KRS Ucup:
- IF101 - Pemrograman Java (3 SKS, Pak Budi)
- IF102 - Struktur Data (3 SKS, Pak Budi)
Total SKS: 6
```

`List` dan `ArrayList` adalah penampung data yang ukurannya bisa bertambah. Bahasan lengkapnya ada di seri Java Collection.

## 🧠 Analisis OOP

| Konsep | Implementasi |
|------|-------------|
| Encapsulation | Daftar mata kuliah `private`, hanya bertambah lewat `ambil()` |
| Inheritance | `Dosen` dan `Mahasiswa` turunan `Orang` |
| Abstraction | `Orang` abstract dengan kontrak `peran()` dan `identitas()` |
| Polymorphism | `Orang[]` mencetak perilaku sesuai jenis object |
| Aggregation | `Mahasiswa` mengacu ke `MataKuliah` yang dibuat di luar |
| Association | `MataKuliah` diampu `Dosen` |
| Record | `MataKuliah` sebagai pembawa data |
| Custom exception | `PendaftaranException` untuk aturan pendaftaran |

## 🚀 Tantangan Lanjutan

1. Tambahkan method `batalkan(String kode)`.
2. Buat menu interaktif dengan `Scanner`.
3. Tambahkan enum `StatusMahasiswa`, dan tolak pendaftaran jika statusnya tidak aktif.
4. Cegah dua mata kuliah dengan kode sama, walaupun nama atau SKS-nya berbeda.

## 🎯 Penutup

Mini project ini menunjukkan bagaimana konsep OOP bekerja bersama untuk menjaga aturan dalam sebuah program.
