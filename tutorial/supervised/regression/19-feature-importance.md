---
sidebar_position: 19
title: "Feature Importance"
---

**Feature importance** menunjukkan fitur mana yang paling banyak dipakai model untuk memprediksi **target**, yaitu `SalePrice`.

## Mengambil Nilai Importance

```python
# Temukan fitur-fitur penting dari model terbaik.
ideal_model.feature_importances_
```

**Output:**

```text
array([3.39445533e-02, 1.81148281e-02, 4.09167072e-02, 1.70752171e-03,
       3.40797459e-03, 2.08200698e-01, 2.95067052e-03, 1.10113725e-03,
       4.16122668e-02, 4.71911805e-02, 6.23815431e-02, 4.67433955e-03,
       1.52524442e-02, 1.52517337e-01, 4.72224713e-02, 5.96817956e-03,
       1.29351899e-03, 2.78088439e-03, 2.37248769e-03, 6.17114453e-02,
       8.13525488e-04, 3.61873268e-05, 9.19098115e-04, 2.23170993e-04,
...
       2.92071004e-04, 3.11923094e-05, 1.56873538e-04, 2.87205987e-05,
       3.80543083e-05, 2.55045807e-04, 1.66878572e-04, 2.10341792e-04,
       1.26024842e-04, 9.40663015e-05])
```

Ada satu nilai untuk setiap fitur, total **102** nilai, sesuai urutan kolom `X_train`.

## Memvisualisasikan

```python
# Fungsi pembantu untuk memplot kepentingan fitur
def plot_features(columns, importances, n=20):
    df = (pd.DataFrame({"features": columns,
                        "feature_importances": importances})
          .sort_values("feature_importances", ascending=False)
          .reset_index(drop=True))
    
    # Plot the dataframe
    fig, ax = plt.subplots()
    ax.barh(df["features"][:n], df["feature_importances"][:20])
    ax.set_ylabel("Features")
    ax.set_xlabel("Feature importance")
    ax.invert_yaxis()
```

```python
plot_features(X_train.columns, ideal_model.feature_importances_)
```

![Grafik 20 fitur terpenting pada model Random Forest](/img/supervised/regression/feature-importance.png)

:::tip
Di kode notebook, `df["feature_importances"][:20]` ditulis tetap 20. Jika `n` diubah, plot akan error karena panjang datanya tidak sama. Gunakan `[:n]` pada keduanya:

```python
ax.barh(df["features"][:n], df["feature_importances"][:n])
```
:::

## Membaca Hasil

Lima fitur teratas pada model ini:

1. **`YearMade`**: tahun pembuatan mesin, sekitar 0,21.
2. **`ProductSize`**: ukuran produk, sekitar 0,15.
3. **`saleYear`**: tahun penjualan.
4. **`fiSecondaryDesc`**: bagian dari deskripsi model.
5. **`Enclosure`**: jenis kabin mesin.

Untuk memahami sebuah fitur, lihat data dictionary dan sebaran nilainya. Contohnya `Enclosure`:

```python
df["Enclosure"].value_counts()
```

**Output:**

```text
Enclosure
OROPS                  177971
EROPS                  141769
EROPS w AC              92601
EROPS AC                   18
NO ROPS                     3
None or Unspecified         2
Name: count, dtype: int64
```

:::warning Hati-hati dalam menafsirkan
- Importance **bukan bukti sebab-akibat**. Nilai tinggi hanya berarti model banyak memakai fitur tersebut.
- Importance bawaan Random Forest (*impurity-based*) cenderung menguntungkan fitur dengan banyak nilai unik. Karena dihitung dari data training, fitur yang dinilai penting belum tentu berguna pada data baru.
- `SalesID` dan `MachineID` masuk 20 besar, padahal keduanya hanya ID. Coba latih model tanpa `SalesID`, lalu bandingkan hasilnya.

Sebagai pembanding, gunakan `permutation_importance` pada validation set:

```python
from sklearn.inspection import permutation_importance

result = permutation_importance(ideal_model, X_valid, y_valid,
                                n_repeats=5, random_state=42, n_jobs=-1)
```
:::

## Pertanyaan Penutup

Mengapa mengetahui fitur penting itu bermanfaat? Beberapa kemungkinannya:

- Memeriksa apakah pola yang dipakai model masuk akal menurut ahli di bidangnya.
- Menemukan fitur yang mencurigakan, misalnya ID atau sumber leakage.
- Menentukan data yang perlu dikumpulkan dengan lebih teliti.
- Menjelaskan hasil kepada klien atau tim.

## Tantangan Lanjutan

1. Perbaiki [data leakage](./12-split-data.md): hitung median dan kategori hanya dari training set, latih ulang modelnya, lalu bandingkan hasilnya.
2. Jalankan `RandomizedSearchCV` dengan `n_iter` lebih besar dan `TimeSeriesSplit`.
3. Coba model regression lain. Lihat bagian regression pada [peta estimator Scikit-Learn](https://scikit-learn.org/stable/machine_learning_map.html), atau coba [CatBoost](https://catboost.ai/) dan [XGBoost](https://xgboost.ai/).

## Ringkasan Project

Kita sudah menyelesaikan project regression dari awal sampai akhir:

1. Memahami masalah, data, metrik, dan fitur.
2. Melakukan EDA dan feature engineering dari tanggal.
3. Mengubah data menjadi numerik dan mengisi nilai kosong.
4. Membagi data berdasarkan waktu.
5. Mengevaluasi model dengan MAE, RMSLE, dan R².
6. Bereksperimen pada subset, lalu melatih model pada seluruh data training.
7. Memproses data test, membuat prediksi, dan membaca feature importance.

Model ideal di notebook mencapai **RMSLE validation 0,245** dan **R² 0,882**, dengan catatan evaluasi seperti dibahas pada materi [model ideal](./16-improving-hyperparameters.md).
