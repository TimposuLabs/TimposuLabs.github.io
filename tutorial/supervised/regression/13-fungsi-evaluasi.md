---
sidebar_position: 13
title: "Membuat Fungsi Evaluasi"
---

`score()` menghasilkan R², sedangkan kompetisi memakai **RMSLE**. Karena itu, kita membuat fungsi evaluasi sendiri.

## Memahami RMSLE

$$
\text{RMSLE} = \sqrt{\frac{1}{n}\sum_{i=1}^{n}\left(\log(1+\hat{y}_i) - \log(1+y_i)\right)^2}
$$

Karena memakai logaritma, RMSLE menekankan **selisih relatif**:

- **MAE** menjawab: rata-rata meleset **berapa dolar**?
- **RMSLE** menjawab: seberapa jauh prediksi meleset **secara proporsi**?

Meleset 1.000 dolar jauh lebih serius pada mesin seharga 5.000 dolar daripada pada mesin seharga 100.000 dolar.

## Kode Evaluasi

```python
# Buat fungsi evaluasi (kompetisi menggunakan RMSLE)
from sklearn.metrics import mean_squared_log_error, mean_absolute_error, r2_score

def rmsle(y_test, y_preds):
    """
    Caculates root mean squared log error between predictions and
    true labels.
    """
    return np.sqrt(mean_squared_log_error(y_test, y_preds))

# Create function to evaluate model on a few different levels
def show_scores(model):
    train_preds = model.predict(X_train)
    val_preds = model.predict(X_valid)
    scores = {"Training MAE": mean_absolute_error(y_train, train_preds),
              "Valid MAE": mean_absolute_error(y_valid, val_preds),
              "Training RMSLE": rmsle(y_train, train_preds),
              "Valid RMSLE": rmsle(y_valid, val_preds),
              "Training R^2": r2_score(y_train, train_preds),
              "Valid R^2": r2_score(y_valid, val_preds)}
    return scores
```

Fungsi `show_scores()` menghitung tiga metrik untuk training dan validation:

| Metrik | Nilai yang diinginkan |
|---|---|
| MAE | Sekecil mungkin |
| RMSLE | Sekecil mungkin |
| R² | Mendekati 1 |

Jika performa training jauh lebih baik daripada validation, model kemungkinan mengalami **overfitting**.

Fungsi ini memakai variabel global `X_train`, `y_train`, `X_valid`, dan `y_valid`, jadi jalankan sel pembagian data terlebih dahulu.
