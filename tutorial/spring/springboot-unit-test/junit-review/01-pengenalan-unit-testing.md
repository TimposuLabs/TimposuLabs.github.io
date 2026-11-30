---
sidebar_position: 1
title: 'Pengenalan Unit Testing'
---

## 🧐 Masalah pada Pengujian Manual

Cara menguji yang paling sering dilakukan saat baru belajar: jalankan aplikasi, lihat output atau log, lalu bandingkan dengan yang diharapkan. Untuk project kecil cara ini masih memadai, tetapi ketika project membesar muncul beberapa masalah:

* **Bergantung pada manusia**: seseorang harus membaca output dan menentukan benar atau salahnya.
* **Sulit diulang**: langkah dan data uji tiap orang bisa berbeda.
* **Sulit diotomatisasi**: tidak bisa dijalankan setiap kali ada commit, dan tidak menghasilkan laporan.

## 🧪 Apa itu Unit Test?

**Unit test** adalah kode yang menguji satu bagian kecil program (biasanya satu method) secara terpisah. Polanya sederhana: berikan **input yang pasti**, lalu pastikan **output-nya sesuai harapan**.

Misalnya untuk method `hitungTotal(harga, jumlah)`, beberapa skenario yang bisa diuji:

| Skenario | Input | Hasil yang diharapkan |
| --- | --- | --- |
| Pembelian biasa | `5000`, `3` | `15000` |
| Tidak membeli apa pun | `5000`, `0` | `0` |
| Barang gratis | `0`, `3` | `0` |

Selain kasus normal, biasakan menguji **edge case** seperti nol, angka negatif, `null`, dan teks kosong. Di situlah bug paling sering bersembunyi.

## 👍 Manfaat Unit Test

* **Otomatis dan bisa diulang** oleh siapa pun, kapan pun.
* **Percaya diri saat refactoring**: jika test tetap hijau, perilaku yang diuji tidak berubah.
* **Bug ditemukan lebih awal**, sebelum sampai ke pengguna.
* **Dokumentasi hidup**: test menunjukkan cara sebuah method seharusnya dipakai.
* **Fondasi CI/CD**: pipeline dapat menolak perubahan yang membuat test gagal.

## ⚖️ Unit Test vs Integration Test

| | Unit Test | Integration Test |
| --- | --- | --- |
| **Yang diuji** | Satu unit kode secara terpisah | Beberapa komponen yang bekerja bersama |
| **Ketergantungan** | Diganti objek tiruan (*mock* atau *stub*) | Bisa memakai komponen asli, misalnya database atau file system |
| **Kecepatan** | Sangat cepat | Lebih lambat |
| **Jika gagal** | Sumber masalah mudah ditemukan | Perlu ditelusuri, tetapi mampu menangkap masalah antar komponen |

Keduanya saling melengkapi, bukan saling menggantikan.

## 🧰 Tools

* **JUnit**: framework utama untuk menulis dan menjalankan test di Java. Menyediakan assertions, lifecycle, dan laporan lulus/gagal.
* **Mockito**: library untuk membuat *mock* dan *stub*, sehingga unit yang diuji tidak bergantung pada komponen luar.
* **Dukungan IDE**: IntelliJ IDEA dan Eclipse dapat menjalankan test langsung dan menampilkan hasilnya (hijau untuk lulus, merah untuk gagal).
