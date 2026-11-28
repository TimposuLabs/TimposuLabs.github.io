---
sidebar_position: 7
title: "Memeriksa Hasil Ekstraksi"
---

Pada materi sebelumnya kita menjalankan perintah `unzip`. Sekarang kita periksa **hasil ekstraksinya** di Google Drive.

:::info
Lama proses ekstraksi bisa berbeda-beda, antara lain tergantung **jumlah dan ukuran file**. Sebagai gambaran, pada contoh di kursus, proses ini memakan waktu sekitar **5 menit**.
:::

## Struktur Folder Project

Setelah ekstraksi selesai, folder **Dog Vision** berisi:

```text
Dog Vision/
├── dog-breed-identification.zip
├── labels.csv
├── sample_submission.csv
├── test/       # mendekati 10.000 gambar
└── train/      # lebih dari 10.000 gambar
```

Hasilnya sama seperti mengekstrak file `.zip` di komputer sendiri. Bedanya, semua file sekarang berada di **Google Drive** dan dapat diakses dari **Google Colab**.

## Mencocokkan dengan Sumber Data

Biasakan membandingkan hasil ekstraksi dengan daftar file di halaman [Data Kaggle](https://www.kaggle.com/c/dog-breed-identification/data):

| Di Kaggle | Di Folder Dog Vision |
| --- | --- |
| `labels.csv` | Harus ada |
| `sample_submission.csv` | Harus ada |
| folder `test` | Harus ada |
| folder `train` | Harus ada |

## Melihat Isi Folder dari Colab

Daftar file bisa dilihat melalui panel **Files**, atau dengan perintah berikut:

```python
!ls "drive/MyDrive/Dog Vision"
```

:::note
Sesuaikan `MyDrive` dengan nama folder yang muncul di panel **Files** Anda. Jika file belum terlihat di panel, klik **Refresh**.
:::

## Melihat Contoh Gambar

Anda bisa membuka folder `test` atau `train` di [Google Drive](https://drive.google.com/) untuk melihat sekilas bentuk gambarnya.

Namun, yang lebih penting bagi project ini adalah **membaca dan mengolah gambar tersebut dengan kode** di Google Colab.

## Cara Lain Memasukkan Data

Cara yang kita gunakan:

```mermaid
flowchart LR
    A[Unduh zip<br/>dari Kaggle] --> B[Upload ke<br/>Google Drive]
    B --> C[Mount Drive<br/>di Colab]
    C --> D[Unzip dengan kode]
```

Ini **hanya salah satu cara**. Untuk dataset dari Kaggle, Anda juga bisa menggunakan [**Kaggle API**](https://www.kaggle.com/docs/api). Kita memilih cara manual agar Anda juga tahu cara memasukkan **dataset yang tidak berasal dari Kaggle**.

## Setup Data Selesai

Folder project dan data sudah siap diakses dari Colab. Tahap selanjutnya adalah **berinteraksi dengan data menggunakan kode** dan menyelesaikan persiapannya untuk project.

:::caution
Data sudah **tersedia**, tetapi belum siap untuk melatih model. Gambar masih perlu diolah menjadi **tensor** pada tahap berikutnya.
:::

## Checklist

- [ ] `labels.csv` dan `sample_submission.csv` sudah ada.
- [ ] Folder `train` dan `test` sudah ada.
- [ ] Isi folder dapat diakses dari Colab.

## Ringkasan

- Hasil ekstraksi tersimpan di folder **Dog Vision** pada Google Drive.
- Struktur datanya sesuai dengan sumber data di **Kaggle**.
- Mengunggah lewat Google Drive adalah salah satu cara, selain **Kaggle API**.
- Selanjutnya, data akan **dibaca dan disiapkan menggunakan kode**.

## Referensi

- [Kaggle: Data Dog Breed Identification](https://www.kaggle.com/c/dog-breed-identification/data)
- [Dokumentasi Kaggle API](https://www.kaggle.com/docs/api)
- Rangkuman ini disusun dari catatan belajar kursus *Complete A.I. & Machine Learning, Data Science Bootcamp* (Udemy).
