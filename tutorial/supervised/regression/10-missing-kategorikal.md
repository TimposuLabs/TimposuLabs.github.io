---
sidebar_position: 10
title: "Mengisi Data Kategorikal"
---

Sekarang kita menangani kolom non-numerik.

## Mencari Kolom Non-numerik

```python
# Periksa kolom yang bukan numerik
for label, content in df_tmp.items():
    if not pd.api.types.is_numeric_dtype(content):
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

## Mengubah Menjadi Angka

```python
# Siapkan dictionary untuk menampung kolom baru dan kolom yang diubah
new_cols = {}

for label, content in df_tmp.items():
    if not pd.api.types.is_numeric_dtype(content):
        # Simpan kolom biner _is_missing ke dictionary
        new_cols[label + "_is_missing"] = pd.isnull(content)
        # Ubah kategori menjadi angka dan tambahkan +1
        df_tmp[label] = pd.Categorical(content).codes + 1

# Gabungkan semua kolom baru sekaligus dan hindari fragmentasi memori
df_tmp = pd.concat([df_tmp, pd.DataFrame(new_cols, index=df_tmp.index)], axis=1)
```

Untuk setiap kolom non-numerik, kode ini:

1. Membuat penanda `_is_missing`.
2. Mengubah isi kolom menjadi kode kategori, lalu **menambah 1**.

Pandas memberi kode **-1** pada nilai kosong. Setelah ditambah 1, nilai kosong menjadi **0**, dan kategori lainnya dimulai dari 1.

Kolom penanda ditampung dulu di dictionary `new_cols`, lalu digabung sekaligus dengan `pd.concat()` untuk menghindari fragmentasi memori.

:::warning
`pd.Categorical()` menentukan kode **berdasarkan nilai yang ada pada data yang sedang diproses**. Jika data lain diproses terpisah, teks yang sama bisa mendapat kode berbeda. Ini penting saat memproses data test pada materi [Preprocessing Data Test](./17-preprocessing-test-data.md).
:::

## Memeriksa Hasil

```python
df_tmp.info()
```

**Output:**

```text
<class 'pandas.DataFrame'>
RangeIndex: 412698 entries, 0 to 412697
Columns: 103 entries, SalesID to Steering_Controls_is_missing
dtypes: bool(46), float64(3), int16(4), int64(10), int8(40)
memory usage: 77.9 MB
```

DataFrame sekarang punya **103 kolom**.

```python
df_tmp.head().T
```

**Output:**

```text
                                    0        1        2        3        4
SalesID                       1646770  1821514  1505138  1671174  1329056
SalePrice                      9500.0  14000.0  50000.0  16000.0  22000.0
MachineID                     1126363  1194089  1473654  1327630  1336053
ModelID                          8434    10150     4139     8591     4089
datasource                        132      132      132      132      132
...                               ...      ...      ...      ...      ...
Backhoe_Mounting_is_missing     False     True    False     True    False
Blade_Type_is_missing           False     True    False     True    False
Travel_Controls_is_missing      False     True    False     True    False
Differential_Type_is_missing     True    False     True    False     True
Steering_Controls_is_missing     True    False     True    False     True

[103 rows x 5 columns]
```

```python
df_tmp.isna().sum()
```

**Output:**

```text
SalesID                         0
SalePrice                       0
MachineID                       0
ModelID                         0
datasource                      0
                               ..
Backhoe_Mounting_is_missing     0
Blade_Type_is_missing           0
Travel_Controls_is_missing      0
Differential_Type_is_missing    0
Steering_Controls_is_missing    0
Length: 103, dtype: int64
```

Semua data sudah numerik atau boolean, dan tidak ada lagi nilai kosong. Data siap digunakan untuk melatih model.
