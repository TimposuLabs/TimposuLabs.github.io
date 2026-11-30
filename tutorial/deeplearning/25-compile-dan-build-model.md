---
sidebar_position: 26
title: "Compile dan Build Model"
---

Pada materi sebelumnya, kita membahas **layer**: gambar anjing masuk, **MobileNet V2** mencari pola, lalu layer **Dense** menyesuaikan output menjadi sebanyak **120 label**. Sekarang kita bahas bagian **`compile`** dan **`build`**.

```python
# Compile model
model.compile(
    loss=tf_keras.losses.CategoricalCrossentropy(),
    optimizer=tf_keras.optimizers.Adam(),
    metrics=["accuracy"]
)

# Build model
model.build(INPUT_SHAPE)
```

**`compile`** menentukan **bagaimana model belajar** dan **bagaimana hasilnya dinilai**.

## Cerita: Lomba Menuruni Bukit

Bayangkan Anda peserta **Kejuaraan Dunia Menuruni Bukit**.

- Anda berdiri **di atas bukit**, dan tujuannya adalah sampai **ke bawah**.
- Masalahnya, **mata Anda ditutup**.
- Teman Anda, **Adam**, berada di bawah dan **meneriakkan petunjuk** agar Anda bisa turun.
- Di bawah juga ada **juri** yang tahu tujuan Anda, lalu **menilai** seberapa baik Anda melakukannya.

### Menerjemahkan Ceritanya

| Dalam Cerita | Dalam Deep Learning | Peran |
| --- | --- | --- |
| **Anda** yang matanya ditutup | **Model** | Baru belajar mencari pola |
| **Ketinggian** posisi Anda di bukit | **Loss function** | Mengukur seberapa **buruk tebakan** model |
| **Adam**, teman yang memberi petunjuk | **Optimizer** | Membantu model **memperbaiki tebakan** |
| **Juri** | **Metrics** | **Menilai** performa model |

```mermaid
flowchart LR
    A[Model membuat<br/>tebakan] --> B[Loss mengukur<br/>seberapa salah]
    B --> C[Optimizer<br/>memperbarui bobot]
    C --> A
    A -.-> D[Metrics<br/>menilai performa]
```

## Loss Function: Ketinggian Bukit

**Loss** mengukur seberapa baik **tebakan model saat belajar**, yaitu ketika model membandingkan gambar training dengan labelnya.

| Nilai Loss | Artinya |
| --- | --- |
| **Tinggi** | Tebakan **buruk** |
| **Rendah** | Tebakan **lebih baik** |

Tujuan training adalah **menurunkan loss**, seperti turun dari bukit.

:::caution
Dalam analogi ini, loss **nol** berarti tebakan pada data tersebut sempurna. Namun, **training loss yang mendekati nol belum tentu berarti modelnya bagus**. Model bisa saja hanya **menghafal** data training (*overfitting*). Karena itu, kita juga memeriksa performanya pada **validation set**.
:::

### Categorical Cross-Entropy

Kita menggunakan **Categorical Cross-Entropy**. Untuk satu gambar dengan label one-hot, nilainya adalah:

$$
L = -\sum_{j=1}^{K} y_j \log(p_j)
$$

Karena hanya kelas yang benar yang bernilai $y_j = 1$, rumus ini pada dasarnya mengambil **minus logaritma probabilitas kelas yang benar**.

| Probabilitas untuk Kelas yang Benar | Loss (kira-kira) |
| --- | --- |
| 0,85 | 0,16 |
| 0,05 | 3,00 |
| 1/120 (menebak merata di 120 kelas) | 4,79 |

Rumus ini sejalan dengan metrik **Multiclass Log Loss** yang dipakai kompetisi Kaggle kita.

## Optimizer: Si Adam

**Optimizer** memberi tahu model **cara memperbaiki diri** agar loss turun, berdasarkan **kesalahan yang sudah dibuat**. Secara teknis, optimizer memakai **gradien** dari loss untuk memperbarui **bobot** model.

Seperti teman di cerita, namanya pun **Adam**: **Adam optimizer**. Adam adalah optimizer **serbaguna** yang bekerja baik pada banyak model, sehingga merupakan **pilihan awal** yang baik.

| Optimizer | Di Keras |
| --- | --- |
| **Adam** | `tf_keras.optimizers.Adam()` |
| **RMSprop** | `tf_keras.optimizers.RMSprop()` |
| **Stochastic Gradient Descent (SGD)** | `tf_keras.optimizers.SGD()` |

Pilihan terbaik tetap perlu dibuktikan lewat **eksperimen**.

## Metrics: Sang Juri

**Metrics** adalah cara **mengevaluasi** tebakan model. Kita memakai **accuracy**, yaitu **persentase prediksi yang benar**, metrik yang umum untuk klasifikasi.

Keras juga menyediakan metrik lain, misalnya:

- `AUC` (*area under the curve*),
- `CategoricalAccuracy`,
- `Precision`,
- `Recall`,
- dan masih banyak lagi.

:::info Beda loss dan metrics
**Loss** dipakai oleh optimizer untuk **melatih** model. **Metrics** dipakai untuk **memantau dan menilai** performa, dan tidak digunakan untuk memperbarui bobot.
:::

## Pola Umum Deep Learning

**Loss function, optimizer, dan metrics** akan ditemui di hampir semua model Deep Learning. Urutan di Keras:

1. **Definisikan** layer model.
2. **Compile**: tentukan cara model belajar dan dinilai.

## Memilih Loss Function

Pilihan loss function terutama **bergantung pada jenis masalah**.

| Jenis Masalah | Aktivasi Output | Loss Function |
| --- | --- | --- |
| **Binary classification**, misalnya kucing atau anjing | `sigmoid` | `BinaryCrossentropy` |
| **Multiclass classification** | `softmax` | `CategoricalCrossentropy` |

Project kita adalah **multiclass**, jadi tetap memakai **softmax** dan **CategoricalCrossentropy**.

:::note
`CategoricalCrossentropy` dipakai untuk label **one-hot**, seperti `boolean_labels` kita. Jika label berupa **nomor kelas** (0, 1, 2, dan seterusnya), gunakan `SparseCategoricalCrossentropy`.

Untuk binary classification dengan `sigmoid`, jumlah unit output-nya juga diubah menjadi **1**.
:::

:::tip
Jika ragu, cari: **"how to choose loss functions when training deep learning models"**.
:::

## `model.build()`

```python
model.build(INPUT_SHAPE)
```

`build` memberi tahu model **bentuk input** yang akan diterimanya:

```python
INPUT_SHAPE = [None, 224, 224, 3]
```

Dokumentasi `hub.KerasLayer` di TensorFlow Hub mencontohkan model **Sequential** yang kemudian di-**build** dengan input shape. Ukuran **224 x 224** mengikuti ukuran gambar yang digunakan untuk melatih **MobileNet V2** ini.

## Gambaran Lengkap `create_model()`

| Langkah | Kode | Fungsi |
| --- | --- | --- |
| 1. Susun layer | `Sequential([...])` | Menentukan **alur data** |
| 2. Compile | `model.compile(...)` | Menentukan **cara belajar dan evaluasi** |
| 3. Build | `model.build(...)` | Menentukan **bentuk input** |
| 4. Return | `return model` | Mengembalikan model |

:::info
Model **belum belajar apa pun** dari data kita. `compile` dan `build` hanya **menyiapkan** model. Pembelajaran terjadi saat **training**.
:::

## Langkah Selanjutnya

Sebelum melatih model, kita akan membuat **callbacks**, yaitu fungsi yang dapat dijalankan **selama training** untuk melakukan hal-hal yang membantu proses belajar model.

```mermaid
flowchart LR
    A[Buat model ✅] --> B[Callbacks]
    B --> C[Training]
```

## Checklist

- [ ] Bisa menjelaskan **loss, optimizer, dan metrics** dengan cerita bukit.
- [ ] Memahami mengapa project ini memakai **CategoricalCrossentropy**.
- [ ] Mengetahui pasangan aktivasi dan loss untuk **binary** dan **multiclass**.
- [ ] Memahami fungsi `model.build()`.

## Ringkasan

- **Loss function** mengukur seberapa buruk tebakan model. Tujuannya diturunkan.
- **Optimizer** (Adam) membantu model memperbaiki tebakan.
- **Metrics** (accuracy) menilai performa model.
- **Multiclass** memakai softmax dan categorical cross-entropy, sedangkan **binary** memakai sigmoid dan binary cross-entropy.
- **Build** memberi tahu model bentuk input yang akan diterima.

## Referensi

- [Keras: Loss functions](https://keras.io/api/losses/)
- [Keras: Optimizers](https://keras.io/api/optimizers/)
- [Keras: Metrics](https://keras.io/api/metrics/)
- [Paper: Adam, A Method for Stochastic Optimization](https://arxiv.org/abs/1412.6980)
- Rangkuman ini disusun dari catatan belajar kursus *Complete A.I. & Machine Learning, Data Science Bootcamp* (Udemy).
