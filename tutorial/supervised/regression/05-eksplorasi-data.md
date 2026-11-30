---
sidebar_position: 5
title: "Eksplorasi Data"
---

Sekarang kita memuat data dan mengenalinya lewat **Exploratory Data Analysis (EDA)**.

## Memuat Dataset

```python
df = pd.read_csv("data/bluebook-for-bulldozers/TrainAndValid.csv", low_memory=False)
```

Pandas dapat menampilkan peringatan *mixed types* untuk dataset ini. Parameter `low_memory=False` membuat pandas membaca file secara utuh saat menentukan tipe data, sehingga peringatan itu hilang. Konsekuensinya, penggunaan memori bisa lebih besar.

```python
df.info()
```

**Output:**

```text
<class 'pandas.DataFrame'>
RangeIndex: 412698 entries, 0 to 412697
Data columns (total 53 columns):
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
 9   saledate                  412698 non-null  str
 10  fiModelDesc               412698 non-null  str
...
 47  Grouser_Type              102193 non-null  str
 48  Backhoe_Mounting          80712 non-null   str
 49  Blade_Type                81875 non-null   str
 50  Travel_Controls           81877 non-null   str
 51  Differential_Type         71564 non-null   str
 52  Steering_Controls         71522 non-null   str
dtypes: float64(3), int64(5), str(45)
memory usage: 248.8 MB
```

Dataset berisi **412.698 baris** dan **53 kolom**. Banyak kolom memiliki nilai kosong.

## Memeriksa Nilai Kosong

```python
df.isna().sum()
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
saledate                         0
fiModelDesc                      0
fiBaseModel                      0
...
Backhoe_Mounting            331986
Blade_Type                  330823
Travel_Controls             330821
Differential_Type           341134
Steering_Controls           341176
dtype: int64
```

Contohnya, `UsageBand` kosong pada 339.028 baris.

## Melihat Kolom

```python
df.columns
```

**Output:**

```text
Index(['SalesID', 'SalePrice', 'MachineID', 'ModelID', 'datasource',
       'auctioneerID', 'YearMade', 'MachineHoursCurrentMeter', 'UsageBand',
       'saledate', 'fiModelDesc', 'fiBaseModel', 'fiSecondaryDesc',
       'fiModelSeries', 'fiModelDescriptor', 'ProductSize',
       'fiProductClassDesc', 'state', 'ProductGroup', 'ProductGroupDesc',
       'Drive_System', 'Enclosure', 'Forks', 'Pad_Type', 'Ride_Control',
       'Stick', 'Transmission', 'Turbocharged', 'Blade_Extension',
       'Blade_Width', 'Enclosure_Type', 'Engine_Horsepower', 'Hydraulics',
       'Pushblock', 'Ripper', 'Scarifier', 'Tip_Control', 'Tire_Size',
       'Coupler', 'Coupler_System', 'Grouser_Tracks', 'Hydraulics_Flow',
       'Track_Type', 'Undercarriage_Pad_Width', 'Stick_Length', 'Thumb',
       'Pattern_Changer', 'Grouser_Type', 'Backhoe_Mounting', 'Blade_Type',
       'Travel_Controls', 'Differential_Type', 'Steering_Controls'],
      dtype='str')
```

## Tanggal dan Harga Jual

Karena ini data time series, kita ingin melihat hubungan tanggal penjualan dengan harga. Menggambar ratusan ribu titik sekaligus itu berat, jadi kita ambil 1.000 baris pertama.

```python
fig, ax = plt.subplots()
ax.scatter(df["saledate"][:1000], df["SalePrice"][:1000]);
```

![Scatter plot saledate bertipe teks terhadap SalePrice](/img/supervised/regression/scatter-saledate-string.png)

Label sumbu X menumpuk menjadi blok hitam. Penyebabnya, `saledate` masih berupa **teks**, sehingga setiap tanggal dianggap sebagai kategori terpisah. Posisi pada sumbu X mengikuti urutan kemunculan teks, bukan urutan waktu.

```python
df["saledate"][:1000]
```

**Output:**

```text
0      11/16/2006 0:00
1       3/26/2004 0:00
2       2/26/2004 0:00
3       5/19/2011 0:00
4       7/23/2009 0:00
            ...
995     7/16/2009 0:00
996     6/14/2007 0:00
997     9/22/2005 0:00
998     7/28/2005 0:00
999     6/16/2011 0:00
Name: saledate, Length: 1000, dtype: str
```

## Distribusi Harga Jual

```python
df.SalePrice.plot.hist();
```

![Histogram distribusi SalePrice](/img/supervised/regression/histogram-saleprice.png)

Distribusinya **miring ke kanan** (*right-skewed*). Sebagian besar bulldozer terjual dengan harga relatif rendah, dan hanya sedikit yang bernilai di atas 100.000 dolar.

## Parsing Tanggal

Untuk data time series, kita perlu memanfaatkan informasi tanggal sebanyak mungkin. Gunakan `parse_dates` agar pandas membaca kolom tersebut sebagai `datetime`.

```python
# Import data again but this time parse dates
df = pd.read_csv("data/bluebook-for-bulldozers/TrainAndValid.csv",
                 low_memory=False,
                 parse_dates=["saledate"])
```

```python
df.saledate.dtype
```

**Output:**

```text
dtype('<M8[us]')
```

```python
df.saledate[:1000]
```

**Output:**

```text
0     2006-11-16
1     2004-03-26
2     2004-02-26
3     2011-05-19
4     2009-07-23
         ...
995   2009-07-16
996   2007-06-14
997   2005-09-22
998   2005-07-28
999   2011-06-16
Name: saledate, Length: 1000, dtype: datetime64[us]
```

`dtype('<M8[us]')` adalah cara NumPy menuliskan tipe `datetime64[us]`.

Sekarang kita gambar ulang dengan kode yang sama:

```python
fig, ax = plt.subplots()
ax.scatter(df["saledate"][:1000], df["SalePrice"][:1000]);
```

![Scatter plot saledate bertipe datetime terhadap SalePrice](/img/supervised/regression/scatter-saledate-datetime.png)

Sumbu X sekarang terbaca sebagai rentang tahun. Grafik ini hanya memuat 1.000 baris pertama, jadi celah dan pola yang terlihat belum tentu mewakili seluruh dataset.

## Ringkasan

- `df.info()` dan `df.isna().sum()` membantu mengenali tipe data dan nilai kosong.
- Histogram menunjukkan distribusi target.
- `parse_dates` mengubah kolom tanggal menjadi `datetime` sehingga bisa diplot dan diolah dengan benar.
