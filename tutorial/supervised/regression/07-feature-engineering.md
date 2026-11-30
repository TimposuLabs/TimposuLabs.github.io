---
sidebar_position: 7
title: "Feature Engineering"
---

**Feature engineering** adalah proses membuat fitur baru atau mengubah fitur yang sudah ada.

## Memecah Tanggal Menjadi Fitur

Melalui accessor `.dt`, kita dapat mengambil bagian-bagian tanggal.

```python
df_tmp["saleYear"] = df_tmp.saledate.dt.year
df_tmp["saleMonth"] = df_tmp.saledate.dt.month
df_tmp["saleDay"] = df_tmp.saledate.dt.day
df_tmp["saleDayOfWeek"] = df_tmp.saledate.dt.dayofweek
df_tmp["saleDayOfYear"] = df_tmp.saledate.dt.dayofyear
```

| Fitur | Arti |
|---|---|
| `saleYear` | Tahun penjualan |
| `saleMonth` | Bulan |
| `saleDay` | Tanggal dalam bulan |
| `saleDayOfWeek` | Hari dalam minggu (0 = Senin) |
| `saleDayOfYear` | Hari ke-n dalam setahun |

Fitur seperti ini bisa membantu model menangkap pola musiman atau kebiasaan belanja. Anda juga dapat mencoba atribut lain, misalnya `is_quarter_end`.

```python
df_tmp.head().T
```

**Output:**

```text
                                                                     205615  \
SalesID                                                             1646770
SalePrice                                                            9500.0
MachineID                                                           1126363
ModelID                                                                8434
datasource                                                              132
auctioneerID                                                           18.0
YearMade                                                               1974
...
Differential_Type                                                       NaN
Steering_Controls                                                       NaN
saleYear                                                               1989
saleMonth                                                                 1
saleDay                                                                  31
saleDayOfWeek                                                             1
saleDayOfYear                                                            31
```

Informasi tanggal sudah tersimpan di lima kolom baru, sehingga `saledate` bisa dihapus:

```python
# Sekarang setelah kita memperkaya DataFrame kita dengan fitur tanggal dan waktu, kita dapat menghapus 'saledate'.
df_tmp.drop("saledate", axis=1, inplace=True)
```

## Melihat Sebaran Nilai

```python
# Periksa nilai dari kolom-kolom yang berbeda
df_tmp.state.value_counts()
```

**Output:**

```text
state
Florida           67320
Texas             53110
California        29761
Washington        16222
Georgia           14633
Maryland          13322
Mississippi       13240
...
Rhode Island         83
Puerto Rico          42
Washington DC         2
Name: count, dtype: int64
```

Penjualan terbanyak terjadi di Florida.

## Model-driven EDA

Daripada memeriksa 50 lebih kolom satu per satu, kita bisa langsung mencoba membuat model. Pesan error yang muncul akan menunjukkan apa yang masih harus diperbaiki. Ini disebut **model-driven EDA**.

Target kita berupa angka, jadi kita memakai `RandomForestRegressor`.

```python
from sklearn.ensemble import RandomForestRegressor

model = RandomForestRegressor(
    n_jobs = -1,
    random_state = 42)

model.fit(df_tmp.drop("SalePrice", axis=1), df_tmp["SalePrice"])
```

**Output:**

```text
ValueError: could not convert string to float: 'Low'
```

- `n_jobs=-1` memakai semua core processor.
- `random_state=42` membuat hasil bisa diulang.

Model gagal dilatih karena ada data berupa teks, misalnya `'Low'`.

```python
# Error karena type data tidak sesuai
df_tmp.info()
```

**Output:**

```text
<class 'pandas.DataFrame'>
Index: 412698 entries, 205615 to 409203
Data columns (total 57 columns):
 #   Column                    Non-Null Count   Dtype
---  ------                    --------------   -----
 0   SalesID                   412698 non-null  int64
 1   SalePrice                 412698 non-null  float64
 2   MachineID                 412698 non-null  int64
 3   ModelID                   412698 non-null  int64
 4   datasource                412698 non-null  int64
 5   auctioneerID              392562 non-null  float64
 6   YearMade                  412698 non-null  int64
 7   MachineHoursCurrentMeter  147504 non-null  float64
 8   UsageBand                 73670 non-null   str
 9   fiModelDesc               412698 non-null  str
 10  fiBaseModel               412698 non-null  str
 11  fiSecondaryDesc           271971 non-null  str
 12  fiModelSeries             58667 non-null   str
...
 51  Steering_Controls         71522 non-null   str
 52  saleYear                  412698 non-null  int32
 53  saleMonth                 412698 non-null  int32
 54  saleDay                   412698 non-null  int32
 55  saleDayOfWeek             412698 non-null  int32
 56  saleDayOfYear             412698 non-null  int32
dtypes: float64(3), int32(5), int64(5), str(44)
memory usage: 251.4 MB
```

```python
df_tmp["UsageBand"].dtype
```

**Output:**

```text
<StringDtype(na_value=nan)>
```

Selain teks, banyak juga nilai yang kosong:

```python
df_tmp.isna().sum()
```

**Output:**

```text
SalesID                          0
SalePrice                        0
MachineID                        0
ModelID                          0
datasource                       0
auctioneerID                 20136
YearMade                         0
MachineHoursCurrentMeter    265194
UsageBand                   339028
fiModelDesc                      0
...
saleYear                         0
saleMonth                        0
saleDay                          0
saleDayOfWeek                    0
saleDayOfYear                    0
dtype: int64
```

Ada dua masalah yang harus diselesaikan:

1. Semua data harus berbentuk **numerik**.
2. **Nilai kosong** harus ditangani. Sebagian versi Scikit-Learn dapat menerima `NaN` pada Random Forest, tetapi di project ini kita mengisinya secara eksplisit.
