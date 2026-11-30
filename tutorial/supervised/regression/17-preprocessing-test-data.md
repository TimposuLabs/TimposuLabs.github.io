---
sidebar_position: 17
title: "Preprocessing Data Test"
---

Sekarang kita akan memprediksi data test, yaitu data mulai Mei 2012.

## Memuat Data Test

```python
# Import the test data
df_test = pd.read_csv("data/bluebook-for-bulldozers/Test.csv",
                      low_memory=False,
                      parse_dates=["saledate"])

df_test.head()
```

Data test tidak memiliki `SalePrice` karena kolom itulah yang akan diprediksi.

:::note
Pada data test terlihat ada `YearMade` bernilai **1000**. Nilai ini tidak masuk akal untuk tahun pembuatan. Pada `TrainAndValid.csv` juga ada 39.391 baris dengan nilai yang sama. Kemungkinan ini penanda data yang tidak diketahui, sehingga layak ditangani saat eksperimen lanjutan.
:::

## Mencoba Prediksi Langsung

```python
# Make predictions on the test dataset
test_preds = ideal_model.predict(df_test)
```

**Output:**

```text
ValueError: The feature names should match those that were passed during fit.
Feature names unseen at fit time:
- saledate
Feature names seen at fit time, yet now missing:
- Backhoe_Mounting_is_missing
- Blade_Extension_is_missing
- Blade_Type_is_missing
- Blade_Width_is_missing
- Coupler_System_is_missing
- ...
```

Format data test harus **sama persis** dengan data saat model dilatih.

> Transformasi yang dilakukan pada data training harus dilakukan juga pada data test.

## Jebakan: Kode Kategori yang Tidak Konsisten

Cara yang tampak wajar adalah menyalin langkah preprocessing, lalu menjalankannya pada data test:

```python
# JANGAN dilakukan pada data test
df[label] = pd.Categorical(content).codes + 1
```

:::danger
`pd.Categorical()` membuat kode berdasarkan nilai yang ada **pada data yang sedang diproses**. Jika dijalankan terpisah pada data test, teks yang sama bisa mendapat kode berbeda dari data training. Tidak ada pesan error, bahkan jumlah kolomnya bisa terlihat benar, tetapi model salah membaca fiturnya.
:::

Contoh pada kolom `fiModelDesc` jika data test diproses terpisah:

| Nilai | Kode di training | Kode di test |
|---|---|---|
| `580G` | 1071 | 499 |
| `936` | 1726 | 831 |
| `EC210BLC` | 2509 | 1177 |

Persentase baris test tidak kosong yang kodenya berbeda dari data training, pada beberapa kolom yang diperiksa:

| Kolom | Baris dengan kode berbeda |
|---|---|
| `fiModelDesc` | 100% |
| `fiBaseModel` | 100% |
| `fiSecondaryDesc` | 100% |
| `state` | 83,5% |
| `Enclosure` | 73,8% |
| `fiProductClassDesc` | 63,7% |
| `UsageBand`, `ProductSize` | 0% |

Angka 100% adalah hasil pembulatan satu desimal. Masalah serupa terjadi pada median: median harus berasal dari data training, bukan dari data test.

## Menyimpan Median dan Kategori Training

Solusinya adalah menyimpan median dan daftar kategori dari data training **sebelum** nilai kosong diisi. Di sini, datanya diambil dari `train_tmp.csv`.

```python
# Simpan median dan daftar kategori dari data training (sebelum nilai kosong diisi)
train_raw = pd.read_csv("data/bluebook-for-bulldozers/train_tmp.csv",
                        low_memory=False)

numeric_medians = {}
category_maps = {}

for label, content in train_raw.drop("SalePrice", axis=1).items():
    if pd.api.types.is_numeric_dtype(content):
        numeric_medians[label] = content.median()
    else:
        category_maps[label] = pd.Categorical(content).categories

len(numeric_medians), len(category_maps)
```

**Output:**

```text
(12, 44)
```

Ada 12 kolom numerik dan 44 kolom kategori.

:::note
`train_tmp.csv` berisi seluruh `TrainAndValid.csv`, termasuk data 2012. Pilihan ini dibuat agar pemetaannya cocok dengan data yang dipakai untuk melatih model. Untuk menghindari [data leakage](./12-split-data.md), hitung median dan kategori hanya dari training set, lalu proses ulang data dan latih ulang modelnya.
:::

## Membuat Fungsi Preprocessing

```python
def preprocess_data(df, columns):
    """
    Memproses data baru memakai median dan kategori dari data training,
    lalu menyamakan susunan kolomnya dengan `columns`.
    """
    df = df.copy()

    df["saleYear"] = df.saledate.dt.year
    df["saleMonth"] = df.saledate.dt.month
    df["saleDay"] = df.saledate.dt.day
    df["saleDayOfWeek"] = df.saledate.dt.dayofweek
    df["saleDayOfYear"] = df.saledate.dt.dayofyear
    df = df.drop("saledate", axis=1)

    new_cols = {}

    # Isi nilai numerik yang kosong dengan median data training
    for label, median in numeric_medians.items():
        if label + "_is_missing" in columns:
            new_cols[label + "_is_missing"] = df[label].isnull()
        df[label] = df[label].fillna(median)

    # Ubah kategori menjadi angka dengan pemetaan data training
    for label, categories in category_maps.items():
        new_cols[label + "_is_missing"] = df[label].isnull()
        # Nilai kosong dan kategori baru menghasilkan -1, lalu menjadi 0
        df[label] = categories.get_indexer(df[label]) + 1

    df = pd.concat([df, pd.DataFrame(new_cols, index=df.index)], axis=1)

    return df[columns]
```

Bagian pentingnya:

- **`df.copy()`** menjaga DataFrame asli agar tidak ikut berubah.
- **`numeric_medians`** mengisi nilai numerik kosong dengan median data training.
- **`categories.get_indexer()`** mencari posisi setiap nilai pada daftar kategori training. Nilai kosong dan kategori yang belum pernah ada menghasilkan `-1`, sehingga menjadi `0` setelah ditambah 1.
- **`df[columns]`** menyamakan susunan kolom dengan `X_train`. Kolom penanda seperti `auctioneerID_is_missing` tetap dibuat walaupun data test tidak punya nilai kosong di kolom tersebut.

## Memproses Data Test

```python
# Process the test data
df_test = preprocess_data(df_test, X_train.columns)
df_test.head()
```

**Output:**

```text
   SalesID  MachineID  ModelID  datasource  auctioneerID  YearMade  \
0  1227829    1006309     3168         121             3      1999
1  1227844    1022817     7271         121             3      1000
2  1227847    1031560    22805         121             3      2004
3  1227848      56204     1269         121             3      2006
4  1227863    1053887    22312         121             3      2005

   MachineHoursCurrentMeter  UsageBand  fiModelDesc  fiBaseModel  ...  \
...
```

## Memeriksa Hasil

```python
# Pastikan format data test sama dengan data training
print("Shape:", df_test.shape)
print("Kolom yang hilang:", set(X_train.columns) - set(df_test.columns))
print("Urutan kolom sama:", list(df_test.columns) == list(X_train.columns))
print("Jumlah nilai kosong:", df_test.isna().sum().sum())
```

**Output:**

```text
Shape: (12457, 102)
Kolom yang hilang: set()
Urutan kolom sama: True
Jumlah nilai kosong: 0
```

Jumlah kolom, nama, dan urutannya sama dengan `X_train`. Jumlah kolom yang cocok saja belum cukup, jadi kita juga memeriksa kode kategorinya:

```python
# Pastikan kode kategori sama: baris pertama data test berisi model "580G"
kode_training = category_maps["fiModelDesc"].get_loc("580G") + 1
kode_test = df_test["fiModelDesc"].iloc[0]
print("Kode di training:", kode_training)
print("Kode di test    :", kode_test)
```

**Output:**

```text
Kode di training: 1071
Kode di test    : 1071
```

Nilai `580G` sekarang mendapat kode yang sama. Data test siap diprediksi.

:::tip
Fungsi ini juga sudah diuji pada data training mentah. Hasil ke-102 kolomnya identik dengan data dari langkah preprocessing training.

Untuk project baru, pertimbangkan `Pipeline` dan `OrdinalEncoder` dari Scikit-Learn. Keduanya menyimpan pemetaan saat `fit()` dan memakainya kembali saat `predict()`.
:::
