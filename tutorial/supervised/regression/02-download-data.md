---
sidebar_position: 2
title: "Mengunduh Dataset"
---

Project machine learning tidak bisa berjalan tanpa data. Pada materi ini, kita akan mengenal dataset yang digunakan dan cara mendapatkannya.

## Sumber Dataset

Data berasal dari kompetisi Kaggle [Bluebook for Bulldozers](https://www.kaggle.com/c/bluebook-for-bulldozers/data). Tujuan kompetisinya adalah memprediksi harga lelang alat berat.

:::info
Proses unduh di Kaggle dapat berubah dari waktu ke waktu. Untuk mengunduh, Anda perlu akun Kaggle dan biasanya harus menyetujui aturan kompetisi. Jika tampilan Kaggle berbeda, ikuti petunjuk terbaru di halamannya.
:::

## Pembagian Dataset

| File | Rentang waktu | Kegunaan |
|---|---|---|
| `Train.csv` | Sampai akhir 2011 | Melatih model |
| `Valid.csv` | 1 Januari – 30 April 2012 | Validasi |
| `Test.csv` | 1 Mei – November 2012 | Pengujian akhir kompetisi |

Selain itu tersedia:

- `TrainAndValid.csv`, yaitu gabungan data training dan validation.
- `Data Dictionary.xlsx`, yaitu penjelasan arti setiap kolom. File ini bisa dibuka dengan Excel atau Google Sheets.

Ketiga set dipisahkan **berdasarkan waktu**. Validation berisi data setelah training, dan test berisi data setelah validation.

Pada project ini kita memakai `TrainAndValid.csv`, lalu membuat sendiri pembagian training dan validation. Dengan begitu, kita berlatih membagi data time series seperti pada project nyata.

## Struktur Folder

Ekstrak file yang diunduh, lalu letakkan di dalam folder `data` pada folder project:

```text
belajar-regression(data-series)/
├── data/
│   └── bluebook-for-bulldozers/
│       ├── Data Dictionary.xlsx
│       ├── Train.csv
│       ├── TrainAndValid.csv
│       ├── Valid.csv
│       └── Test.csv
└── demo-regression-data-series.ipynb
```

:::tip
File datanya besar (`TrainAndValid.csv` sekitar 120 MB). Masukkan folder `data/` ke `.gitignore` agar tidak ikut ter-commit.
:::

## Ringkasan

- Dataset berasal dari kompetisi Kaggle Bluebook for Bulldozers.
- Training, validation, dan test dipisahkan berdasarkan waktu.
- Kita akan memakai `TrainAndValid.csv` dan membaginya sendiri.
