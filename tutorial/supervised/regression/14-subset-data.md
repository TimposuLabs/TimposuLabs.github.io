---
sidebar_position: 14
title: "Eksperimen pada Subset Data"
---

Melatih model pada seluruh data memakan waktu. Untuk eksperimen, kita ingin siklus yang cepat. Karena itu, training penuh dijadikan komentar:

```python
# Ini memakan waktu terlalu lama... untuk melakukan eksperimen.

# %%time
# model = RandomForestRegressor(n_jobs=-1, 
#                               random_state=42)

# model.fit(X_train, y_train)
```

```python
len(X_train)
```

**Output:**

```text
401125
```

## Parameter `max_samples`

Secara default (`max_samples=None`), setiap pohon mengambil sampel *bootstrap* sebanyak jumlah baris training. Dengan `max_samples=10000`, setiap pohon hanya mengambil **10.000** sampel.

```python
# Ubah nilai max_samples
model = RandomForestRegressor(n_jobs=-1,
                              random_state=42,
                              max_samples=10000)
```

```python
%%time
# Mengurangi jumlah maksimum sampel yang dapat dilihat oleh setiap estimator akan meningkatkan waktu pelatihan.
model.fit(X_train, y_train)
```

**Output:**

```text
CPU times: total: 55.1 s
Wall time: 4.52 s
RandomForestRegressor(max_samples=10000, n_jobs=-1, random_state=42)
```

Waktu training menjadi sekitar **4,5 detik**.

Total sampel yang diambil oleh 100 pohon (jumlah default):

- Tanpa batas: 401.125 × 100 ≈ 40,1 juta
- Dengan batas: 10.000 × 100 = 1 juta

Artinya, total sampel berkurang sekitar **40 kali**. Waktu training tidak harus turun dengan rasio yang sama persis.

## Evaluasi

```python
show_scores(model)
```

**Output:**

```text
{'Training MAE': 5561.298809224058,
 'Valid MAE': 7177.26365505919,
 'Training RMSLE': np.float64(0.25774537825697696),
 'Valid RMSLE': np.float64(0.29362638671089003),
 'Training R^2': 0.8606658995199188,
 'Valid R^2': 0.8320374995090507}
```

| Metrik | Training | Validation |
|---|---|---|
| MAE | 5.561 | 7.177 |
| RMSLE | 0,258 | 0,294 |
| R² | 0,861 | 0,832 |

Performa validation sedikit di bawah training, dan itu wajar. Skornya jauh lebih realistis dibanding 0,988 yang diperoleh dari data latih.
