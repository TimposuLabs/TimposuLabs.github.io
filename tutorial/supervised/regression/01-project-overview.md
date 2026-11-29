---
sidebar_position: 1
title: "Gambaran Project"
---

Pada materi ini, kita akan mengenal project **Bulldozer Price Prediction**, yaitu project Machine Learning untuk memprediksi harga jual bulldozer berdasarkan data penjualan.

Project ini termasuk **Supervised Learning Regression**, karena nilai yang diprediksi adalah angka, yaitu harga jual.

## Apa yang Akan Kita Prediksi?

Pertanyaan utama pada project ini adalah:

> Dapatkah kita memprediksi harga jual sebuah bulldozer menggunakan data yang tersedia?

Secara sederhana, alurnya seperti berikut:

```text
Data penjualan bulldozer  →  Model Machine Learning  →  Prediksi harga jual
```

## Data dengan Komponen Waktu

Setiap bulldozer di dalam data terjual pada tanggal tertentu. Informasi **tanggal penjualan** (*sale date*) ini membuat dataset memiliki komponen waktu, sehingga kita akan bekerja dengan **data time series**.

Inilah perbedaan utamanya dengan project [Heart Disease Classification](/supervised/classification/):

| Aspek | Heart Disease | Bulldozer Price |
|---|---|---|
| Jenis masalah | Classification | Regression |
| Hasil prediksi | Kelas | Angka (harga jual) |
| Komponen waktu | Tidak digunakan | Ada tanggal penjualan |

:::warning
Urutan waktu perlu diperhatikan sejak awal. Jika tujuan kita adalah memprediksi penjualan pada masa mendatang, model tidak boleh belajar dari data masa depan. Hal ini memengaruhi cara kita membagi data, yang akan dibahas pada tahap pemodelan.
:::

## Alur Kerja Project

Kita akan menggunakan enam langkah **Machine Learning Framework**.

| Langkah | Penerapan pada project ini |
|---|---|
| 1. **Problem Definition** | Menentukan apakah harga jual bulldozer dapat diprediksi. |
| 2. **Data** | Mempelajari data penjualan bulldozer. |
| 3. **Evaluation** | Memilih metrik evaluasi yang sesuai dengan masalah. |
| 4. **Features** | Memahami fitur yang tersedia di dalam data. |
| 5. **Modelling** | Membangun model untuk memprediksi harga jual. |
| 6. **Experimentation** | Mencoba berbagai pendekatan untuk memperbaiki model. |

Eksperimen tidak hanya dilakukan di akhir. Kita akan terus mencoba dan membandingkan hasil sepanjang project.

Penjelasan setiap langkah secara umum dapat dibaca kembali pada materi [Framework & Persiapan Project](/supervised/classification/persiapan-project).

## Tools yang Digunakan

Tools pada project ini sama dengan yang digunakan pada project Classification.

| Tool | Kegunaan |
|---|---|
| **Miniconda** | Mengelola environment dan package |
| **Jupyter Notebook** | Tempat menulis dan menjalankan kode |
| **pandas** | Membaca, menganalisis, dan mengolah data |
| **NumPy** | Komputasi numerik |
| **Matplotlib** | Visualisasi data |
| **Scikit-Learn** | Membangun model Machine Learning |

## Persiapan Project

Secara garis besar, persiapan yang akan dilakukan adalah:

1. Membuat folder project baru.
2. Mengunduh dataset dari Kaggle.
3. Membuat environment yang berisi tools yang dibutuhkan.
4. Menggunakan Jupyter Notebook sebagai ruang kerja.

Karena tools-nya sama, project ini sebenarnya dapat dikerjakan di folder project Classification. Namun, kita akan membuat folder baru agar kedua project terpisah dan lebih rapi.

## Jika Mengalami Kendala

Mengalami error atau kebingungan adalah hal yang wajar. Cobalah langkah berikut:

1. **Ikuti kodenya**, lalu coba tulis dan jalankan sendiri. Jika ragu, jalankan kodenya dan amati hasilnya.
2. **Baca docstring.** Di Jupyter Notebook, letakkan kursor di dalam tanda kurung fungsi, lalu tekan `Shift + Tab`.
3. **Cari informasi**, misalnya di dokumentasi pandas atau Scikit-Learn, dan di Stack Overflow.
4. **Coba lagi** dengan informasi yang sudah ditemukan.
5. **Bertanya** di forum atau komunitas. Sertakan potongan kode dan pesan error agar orang lain lebih mudah membantu.

## Ringkasan

- Project ini bertujuan memprediksi **harga jual bulldozer**.
- Masalahnya termasuk **regression** karena hasil prediksi berupa angka.
- Data memiliki **tanggal penjualan**, sehingga urutan waktu perlu diperhatikan.
- Pengerjaan project mengikuti **enam langkah Machine Learning Framework**.
- Tools yang digunakan sama dengan project Classification.

Pada tahap berikutnya, kita akan [mengunduh dataset](./02-download-data.md) dan menyiapkan environment project.
