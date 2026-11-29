---
sidebar_position: 18
title: "Membuat Prediksi"
---

Setelah format dan kode kategori data test sama dengan data training, kita bisa membuat prediksi.

```python
# Make predictions on the test data
test_preds = ideal_model.predict(df_test)
```

```python
test_preds
```

**Output:**

```text
array([16047.48293446, 29782.59852252, 48054.1423158 , ...,
       11559.48120604, 12972.32053856, 29687.99154357], shape=(12457,))
```

Hasilnya berupa 12.457 prediksi harga.

## Format Submission Kaggle

Kaggle meminta file berisi dua kolom: ID penjualan dan harga prediksi.

```python
# Format prediksi ke dalam format yang sama seperti yang diinginkan Kaggle
df_preds = pd.DataFrame()
df_preds["SalesID"] = df_test["SalesID"]
df_preds["SalePrice"] = test_preds
df_preds
```

**Output:**

```text
       SalesID     SalePrice
0      1227829  16047.482934
1      1227844  29782.598523
2      1227847  48054.142316
3      1227848  96552.506541
4      1227863  27866.934176
...        ...           ...
12452  6643171  49391.353786
12453  6643173   9861.206100
12454  6643184  11559.481206
12455  6643186  12972.320539
12456  6643196  29687.991544

[12457 rows x 2 columns]
```

:::note
Nama kolom harus persis `SalePrice`, sama dengan header pada file contoh kompetisi `median_benchmark.csv`.
:::

## Menyimpan ke CSV

```python
# Export prediction data
df_preds.to_csv("data/bluebook-for-bulldozers/test_predictions.csv", index=False)
```

`Test.csv` tidak menyertakan harga asli, sehingga di sini kita tidak menilai akurasi prediksinya. Evaluasi kita tetap bersumber dari validation set.

## Mengapa Preprocessing yang Konsisten Penting?

Kami membandingkan prediksi di atas dengan prediksi dari model yang sama, tetapi data test-nya [dikodekan secara terpisah](./17-preprocessing-test-data.md):

| Perbandingan pada 12.457 baris | Nilai |
|---|---|
| Rata-rata selisih absolut | sekitar 7.162 dolar |
| Median selisih absolut | sekitar 3.437 dolar |
| Selisih terbesar | sekitar 84.189 dolar |
| Prediksi yang berbeda lebih dari 10% | 64,0% |

Angka ini menunjukkan **seberapa besar prediksinya berubah**, bukan seberapa besar akurasinya membaik. Persentase dihitung relatif terhadap prediksi yang sudah diperbaiki. Perubahan sebesar ini terjadi tanpa satu pun pesan error.
