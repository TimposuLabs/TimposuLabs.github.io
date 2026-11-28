---
sidebar_position: 1
title: "Pengenalan Deep Learning"
---

Pernahkah ponsel Anda terbuka hanya dengan mengenali wajah? Atau sebuah aplikasi mengubah ucapan menjadi teks? Teknologi seperti ini umumnya memanfaatkan **Deep Learning**.

Pada materi ini kita akan mengenal konsep dasarnya dengan bahasa yang sederhana, tanpa kode dan tanpa rumus.

## Apa Itu Deep Learning?

**Deep Learning** adalah bagian dari Machine Learning yang menggunakan **neural network** (jaringan saraf tiruan) dengan banyak lapisan untuk mempelajari pola dari data.

Hubungannya dengan Artificial Intelligence (AI) dapat digambarkan seperti ini:

```mermaid
flowchart TD
    A[Artificial Intelligence] --> B[Machine Learning]
    B --> C[Deep Learning]
```

- **AI**: bidang yang membuat komputer mampu mengerjakan tugas yang biasanya membutuhkan kecerdasan.
- **Machine Learning**: pendekatan AI yang membuat komputer belajar pola dari data.
- **Deep Learning**: Machine Learning yang menggunakan neural network berlapis.

## Cara Belajarnya

Bayangkan seorang anak yang sedang belajar mengenali kucing. Kita tidak memberinya daftar aturan yang lengkap. Kita menunjukkan banyak contoh, dan ia mengoreksi tebakannya sedikit demi sedikit.

Pada contoh pengenalan gambar yang sudah diberi label, neural network belajar dengan cara yang kurang lebih serupa:

```mermaid
flowchart TD
    A[Model menerima gambar kucing] --> B[Model menebak: anjing]
    B --> C[Bandingkan dengan jawaban benar: kucing]
    C --> D[Sesuaikan angka di dalam model<br/>agar kesalahan berkurang]
    D -->|ulangi dengan banyak contoh| A
```

Proses belajar inilah yang disebut **training**.

:::note
Analogi anak kecil hanya membantu kita membayangkan prosesnya. Neural network tidak belajar atau memahami sesuatu seperti manusia. Di dalamnya hanya ada perhitungan angka.
:::

## Mengenal Neural Network

Secara sederhana, neural network tersusun dari tiga jenis lapisan (*layer*):

```mermaid
flowchart LR
    A[Input Layer<br/>data masuk] --> B[Hidden Layer<br/>mengolah pola]
    B --> C[Output Layer<br/>hasil prediksi]
```

| Lapisan | Tugas | Contoh pada pengenalan gambar |
|---|---|---|
| **Input layer** | Menerima data dalam bentuk angka | Nilai piksel gambar |
| **Hidden layer** | Mengolah angka untuk menemukan pola | Pola yang membantu membedakan objek |
| **Output layer** | Menghasilkan prediksi | Kucing atau anjing |

Kata **deep** merujuk pada **banyaknya hidden layer**. Lapisan yang lebih banyak memungkinkan model mempelajari pola yang lebih rumit, tetapi hasilnya tidak selalu lebih baik.

## Apa Bedanya dengan Machine Learning Biasa?

Istilah "Machine Learning biasa" di sini berarti metode di luar Deep Learning, misalnya Decision Tree atau Logistic Regression.

Salah satu perbedaan utamanya ada pada **feature**, yaitu informasi yang digunakan model untuk membuat prediksi.

| Aspek | Machine Learning Biasa | Deep Learning |
|---|---|---|
| Feature | Sering disiapkan atau dirancang oleh manusia | Banyak dipelajari sendiri oleh model |
| Jumlah data | Sering sudah cukup baik dengan data yang lebih sedikit | Umumnya butuh banyak data jika dilatih dari nol |
| Komputasi | Umumnya lebih ringan | Umumnya lebih berat, sering dibantu GPU |
| Cocok untuk | Data tabel | Gambar, suara, dan teks |
| Penjelasan hasil | Sebagian model mudah dijelaskan | Umumnya lebih sulit dijelaskan |

Tabel ini adalah **gambaran umum**, bukan aturan mutlak. Pada Deep Learning, data tetap perlu disiapkan, misalnya dengan mengubahnya menjadi angka.

## Contoh Penerapan

| Bidang | Contoh |
|---|---|
| Gambar | Mengenali wajah atau jenis objek |
| Suara | Mengubah ucapan menjadi teks |
| Teks | Menerjemahkan bahasa |
| Kendaraan | Membantu mendeteksi pejalan kaki dan rambu |
| AI generatif | Membuat teks atau gambar |

## Kapan Menggunakan Deep Learning?

Deep Learning layak dipertimbangkan jika:

- datanya berupa gambar, suara, atau teks;
- tersedia cukup data, atau ada model siap pakai yang relevan;
- tersedia sumber daya komputasi yang memadai.

Metode Machine Learning lain sebaiknya dicoba lebih dulu jika:

- datanya berupa tabel dan jumlahnya sedikit;
- hasil prediksi harus mudah dijelaskan;
- model yang sederhana sudah memenuhi kebutuhan.

:::tip
Deep Learning tidak selalu menjadi pilihan terbaik. Mulailah dari solusi yang sederhana, lalu bandingkan hasilnya.
:::

## Ringkasan

- **Deep Learning** adalah bagian dari Machine Learning.
- Deep Learning menggunakan **neural network** dengan banyak lapisan.
- Neural network memiliki **input layer**, **hidden layer**, dan **output layer**.
- Saat **training**, model menyesuaikan angka di dalamnya untuk mengurangi kesalahan.
- Deep Learning banyak digunakan untuk **gambar, suara, dan teks**.
- Pilihan metode bergantung pada masalah, data, dan sumber daya yang tersedia.

## Materi Berikutnya

Selanjutnya kita akan berkenalan dengan [**TensorFlow**](./01-pengenalan-tensorflow.md), library yang akan kita gunakan untuk membangun model Deep Learning.
