---
sidebar_position: 4
title: "Google Colab Workspace"
---

Notebook Google Colab sudah dibuat. Sebelum menyiapkannya untuk project **Dog Vision**, kita perlu memahami cara kerja workspace Colab, terutama **runtime** dan nasib file yang diunggah.

## Colab Tetap Menggunakan Format Jupyter

Walaupun Colab adalah layanan milik Google, notebook-nya tetap menggunakan ekstensi **`.ipynb`**, sama seperti **Jupyter Notebook**.

Notebook Colab dapat diunduh lalu dibuka di Jupyter:

1. Buka menu **File**.
2. Pilih **Download**.
3. Pilih **Download .ipynb**.

:::note
Formatnya sama, tetapi isi notebook belum tentu langsung berjalan di komputer lokal. Kode yang khusus untuk Colab, atau library yang belum terpasang di komputer, perlu disesuaikan.
:::

## Apa Itu Runtime?

**Runtime** adalah mesin yang menjalankan kode di dalam notebook.

Di Colab, kode **tidak dijalankan di komputer kita**, tetapi di **server Google**. Browser hanya digunakan untuk menulis kode dan melihat hasilnya. Melalui runtime inilah kita juga bisa mendapatkan akses ke **GPU**.

```mermaid
flowchart LR
    A[Browser<br/>di komputer kita] <-->|kode dan hasil| B[Runtime<br/>di server Google]
    B --- C[Python]
    B --- D[RAM dan penyimpanan<br/>sementara]
    B --- E[GPU<br/>jika diaktifkan]
```

### Memeriksa Koneksi Runtime

Status koneksi terlihat di **bagian kanan atas** notebook:

- Jika muncul tombol **Connect**, notebook belum terhubung. Klik tombol tersebut.
- Jika sudah terhubung, muncul **tanda centang** atau indikator pemakaian **RAM** dan **Disk**.

Tampilan indikator ini bisa berubah mengikuti pembaruan Google Colab.

## Mengunggah File ke Colab

Salah satu cara mengunggah file:

1. Buka panel **Files** (ikon folder) di sisi kiri notebook.
2. Klik tombol **Upload**.
3. Pilih file dari komputer.

Cara ini mudah, tetapi ada **kelemahan penting**.

:::caution
File yang diunggah melalui panel **Files** disimpan di **penyimpanan sementara** milik runtime. Jika runtime dihapus atau diganti dengan mesin baru, file tersebut **akan hilang** dan harus diunggah ulang.
:::

Penyimpanan ini bersifat sementara karena mesin Google dipakai bergantian oleh banyak pengguna. Data setiap sesi tidak disimpan terus-menerus di mesin tersebut.

## Runtime Bisa Terputus

Koneksi Colab **bisa terputus sewaktu-waktu**, dan waktunya sulit diperkirakan.

Jika itu terjadi:

1. Klik **Reconnect**.
2. Periksa apakah file yang diperlukan masih ada. Jika hilang, unggah atau muat ulang.
3. **Jalankan kembali cell** yang diperlukan. Anda bisa menggunakan menu **Runtime**, lalu **Run all**.

### Apa Saja yang Bisa Hilang?

| Bagian | Jika runtime baru dibuat |
| --- | --- |
| **Isi notebook** (kode dan teks) yang sudah tersimpan di Google Drive | Tetap ada |
| **Variabel** dan data di memori | Hilang |
| **File** di penyimpanan sementara | Hilang |
| **Library tambahan** yang diinstal manual | Perlu diinstal ulang |

Karena itu, data project sebaiknya disimpan di tempat **permanen**, misalnya **Google Drive**. Penyiapannya dibahas pada materi selanjutnya.

## Batasan Google Colab

Google Colab menyediakan layanan **gratis**, tetapi memiliki batasan:

- Resource **tidak dijamin** selalu tersedia.
- Pemakaiannya **tidak tanpa batas**.
- Batas penggunaan **dapat berubah** sewaktu-waktu.

Batasan inilah salah satu penyebab runtime bisa terputus. Informasi lengkapnya tersedia di [**Colaboratory FAQ**](https://research.google.com/colaboratory/faq.html).

:::info
Menyiapkan Colab memang jauh lebih cepat daripada menyiapkan Jupyter sendiri. Sebagai gantinya, kita perlu memahami bahwa lingkungannya bersifat **sementara** dan memiliki **batas pemakaian**.
:::

## Latihan

- [ ] Pastikan notebook sudah **terhubung** ke runtime. Jika muncul tombol **Connect**, klik tombolnya.
- [ ] Unduh notebook Anda dalam format `.ipynb`.
- [ ] Baca [Colaboratory FAQ](https://research.google.com/colaboratory/faq.html), terutama bagian:
  - Apa itu Colab?
  - Apakah Colab gratis?
  - Apa saja batasan penggunaannya?

## Ringkasan

- Notebook Colab menggunakan format **`.ipynb`**, sama seperti Jupyter.
- **Runtime** adalah mesin di server Google yang menjalankan kode kita.
- File yang diunggah melalui panel **Files** bersifat **sementara**.
- Jika runtime terputus, hubungkan kembali, periksa file, lalu jalankan ulang cell.
- Resource Colab gratis **terbatas** dan **tidak dijamin**.

## Referensi

- [Colaboratory FAQ](https://research.google.com/colaboratory/faq.html)
- [Notebook contoh: memuat data eksternal](https://colab.research.google.com/notebooks/io.ipynb)
- Rangkuman ini disusun dari catatan belajar kursus *Complete A.I. & Machine Learning, Data Science Bootcamp* (Udemy).
