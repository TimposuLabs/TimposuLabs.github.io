---
sidebar_position: 16
title: "Melatih Model dengan Hyperparameter Terbaik"
---

:::note
Parameter berikut berasal dari eksperimen **100 iterasi** `RandomizedSearchCV` yang dilakukan instruktur kursus. Hasilnya **bukan** dari `n_iter=2` pada materi sebelumnya.
:::

Strateginya: cari parameter pada subset agar cepat, lalu latih ulang model pada **seluruh data training** (`max_samples=None`).

```python
%%time

# Most ideal hyperparamters
ideal_model = RandomForestRegressor(n_estimators=40,
                                    min_samples_leaf=1,
                                    min_samples_split=14,
                                    max_features=0.5,
                                    n_jobs=-1,
                                    max_samples=None,
                                    random_state=42) # random state so our results are reproducible

# Fit the ideal model
ideal_model.fit(X_train, y_train)
```

**Output:**

```text
CPU times: total: 5min 2s
Wall time: 24.2 s
RandomForestRegressor(max_features=0.5, min_samples_split=14, n_estimators=40,
                      n_jobs=-1, random_state=42)
```

Dengan 40 pohon, training selesai dalam sekitar **24 detik** pada komputer yang menjalankan notebook ini.

## Hasil Model Ideal

```python
# Scores for ideal_model (trained on all the data)
show_scores(ideal_model)
```

**Output:**

```text
{'Training MAE': 2953.816113716348,
 'Valid MAE': 5951.247761444453,
 'Training RMSLE': np.float64(0.14469006962371858),
 'Valid RMSLE': np.float64(0.2452416398953833),
 'Training R^2': 0.9588145522577225,
 'Valid R^2': 0.8818019502450093}
```

## Perbandingan dengan Model RandomizedSearchCV

```python
# Scores on rs_model (only trained on ~10,000 examples)
show_scores(rs_model)
```

**Output:**

```text
{'Training MAE': 9825.137563086846,
 'Valid MAE': 11251.655244562982,
 'Training RMSLE': np.float64(0.42272865447572555),
 'Valid RMSLE': np.float64(0.4387964006704632),
 'Training R^2': 0.6226050491373394,
 'Valid R^2': 0.6344572662383946}
```

| Metrik (validation) | Model RandomizedSearchCV | Model ideal |
|---|---|---|
| MAE | 11.252 | **5.951** |
| RMSLE | 0,439 | **0,245** |
| R² | 0,634 | **0,882** |

Peningkatannya besar. Kedua model berbeda dalam jumlah data latih **dan** hyperparameter, jadi peningkatan ini tidak berasal dari satu faktor saja.

Sebagai pembanding, model subset tanpa tuning memperoleh RMSLE validation **0,294**.

## Catatan Evaluasi

- Skor 0,245 adalah skor pada **validation set buatan sendiri**. Angka ini bisa dibandingkan secara kasar dengan leaderboard Kaggle, tetapi bukan skor leaderboard resmi.
- Jika hyperparameter dipilih berdasarkan data yang juga dipakai untuk menilai, skornya cenderung optimistis. Selain itu, ada potensi leakage dari [pengisian data sebelum split](./12-split-data.md).
- Jarak antara RMSLE training (0,145) dan validation (0,245) menunjukkan model masih cenderung overfitting.
