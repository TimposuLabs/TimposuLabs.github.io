---
sidebar_position: 32
title: "Proyek Akhir: Aplikasi Nilai Siswa"
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menggabungkan materi dasar dalam satu aplikasi.
:::

Pada proyek ini kita membuat **aplikasi nilai siswa berbasis konsol** tanpa memakai OOP.

## Fitur

1. Menambah nama dan nilai siswa
2. Menampilkan semua data
3. Menghitung rata-rata
4. Mencari nilai tertinggi
5. Mencari siswa berdasarkan nama
6. Keluar

## Alur Program

```mermaid
flowchart TD
    A[Tampilkan menu] --> B[Baca pilihan]
    B --> C{Pilih keluar?}
    C -->|Tidak| D[Jalankan fitur]
    D --> A
    C -->|Ya| E[Selesai]
```

## Penyimpanan Data

Nama dan nilai disimpan di **dua array** dengan indeks yang sama. Variabel `jumlah` mencatat banyaknya data yang sudah diisi.

## Kode Lengkap

```java title=AplikasiNilai.java
import java.util.Scanner;

public class AplikasiNilai {
    static final int KAPASITAS = 50;
    static final Scanner INPUT = new Scanner(System.in);

    static String[] daftarNama = new String[KAPASITAS];
    static int[] daftarNilai = new int[KAPASITAS];
    static int jumlah = 0;

    public static void main(String[] args) {
        int pilihan;

        do {
            tampilkanMenu();
            pilihan = bacaAngka("Pilih menu: ", 1, 6);

            switch (pilihan) {
                case 1 -> tambahSiswa();
                case 2 -> tampilkanData();
                case 3 -> tampilkanRataRata();
                case 4 -> tampilkanTertinggi();
                case 5 -> cariSiswa();
                default -> System.out.println("Terima kasih!");
            }
        } while (pilihan != 6);
    }

    static void tampilkanMenu() {
        System.out.println();
        System.out.println("=== Aplikasi Nilai Siswa ===");
        System.out.println("1. Tambah siswa");
        System.out.println("2. Tampilkan data");
        System.out.println("3. Rata-rata");
        System.out.println("4. Nilai tertinggi");
        System.out.println("5. Cari siswa");
        System.out.println("6. Keluar");
    }

    static String bacaTeks(String pesan) {
        String teks;
        do {
            System.out.print(pesan);
            teks = INPUT.nextLine().strip();
        } while (teks.isEmpty());
        return teks;
    }

    static int bacaAngka(String pesan, int minimal, int maksimal) {
        while (true) {
            String teks = bacaTeks(pesan);

            // hanya menerima 1 sampai 3 digit
            if (teks.matches("[0-9]{1,3}")) {
                int angka = Integer.parseInt(teks);
                if (angka >= minimal && angka <= maksimal) {
                    return angka;
                }
            }

            System.out.println("Masukkan angka " + minimal + " sampai " + maksimal + ".");
        }
    }

    static boolean dataKosong() {
        if (jumlah == 0) {
            System.out.println("Belum ada data.");
            return true;
        }
        return false;
    }

    static void tambahSiswa() {
        if (jumlah == KAPASITAS) {
            System.out.println("Data sudah penuh.");
            return;
        }
        daftarNama[jumlah] = bacaTeks("Nama: ");
        daftarNilai[jumlah] = bacaAngka("Nilai (0-100): ", 0, 100);
        jumlah++;
        System.out.println("Data tersimpan.");
    }

    static void tampilkanData() {
        if (dataKosong()) {
            return;
        }
        for (int i = 0; i < jumlah; i++) {
            System.out.println((i + 1) + ". " + daftarNama[i] + " - " + daftarNilai[i]);
        }
    }

    static void tampilkanRataRata() {
        if (dataKosong()) {
            return;
        }
        int total = 0;
        for (int i = 0; i < jumlah; i++) {
            total += daftarNilai[i];
        }
        System.out.printf("Rata-rata: %.2f%n", (double) total / jumlah);
    }

    static void tampilkanTertinggi() {
        if (dataKosong()) {
            return;
        }
        int indeks = 0;
        for (int i = 1; i < jumlah; i++) {
            if (daftarNilai[i] > daftarNilai[indeks]) {
                indeks = i;
            }
        }
        System.out.println("Tertinggi: " + daftarNama[indeks] + " - " + daftarNilai[indeks]);
    }

    static void cariSiswa() {
        if (dataKosong()) {
            return;
        }
        String dicari = bacaTeks("Nama yang dicari: ");
        boolean ditemukan = false;

        for (int i = 0; i < jumlah; i++) {
            if (daftarNama[i].equalsIgnoreCase(dicari)) {
                System.out.println(daftarNama[i] + " - " + daftarNilai[i]);
                ditemukan = true;
            }
        }

        if (!ditemukan) {
            System.out.println("Siswa tidak ditemukan.");
        }
    }
}
```

## Menjalankan Program

```bash
javac AplikasiNilai.java
java AplikasiNilai
```

Data hanya tersimpan selama program berjalan.

## Materi yang Dipakai

| Materi | Penggunaan |
| --- | --- |
| Konstanta | `KAPASITAS` |
| String | `strip()`, `isEmpty()`, `equalsIgnoreCase()` |
| Scanner | Membaca input |
| Percabangan | `if` dan `switch` |
| Perulangan | `for`, `while`, `do-while` |
| Array | Menyimpan nama dan nilai |
| Method | Memisahkan setiap fitur |

Method `matches()` memeriksa apakah teks sesuai pola. Pola `[0-9]{1,3}` berarti 1 sampai 3 digit angka.

## Tantangan Lanjutan

1. Tambahkan menu untuk nilai terendah.
2. Tambahkan fitur mengubah nilai siswa.
3. Tampilkan grade A, B, C, atau D pada daftar siswa.
4. Tambahkan fitur menghapus data.
