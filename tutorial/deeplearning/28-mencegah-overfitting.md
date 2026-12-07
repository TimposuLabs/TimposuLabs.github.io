---
sidebar_position: 29
title: "Mencegah Overfitting dengan Early Stopping"
---

Kita sudah punya **callback TensorBoard** untuk **memantau** performa model selama training, misalnya apakah model belajar dengan baik. Sekarang kita buat callback kedua: **early stopping**.

```markdown
## Callback Early Stopping

Early stopping membantu mencegah overfitting dengan menghentikan training
jika metrik evaluasi tertentu berhenti membaik.
```

## Apa Itu Overfitting?

**Overfitting** terjadi ketika model **mempelajari data training terlalu baik**. Jika dilatih terlalu lama, model bisa menemukan pola yang **hanya berlaku pada data training**, sehingga tidak bisa diterapkan pada data lain. Artinya, model **tidak menggeneralisasi** dengan baik.

### Analogi Ujian

Bayangkan Anda mahasiswa yang **menghafal materi kuliah luar kepala**.

- Saat menghadapi soal latihan atau ujian akhir dengan **soal yang belum pernah dilihat**, Anda akan kesulitan.
- Penyebabnya, Anda hanya **menghafal**, bukan memahami **pola pemecahan masalahnya**.

| Dalam Analogi | Dalam Machine Learning |
| --- | --- |
| Materi kuliah | **Training set** |
| Ujian latihan | **Validation set** |
| Ujian akhir | **Test set** |
| Menghafal tanpa memahami | **Overfitting** |
| Mampu menjawab soal baru | **Generalisasi** |

### Tanda-tanda Overfitting

| Metrik | Tanda yang Perlu Diwaspadai |
| --- | --- |
| **Training** (loss dan accuracy) | Terus **membaik** |
| **Validation** (loss dan accuracy) | **Berhenti membaik**, bahkan **memburuk** |

## Cara Kerja Early Stopping

**Early stopping** memantau sebuah metrik. Jika metrik tersebut **berhenti membaik**, training **dihentikan**. Dokumentasi Keras menjelaskannya sebagai *stop training when a monitored quantity has stopped improving*.

```mermaid
flowchart TD
    A[Satu putaran training selesai] --> B{Metrik membaik?}
    B -->|Ya| C[Hitungan kesabaran<br/>diulang dari 0]
    B -->|Tidak| D[Hitungan bertambah 1]
    D --> E{Sudah mencapai<br/>patience?}
    E -->|Belum| F[Lanjut training]
    E -->|Sudah| G[Hentikan training]
    C --> F
    F --> A
```

## Membuat Callback Early Stopping

```python
# Membuat callback early stopping
early_stopping = tf_keras.callbacks.EarlyStopping(
    monitor="val_accuracy",
    patience=3
)
```

:::note
Contoh kode lama sering memakai `tf.keras.callbacks.EarlyStopping`. Karena model kita memakai **`tf_keras`**, callback-nya juga memakai `tf_keras`.
:::

### Parameter

| Parameter | Nilai | Arti |
| --- | --- | --- |
| `monitor` | `"val_accuracy"` | Metrik yang **dipantau**. Nilai bawaannya `"val_loss"` |
| `patience` | `3` | Jumlah **epoch tanpa perbaikan** sebelum training dihentikan |

Kita memilih **validation accuracy**. Memantau **validation loss** juga merupakan pilihan yang bisa digunakan.

:::info Apa itu epoch?
Istilah **epoch** akan dibahas pada materi berikutnya. Secara singkat, satu epoch berarti model telah memproses **seluruh data training satu kali**.
:::

## Contoh Ilustrasi

Angka berikut hanya **contoh khayalan**, dengan `patience=3`:

| Epoch | `val_accuracy` | Membaik dari yang Terbaik? | Hitungan |
| --- | --- | --- | --- |
| 1 | 0,40 | Ya | 0 |
| 2 | 0,55 | Ya | 0 |
| 3 | **0,62** | Ya (terbaik) | 0 |
| 4 | 0,61 | Tidak | 1 |
| 5 | 0,62 | Tidak (hanya menyamai) | 2 |
| 6 | 0,60 | Tidak | **3, training berhenti** |

![Grafik val_accuracy terbaik di epoch 3 dan training berhenti di epoch 6](/img/deeplearning/early-stopping.svg)

Perbandingannya dilakukan terhadap **nilai terbaik** sejauh ini, bukan hanya terhadap epoch sebelumnya.

### Mengembalikan Bobot Terbaik

Pada contoh di atas, bobot model setelah training berhenti adalah bobot dari **epoch 6**, bukan dari epoch terbaik. Secara bawaan, `restore_best_weights=False`.

Jika ingin kembali ke bobot terbaik, tambahkan:

```python
early_stopping = tf_keras.callbacks.EarlyStopping(
    monitor="val_accuracy",
    patience=3,
    restore_best_weights=True
)
```

Ini adalah **opsi tambahan**. Kode utama di materi ini memakai pengaturan bawaan.

## Syarat agar Berfungsi

Metrik berawalan **`val_`** hanya tersedia jika **data validasi** diberikan saat training, misalnya lewat argumen `validation_data` pada `fit()`.

:::caution
Early stopping **membantu mengurangi** risiko overfitting, tetapi **tidak menjamin** model bebas dari overfitting. Hasilnya tetap perlu diperiksa.
:::

## Dua Callback Sudah Siap

| Callback | Variabel atau Fungsi | Tugas |
| --- | --- | --- |
| **TensorBoard** | `create_tensorboard_callback()` | Memantau progres |
| **Early Stopping** | `early_stopping` | Menghentikan training tepat waktu |

Fungsi callback dan fungsi pembuat model akan terasa lebih masuk akal setelah dipakai saat **training**.

## Siap Melatih Model

Kembali ke workflow:

```mermaid
flowchart LR
    A[Data menjadi tensor ✅] --> B[Pilih model ✅]
    B --> C[Latih model dan<br/>buat prediksi]
```

Pada materi berikutnya, kita akan membuat **fungsi untuk melatih model**.

## Checklist

- [ ] Bisa menjelaskan **overfitting** dengan kata-kata sendiri.
- [ ] Callback `early_stopping` sudah dibuat.
- [ ] Memahami arti `monitor` dan `patience`.

## Ringkasan

- **Overfitting** membuat model sulit **menggeneralisasi** pada data baru.
- **Early stopping** menghentikan training saat metrik **berhenti membaik**.
- Kita memantau **`val_accuracy`** dengan **`patience=3`**.
- Callback ini memerlukan **data validasi** saat training.

## Referensi

- [Keras: EarlyStopping](https://keras.io/api/callbacks/early_stopping/)
- [TensorFlow: Overfit and underfit](https://www.tensorflow.org/tutorials/keras/overfit_and_underfit)
