---
sidebar_position: 15
title: "Hyperparameter Tuning dengan RandomizedSearchCV"
---

Kita mencari kombinasi **hyperparameter** yang lebih baik dengan `RandomizedSearchCV`. Metode ini mencoba sejumlah kombinasi acak dari ruang parameter yang kita tentukan.

```python
%%time
from sklearn.model_selection import RandomizedSearchCV

# Different RandomForestRegressor hyperparameters
rf_grid = {"n_estimators": np.arange(10, 100, 10),
           "max_depth": [None, 3, 5, 10],
           "min_samples_split": np.arange(2, 20, 2),
           "min_samples_leaf": np.arange(1, 20, 2),
           "max_features": [0.5, 1, "sqrt", "auto"],
           "max_samples": [10000]}

# Instantiate RandomizedSearchCV model
rs_model = RandomizedSearchCV(RandomForestRegressor(n_jobs=-1,
                                                    random_state=42),
                              param_distributions=rf_grid,
                              n_iter=2,
                              cv=5,
                              verbose=True)

# Fit the RandomizedSearchCV model
rs_model.fit(X_train, y_train)
```

**Output:**

```text
Fitting 5 folds for each of 2 candidates, totalling 10 fits
```

- `n_iter=2` berarti mencoba 2 kombinasi.
- `cv=5` berarti setiap kombinasi diuji dengan 5 fold, sehingga ada 10 kali training.
- `max_samples=10000` menjaga eksperimen tetap cepat.

## Peringatan yang Muncul

Pada notebook ini, 5 dari 10 training gagal:

**Output:**

```text
sklearn\model_selection\_validation.py:489: FitFailedWarning:
5 fits failed out of a total of 10.
The score on these train-test partitions for these parameters will be set to nan.
If these failures are not expected, you can try to debug them by setting error_score='raise'.
...
```

Penyebabnya disebutkan di bagian akhir *traceback*:

```text
InvalidParameterError: The 'max_features' parameter of RandomForestRegressor must be an int in the range [1, inf), a float in the range (0.0, 1.0], a str among {'log2', 'sqrt'} or None. Got 'auto' instead.
```

Nilai `"auto"` **sudah tidak didukung** di Scikit-Learn versi baru. Akibatnya, salah satu dari dua kombinasi tidak mendapat skor (`nan`), sehingga hanya satu kombinasi yang benar-benar dinilai.

Perbaikannya:

```python
"max_features": [0.5, 1.0, "sqrt", None],
```

Perhatikan bedanya: `1` (integer) berarti **1 fitur** per percabangan, sedangkan `1.0` (float) berarti **semua fitur**.

:::note
Kode perbaikan di atas belum dijalankan ulang, jadi output di halaman ini masih berasal dari kode asli.
:::

## Parameter Terbaik

```python
# Find the best model hyperparameters
rs_model.best_params_
```

**Output:**

```text
{'n_estimators': np.int64(80),
 'min_samples_split': np.int64(14),
 'min_samples_leaf': np.int64(11),
 'max_samples': 10000,
 'max_features': 0.5,
 'max_depth': 5}
```

```python
# Evaluate the RandomizedSearch model
show_scores(rs_model)
```

**Output:**

```text
{'Training MAE': 9825.137563086846,
 'Valid MAE': 11251.655244562982,
 'Training RMSLE': np.float64(0.42272865447572555),
 'Valid RMSLE': np.float64(0.4387964006704632),
 'Training R^2': 0.6226050491373395,
 'Valid R^2': 0.6344572662383947}
```

Hasilnya **lebih buruk** daripada model subset sebelumnya: RMSLE validation naik dari 0,294 menjadi 0,439. Hanya satu kombinasi yang berhasil dinilai, dan kombinasi itu memakai `max_depth=5` sehingga pohonnya dangkal.

Dengan waktu komputasi yang cukup, naikkan `n_iter`, misalnya menjadi 100. Prosesnya bisa jauh lebih lama.

:::tip
`cv=5` pada regressor memakai K-Fold tanpa pengacakan. Sebagian fold tetap melatih model dengan data yang lebih baru daripada data ujinya. Untuk time series, pertimbangkan `TimeSeriesSplit`:

```python
from sklearn.model_selection import TimeSeriesSplit

cv = TimeSeriesSplit(n_splits=5)  # data harus sudah terurut berdasarkan tanggal
```
:::
