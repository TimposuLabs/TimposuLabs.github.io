---
sidebar_position: 8
title: "Mengubah Data Menjadi Kategori"
---

Salah satu cara mengubah teks menjadi angka adalah memakai tipe **category** pada pandas. Referensinya ada di [dokumentasi pandas](https://pandas.pydata.org/pandas-docs/stable/reference/general_utility_functions.html#data-types-related-functionality).

## Mencari Kolom Teks

```python
pd.api.types.is_string_dtype(df_tmp["UsageBand"])
```

**Output:**

```text
True
```

```python
# Temukan kolom yang berisi string
for label, content in df_tmp.items():
    if pd.api.types.is_string_dtype(content):
        print(label)
```

**Output:**

```text
UsageBand
fiModelDesc
fiBaseModel
fiSecondaryDesc
fiModelSeries
fiModelDescriptor
ProductSize
fiProductClassDesc
state
ProductGroup
...
Backhoe_Mounting
Blade_Type
Travel_Controls
Differential_Type
Steering_Controls
```

## Memahami `.items()`

`DataFrame.items()` menghasilkan pasangan **nama kolom** dan **isi kolom**. Cara kerjanya mirip dengan dictionary Python.

```python
# Jika Anda penasaran apa fungsi df.items(), berikut contohnya
random_dict = {"key1": "hello",
               "key2": "world!"}

for key, value in random_dict.items():
    print(f"this is a key: {key}",
          f"this is a value: {value}")
```

**Output:**

```text
this is a key: key1 this is a value: hello
this is a key: key2 this is a value: world!
```

## Mengubah Teks Menjadi Kategori

```python
# Ini akan mengubah semua nilai string menjadi nilai kategori
for label, content in df_tmp.items():
    if pd.api.types.is_string_dtype(content):
        df_tmp[label] = content.astype("category").cat.as_ordered()
```

```python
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
 8   UsageBand                 73670 non-null   category
 9   fiModelDesc               412698 non-null  category
 10  fiBaseModel               412698 non-null  category
...
 51  Steering_Controls         71522 non-null   category
 52  saleYear                  412698 non-null  int32
 53  saleMonth                 412698 non-null  int32
 54  saleDay                   412698 non-null  int32
 55  saleDayOfWeek             412698 non-null  int32
 56  saleDayOfYear             412698 non-null  int32
dtypes: category(44), float64(3), int32(5), int64(5)
memory usage: 55.2 MB
```

Semua kolom teks berubah menjadi `category` (44 kolom), dan penggunaan memori turun dari **251,4 MB** menjadi **55,2 MB**.

## Kode di Balik Kategori

```python
df_tmp.state.cat.categories
```

**Output:**

```text
Index(['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
       'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
       'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
       'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
       'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
       'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
       'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon',
       'Pennsylvania', 'Puerto Rico', 'Rhode Island', 'South Carolina',
       'South Dakota', 'Tennessee', 'Texas', 'Unspecified', 'Utah', 'Vermont',
       'Virginia', 'Washington', 'Washington DC', 'West Virginia', 'Wisconsin',
       'Wyoming'],
      dtype='str')
```

```python
df_tmp.state.cat.codes
```

**Output:**

```text
205615    43
274835     8
141296     8
212552     8
62755      8
          ..
410879     4
412476     4
411927     4
407124     4
409203     4
Length: 412698, dtype: int8
```

Tampilannya tetap berupa teks, tetapi pandas menyimpan setiap kategori sebagai **angka** yang bisa diakses melalui `.cat.codes`. Urutan kategori di sini bersifat alfabetis. `as_ordered()` hanya menandai kategori sebagai berurutan, bukan berarti urutan itu bermakna.

## Rasio Nilai Kosong

```python
# Check missing data
df_tmp.isnull().sum()/len(df_tmp)
```

**Output:**

```text
SalesID                     0.000000
SalePrice                   0.000000
MachineID                   0.000000
ModelID                     0.000000
datasource                  0.000000
auctioneerID                0.048791
YearMade                    0.000000
MachineHoursCurrentMeter    0.642586
UsageBand                   0.821492
fiModelDesc                 0.000000
fiBaseModel                 0.000000
fiSecondaryDesc             0.340993
...
saleYear                    0.000000
saleMonth                   0.000000
saleDay                     0.000000
saleDayOfWeek               0.000000
saleDayOfYear               0.000000
dtype: float64
```

## Menyimpan Hasil Sementara

```python
# Export current tmp dataframe
df_tmp.to_csv("data/bluebook-for-bulldozers/train_tmp.csv",
              index=False)
```

```python
# Import processed data
df_tmp = pd.read_csv("data/bluebook-for-bulldozers/train_tmp.csv",
                     low_memory=False)
df_tmp.head().T
```

**Output:**

```text
                                                                          0  \
SalesID                                                             1646770
SalePrice                                                            9500.0
MachineID                                                           1126363
ModelID                                                                8434
datasource                                                              132
auctioneerID                                                           18.0
YearMade                                                               1974
MachineHoursCurrentMeter                                                NaN
UsageBand                                                               NaN
fiModelDesc                                                            TD20
fiBaseModel                                                            TD20
fiSecondaryDesc                                                         NaN
fiModelSeries                                                           NaN
...
```

:::warning
CSV tidak menyimpan tipe `category`. Setelah file dimuat ulang, kolom tersebut kembali menjadi teks. Karena itu, pada materi berikutnya kolom teks diubah dengan `pd.Categorical()`. Jika ingin mempertahankan tipe data, pertimbangkan format Parquet atau pickle. File pickle hanya boleh dimuat dari sumber tepercaya.
:::

Nilai kosongnya masih ada:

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
saleMonth                        0
saleDay                          0
saleDayOfWeek                    0
saleDayOfYear                    0
dtype: int64
```
