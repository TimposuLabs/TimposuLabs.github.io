---
sidebar_position: 9
title: "Mengisi Nilai Numerik yang Kosong"
---

Kita mulai dari kolom numerik.

## Mencari Kolom Numerik

```python
for label, content in df_tmp.items():
    if pd.api.types.is_numeric_dtype(content):
        print(label)
```

**Output:**

```text
SalesID
SalePrice
MachineID
ModelID
datasource
auctioneerID
YearMade
MachineHoursCurrentMeter
saleYear
saleMonth
saleDay
saleDayOfWeek
saleDayOfYear
```

```python
df_tmp.ModelID
```

**Output:**

```text
0          8434
1         10150
2          4139
3          8591
4          4089
          ...
412693     5266
412694    19330
412695    17244
412696     3357
412697     4701
Name: ModelID, Length: 412698, dtype: int64
```

## Kolom Numerik yang Memiliki Nilai Kosong

```python
# Check for which numeric columns have null values
for label, content in df_tmp.items():
    if pd.api.types.is_numeric_dtype(content):
        if pd.isnull(content).sum():
            print(label)
```

**Output:**

```text
auctioneerID
MachineHoursCurrentMeter
```

Hanya ada dua kolom: `auctioneerID` dan `MachineHoursCurrentMeter`.

## Mengisi dengan Median

```python
# Isi baris numerik dengan nilai median
for label, content in df_tmp.items():
    if pd.api.types.is_numeric_dtype(content):
        if pd.isnull(content).sum():
            # Tambahkan kolom biner yang memberi tahu kita apakah data tersebut hilang atau tidak.
            df_tmp[label+"_is_missing"] = pd.isnull(content)
            # Isi nilai numerik yang hilang dengan median
            df_tmp[label] = content.fillna(content.median())
```

Ada dua langkah penting:

1. **Membuat kolom penanda `_is_missing`.** Data yang kosong bisa jadi punya arti. Penanda ini menjaga informasi tersebut setelah nilainya diisi.
2. **Mengisi dengan median.** Median lebih tahan terhadap nilai ekstrem (*outlier*) dibanding rata-rata.

Pada dataset ini, median `auctioneerID` adalah **2** dan median `MachineHoursCurrentMeter` adalah **0**.

## Mengapa Median?

Bayangkan 1.000 orang masing-masing membawa 100 dolar. Lalu datang satu orang yang membawa 1 miliar dolar.

```python
# Tunjukkan bagaimana median lebih kuat daripada rata-rata
hundreds = np.full((1000,), 100)
hundreds_billion = np.append(hundreds, 1000000000)
np.mean(hundreds), np.mean(hundreds_billion), np.median(hundreds), np.median(hundreds_billion)
```

**Output:**

```text
(np.float64(100.0),
 np.float64(999100.8991008991),
 np.float64(100.0),
 np.float64(100.0))
```

Urutan hasilnya: mean awal, mean setelah ada outlier, median awal, dan median setelah ada outlier. Mean melonjak dari 100 menjadi sekitar **999.101**, sedangkan median tetap **100**.

## Memeriksa Hasil

Setelah diisi, kode berikut tidak mencetak apa pun karena tidak ada lagi kolom numerik yang kosong:

```python
# Periksa apakah ada nilai numerik null
for label, content in df_tmp.items():
    if pd.api.types.is_numeric_dtype(content):
        if pd.isnull(content).sum():
            print(label)
```

```python
# Periksa berapa banyak contoh yang hilang
df_tmp.auctioneerID_is_missing.value_counts()
```

**Output:**

```text
auctioneerID_is_missing
False    392562
True      20136
Name: count, dtype: int64
```

Jumlah `True` (20.136) sama dengan jumlah nilai `auctioneerID` yang sebelumnya kosong.

```python
df_tmp.isna().sum()
```

**Output:**

```text
SalesID                                     0
SalePrice                                   0
MachineID                                   0
ModelID                                     0
datasource                                  0
auctioneerID                                0
YearMade                                    0
MachineHoursCurrentMeter                    0
UsageBand                              339028
fiModelDesc                                 0
fiBaseModel                                 0
fiSecondaryDesc                        140727
fiModelSeries                          354031
fiModelDescriptor                      337882
...
saleYear                                    0
saleMonth                                   0
saleDay                                     0
saleDayOfWeek                               0
saleDayOfYear                               0
auctioneerID_is_missing                     0
MachineHoursCurrentMeter_is_missing         0
dtype: int64
```

Nilai kosong yang tersisa ada pada kolom non-numerik.

:::note
Pada project ini, median dihitung dari seluruh data, termasuk data 2012 yang nanti menjadi validation. Hal ini dibahas pada materi [Membagi Data](./12-split-data.md).
:::
