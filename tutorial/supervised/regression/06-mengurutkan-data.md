---
sidebar_position: 6
title: "Mengurutkan Data Time Series"
---

## Melihat Semua Kolom

Jika kolom terlalu banyak, Jupyter memotong tampilannya dengan `...`. Gunakan *transpose* (`.T`) agar kolom tampil sebagai baris.

```python
df.head().T
```

**Output:**

```text
                                                                 0  \
SalesID                                                    1139246
SalePrice                                                  66000.0
MachineID                                                   999089
ModelID                                                       3157
datasource                                                     121
auctioneerID                                                   3.0
YearMade                                                      2004
MachineHoursCurrentMeter                                      68.0
UsageBand                                                      Low
saledate                                       2006-11-16 00:00:00
fiModelDesc                                                   521D
fiBaseModel                                                    521
fiSecondaryDesc                                                  D
fiModelSeries                                                  NaN
fiModelDescriptor                                              NaN
ProductSize                                                    NaN
fiProductClassDesc        Wheel Loader - 110.0 to 120.0 Horsepower
...
```

## Urutan Tanggal Awal

```python
df.saledate.head(20)
```

**Output:**

```text
0    2006-11-16
1    2004-03-26
2    2004-02-26
3    2011-05-19
4    2009-07-23
5    2008-12-18
6    2004-08-26
7    2005-11-17
8    2009-08-27
9    2007-08-09
10   2008-08-21
11   2006-08-24
12   2005-10-20
13   2006-01-26
14   2006-01-03
15   2006-11-16
16   2007-06-14
17   2010-01-28
18   2006-03-09
19   2005-11-17
Name: saledate, dtype: datetime64[us]
```

Tanggalnya masih acak.

## Mengurutkan Berdasarkan `saledate`

Pada time series, kita memakai data masa lalu untuk memprediksi masa depan. Karena itu, data sebaiknya diurutkan berdasarkan waktu.

```python
# Sort DataFrame in date order
df.sort_values(by=["saledate"], inplace=True, ascending=True)
df.saledate.head(20)
```

**Output:**

```text
205615   1989-01-17
274835   1989-01-31
141296   1989-01-31
212552   1989-01-31
62755    1989-01-31
54653    1989-01-31
81383    1989-01-31
204924   1989-01-31
135376   1989-01-31
113390   1989-01-31
113394   1989-01-31
116419   1989-01-31
32138    1989-01-31
127610   1989-01-31
76171    1989-01-31
127000   1989-01-31
128130   1989-01-31
127626   1989-01-31
55455    1989-01-31
55454    1989-01-31
Name: saledate, dtype: datetime64[us]
```

- `ascending=True` mengurutkan dari tanggal paling lama.
- `inplace=True` mengubah DataFrame secara langsung.

Angka di sebelah kiri adalah **index asli**. Baris dengan index `205615` sekarang berada di posisi pertama karena tanggalnya paling awal, yaitu 17 Januari 1989.

## Membuat Salinan DataFrame

```python
# Make a copy of the original DataFrame to perform edits on
df_tmp = df.copy()
```

Kita akan mengubah `df_tmp`, sedangkan `df` tetap dipertahankan. Jika ada kesalahan, kita bisa kembali ke `df`.
