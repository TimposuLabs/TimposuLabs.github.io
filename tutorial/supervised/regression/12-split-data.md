---
sidebar_position: 12
title: "Membagi Data Berdasarkan Waktu"
---

Skor 0,988 tidak bisa diandalkan karena model **diuji dengan data yang sama dengan data latihnya**. Ibaratnya, soal ujian diambil persis dari buku latihan. Yang kita butuhkan adalah kemampuan **generalisasi**, yaitu performa pada data yang belum pernah dilihat.

## Split Time Series

Data time series tidak boleh diacak sembarangan. Mengikuti pembagian kompetisi:

- **Training:** data sebelum 2012
- **Validation:** data tahun 2012

```python
df_tmp.saleYear
```

**Output:**

```text
0         1989
1         1989
2         1989
3         1989
4         1989
          ...
412693    2012
412694    2012
412695    2012
412696    2012
412697    2012
Name: saleYear, Length: 412698, dtype: int64
```

```python
df_tmp.saleYear.value_counts()
```

**Output:**

```text
saleYear
2009    43849
2008    39767
2011    35197
2010    33390
2007    32208
...
1993     6303
1992     5519
1991     5109
1989     4806
1990     4529
Name: count, dtype: int64
```

```python
# Split data into training and validation
df_val = df_tmp[df_tmp.saleYear == 2012]
df_train = df_tmp[df_tmp.saleYear != 2012]

len(df_val), len(df_train)
```

**Output:**

```text
(11573, 401125)
```

Validation berisi **11.573** baris dan training berisi **401.125** baris.

## Memisahkan Fitur dan Target

```python
# Split data into X & y
X_train, y_train = df_train.drop("SalePrice", axis=1), df_train.SalePrice
X_valid, y_valid = df_val.drop("SalePrice", axis=1), df_val.SalePrice

X_train.shape, y_train.shape, X_valid.shape, y_valid.shape
```

**Output:**

```text
((401125, 102), (401125,), (11573, 102), (11573,))
```

```python
y_train
```

**Output:**

```text
0          9500.0
1         14000.0
2         50000.0
3         16000.0
4         22000.0
           ...
401120    29000.0
401121    11000.0
401122    11000.0
401123    18000.0
401124    13500.0
Name: SalePrice, Length: 401125, dtype: float64
```

## Tantangan: Mengisi Data Sebelum Split

Kita mengisi nilai kosong **sebelum** membagi data. Kodenya berjalan lancar, tetapi ada masalah.

Tujuan model adalah memakai masa lalu untuk memprediksi masa depan. Karena median dihitung dari seluruh data, informasi dari validation set (masa depan) ikut masuk ke data training. Ini disebut **data leakage**, dan akibatnya hasil evaluasi bisa terlalu optimistis.

Urutan yang lebih aman:

1. **Bagi data** menjadi training dan validation.
2. **Hitung median hanya dari training set.**
3. Pakai median tersebut untuk mengisi training **dan** validation.
4. Pakai pemetaan kategori yang **sama** untuk semua set. Cara yang aman adalah menentukannya dari training set, lalu memberi kode khusus pada kategori baru.

:::note
Output pada seri ini mengikuti urutan di notebook, yaitu mengisi data sebelum split. Perbaikan di atas belum dijalankan, sehingga pengaruhnya terhadap skor belum diukur.
:::
