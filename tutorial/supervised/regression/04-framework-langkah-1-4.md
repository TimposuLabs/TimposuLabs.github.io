---
sidebar_position: 4
title: "Framework Langkah 1–4"
---

Sebelum menulis kode, kita menyusun kerangka notebook dengan sel Markdown. Notebook yang terstruktur memudahkan orang lain, termasuk diri kita di masa depan, memahami isi project.

Judul notebook:

```markdown
# 🚜 Prediksi Harga Penjualan Bulldozers menggunakan Machine Learning
```

## 1. Problem Definition

> Seberapa akurat kita dapat memprediksi harga jual bulldozer di masa depan, berdasarkan karakteristiknya dan data harga jual bulldozer serupa sebelumnya?

## 2. Data

Data diunduh dari kompetisi Kaggle [Bluebook for Bulldozers](https://www.kaggle.com/c/bluebook-for-bulldozers/data). Rincian file ada pada materi [Mengunduh Dataset](./02-download-data.md).

## 3. Evaluation

Metrik kompetisi ini adalah **RMSLE** (*Root Mean Squared Log Error*) antara harga lelang aktual dan harga prediksi. Informasi lengkapnya ada di halaman [evaluasi kompetisi](https://www.kaggle.com/c/bluebook-for-bulldozers/overview/evaluation).

RMSLE mengukur kesalahan, sehingga nilainya harus **sekecil mungkin**.

## 4. Features

Kaggle menyediakan **data dictionary** yang menjelaskan semua fitur. Anda dapat melihatnya di [Google Sheets](https://docs.google.com/spreadsheets/d/18ly-bLR8sbDJLITkWG7ozKm8l3RyieQ2Fpgix-beSYI/edit?usp=sharing) atau membuka file `Data Dictionary.xlsx`.

Beberapa contoh fitur:

| Kolom | Arti singkat |
|---|---|
| `SalesID` | ID unik sebuah transaksi penjualan |
| `MachineID` | ID mesin. Satu mesin bisa terjual lebih dari sekali |
| `SalePrice` | Harga jual dalam dolar AS (**target**) |
| `saledate` | Tanggal penjualan |
| `YearMade` | Tahun pembuatan mesin |
| `ProductSize` | Kelompok ukuran produk |
| `UsageBand` | Tingkat pemakaian: Low, Medium, atau High |

:::note
Pada project nyata, definisi masalah, sumber data, metrik, dan data dictionary tidak selalu tersedia sejak awal. Sering kali kita harus menyusunnya sendiri.
:::
