---
sidebar_position: 11
title: "Melatih Model Pertama"
---

Sebelum melatih model, kita lihat data untuk terakhir kali.

```python
df_tmp.head()
```

**Output:**

```text
   SalesID  SalePrice  MachineID  ModelID  datasource  auctioneerID  YearMade  \
0  1646770     9500.0    1126363     8434         132          18.0      1974
1  1821514    14000.0    1194089    10150         132          99.0      1980
2  1505138    50000.0    1473654     4139         132          99.0      1978
3  1671174    16000.0    1327630     8591         132          99.0      1980
4  1329056    22000.0    1336053     4089         132          99.0      1984

   MachineHoursCurrentMeter  UsageBand  fiModelDesc  ...  \
0                       0.0          0         4593  ...
1                       0.0          0         1820  ...
2                       0.0          0         2348  ...
3                       0.0          0         1819  ...
4                       0.0          0         2119  ...

...
3                         False
4                          True

[5 rows x 103 columns]
```

```python
len(df_tmp)
```

**Output:**

```text
412698
```

## Melatih Model

`%%time` adalah *magic command* Jupyter untuk mengukur waktu eksekusi satu sel.

```python
%%time
# Instantiate model
model = RandomForestRegressor(n_jobs=-1,
                              random_state=42)

# Fit the model
model.fit(df_tmp.drop("SalePrice", axis=1), df_tmp["SalePrice"])
```

**Output:**

```text
CPU times: total: 29min 6s
Wall time: 2min 7s
RandomForestRegressor(n_jobs=-1, random_state=42)
```

Di komputer yang menjalankan notebook ini, training memakan waktu sekitar **2 menit 7 detik** (*wall time*). Waktu di komputer Anda bisa berbeda.

## Skor Model

```python
# Score the model
model.score(df_tmp.drop("SalePrice", axis=1), df_tmp["SalePrice"])
```

**Output:**

```text
0.9875468079970562
```

Untuk regression, `score()` mengembalikan **R²** (koefisien determinasi):

- **1,0** berarti prediksi sempurna.
- **0** setara dengan selalu menebak rata-rata target.
- **Negatif** berarti lebih buruk daripada menebak rata-rata.

Skor **0,988** terlihat luar biasa.

:::tip Pertanyaan
Mengapa skor ini **tidak bisa diandalkan**? Coba pikirkan sebelum lanjut ke materi berikutnya.
:::

Karena waktu antar-eksperimen berharga, kita juga perlu mempercepat training. Caranya dibahas pada materi [Eksperimen pada Subset Data](./14-subset-data.md).
