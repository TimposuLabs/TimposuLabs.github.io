---
sidebar_position: 1
title: 'Pengenalan TDD'
---

## 🔁 Cara Biasa vs TDD

Pada pengembangan tradisional, urutannya adalah **desain → menulis kode → testing**. Karena berada di akhir, testing sering dikerjakan terburu-buru atau bahkan dilewati.

**Test Driven Development (TDD)** membalik urutan tersebut: **test ditulis lebih dulu**, baru kemudian kodenya.

## 🚦 Siklus Red, Green, Refactor

| Tahap | Yang dilakukan |
| --- | --- |
| 🔴 **Red** | Tulis satu test untuk perilaku yang belum ada. Jalankan, dan pastikan **gagal**. |
| 🟢 **Green** | Tulis kode **secukupnya** agar test tersebut lulus. |
| 🔵 **Refactor** | Rapikan kode tanpa mengubah perilakunya. Semua test harus tetap hijau. |

Setelah itu ulangi lagi dari tahap **Red** untuk perilaku berikutnya.

:::info
Tahap **Red** penting. Jika test baru langsung lulus padahal fiturnya belum dibuat, kemungkinan test tersebut tidak memeriksa apa pun, atau perilakunya ternyata sudah ada.
:::

## 👍 Manfaat TDD

* **Daftar pekerjaan yang jelas**: setiap test adalah satu tugas yang harus diselesaikan.
* **Edge case dipikirkan sejak awal**.
* **Kode tumbuh sedikit demi sedikit**, sehingga kesalahan mudah dilacak.
* **Berani melakukan refactor**, karena test menjadi jaring pengaman. Perlu diingat, jaring ini hanya melindungi perilaku yang memang diuji.

## 🎯 Studi Kasus: FizzBuzz

**FizzBuzz** adalah soal pemrograman klasik yang juga sering muncul pada wawancara kerja. Tugasnya: buat program yang mencetak hasil FizzBuzz untuk angka **1 sampai 100** dengan aturan berikut:

| Kondisi angka | Hasil |
| --- | --- |
| Habis dibagi 3 | `Fizz` |
| Habis dibagi 5 | `Buzz` |
| Habis dibagi 3 **dan** 5 | `FizzBuzz` |
| Tidak keduanya | Angka itu sendiri |

Contoh:

| Angka | 1 | 2 | 3 | 4 | 5 | 6 | ... | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hasil | `1` | `2` | `Fizz` | `4` | `Buzz` | `Fizz` | ... | `FizzBuzz` |

Aturan di atas akan kita ubah menjadi test, satu per satu.
