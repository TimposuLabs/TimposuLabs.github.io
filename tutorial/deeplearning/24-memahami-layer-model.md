---
sidebar_position: 25
title: "Memahami Layer Model"
---

Kita sudah punya fungsi `create_model()` dan sudah melihat ringkasan modelnya. Sekarang kita bahas **apa yang sebenarnya terjadi**, dimulai dari **susunan layer**. Proses **compile** dibahas pada materi berikutnya.

```python
model = tf_keras.Sequential([
    hub.KerasLayer(MODEL_URL),                       # Layer 1: model pre-trained
    tf_keras.layers.Dense(units=OUTPUT_SHAPE,
                          activation="softmax")      # Layer 2: output layer
])
```

:::tip
Fokus pertama kita adalah membuat **kode yang berjalan**, lalu **memahami apa yang terjadi** di dalamnya. Mempelajari cara kerja model adalah bagian dari proses eksperimen. Tidak masalah jika belum memahami semuanya sekarang.
:::

## Apa Itu `Sequential`?

`Sequential` adalah **tumpukan layer secara linear** (*linear stack of layers*). Data masuk, diproses oleh setiap layer **secara berurutan sesuai urutan penulisannya**, lalu menghasilkan output.

![Susunan model: gambar 224 x 224 x 3 masuk ke MobileNet V2, lalu layer Dense dengan softmax menghasilkan 120 nilai](/img/deeplearning/susunan-layer-model.svg)

:::note
Gambar ini adalah **penyederhanaan**. Jumlah blok dan titik di dalamnya tidak menunjukkan jumlah layer atau neuron yang sebenarnya.
:::

:::note
Google Colab kadang menampilkan pesan error atau peringatan miliknya sendiri. Sering kali masalah seperti ini hilang sendiri. Jika tidak, baca pesannya, lalu cari penyebabnya.
:::

## Layer 1: `hub.KerasLayer`

`hub.KerasLayer(MODEL_URL)` meminta TensorFlow Hub untuk membuat **layer Keras** dari model di URL tersebut, yaitu **MobileNet V2**.

### Mengapa Hanya Ada Dua Layer?

Dari sudut pandang model kita memang hanya ada **dua layer**. Namun, di dalam layer pertama terdapat **banyak layer** milik MobileNet V2.

### Mengenal MobileNet V2

**MobileNet V2** adalah model image classification yang **ringan**. Bagian utamanya tersusun dari blok-blok **konvolusi**.

:::info Cara mempelajari sebuah model
Saat menemukan model dari TensorFlow Hub atau tutorial, cari tahu cara kerjanya, misalnya lewat artikel yang **mengulas arsitekturnya**. Untuk memahami konvolusi, cari tentang **Convolutional Neural Network (CNN)**.
:::

Secara umum, gambar input melewati serangkaian **transformasi data**, hingga akhirnya menjadi **daftar angka**.

## Apa yang Dipelajari Konvolusi?

**Fitur** (*feature*) adalah **pola atau ciri** yang dikenali di dalam data. Pada gambar, contohnya:

- garis **vertikal**,
- garis **horizontal**,
- bentuk **lingkaran**,
- gabungan pola yang lebih kompleks, misalnya tekstur atau bagian tubuh.

![Contoh fitur: garis vertikal, garis horizontal, lingkaran, dan pola gabungan berupa wajah anjing](/img/deeplearning/fitur-konvolusi.svg)

:::info Inti Machine Learning
Kita **tidak menentukan** fitur apa yang harus dipelajari. **Model menemukannya sendiri** dari data saat training.
:::

Contoh garis dan lingkaran di atas adalah **penyederhanaan** agar mudah dibayangkan. Fitur yang sebenarnya dipelajari tidak selalu mudah ditafsirkan manusia.

## Output dari Model Pre-trained

Pada arsitekturnya, MobileNet V2 menerima input **224 x 224 x 3**, melakukan serangkaian transformasi, lalu pada layer akhirnya menghasilkan daftar berisi **1280 angka**.

Bayangannya seperti array NumPy berikut:

```python
import numpy as np

outputs = np.ones(shape=(1, 1, 1280))
outputs.shape
```

Output:

```text
(1, 1, 1280)
```

Ini hanya **ilustrasi bentuk**. Nilai aslinya berupa beragam angka, bukan angka 1 semua.

### Koreksi: Ukuran yang Masuk ke Layer `Dense`

:::caution Penting
Angka **1280** adalah ukuran fitur pada **arsitektur MobileNet V2 standar** (pengali lebar 1,0). Model yang kita pakai berbeda dalam dua hal:

1. `MODEL_URL` berakhiran **`classification`**, sehingga layer pertama mengeluarkan **1001 skor kelas ImageNet**, bukan vektor fitur.
2. Kita memakai pengali lebar **1,3** (`130`). Pada versi **`feature_vector`**, ukuran fiturnya juga lebih besar dari 1280.

Jadi, pada model kita, layer `Dense` menerima **1001 angka**, lalu mengubahnya menjadi **120**.
:::

![MobileNet V2 standar menghasilkan 1280 angka fitur, sedangkan versi classification menghasilkan 1001 angka](/img/deeplearning/output-mobilenet.svg)

Anda bisa **membuktikannya sendiri** dengan memberi gambar kosong ke layer tersebut:

```python
layer_pertama = hub.KerasLayer(MODEL_URL)

contoh_input = tf.zeros([1, IMG_SIZE, IMG_SIZE, 3])
print(layer_pertama(contoh_input).shape)  # diharapkan: (1, 1001)
```

Output:

```text
(1, 1001)
```

## Keunggulan Transfer Learning

Pencarian pola yang rumit **sudah disediakan** oleh MobileNet V2. Tugas kita adalah:

1. menyiapkan **input** yang sesuai,
2. menentukan **output** yang kita inginkan, yaitu **120** nilai sesuai jumlah label.

| Bagian | Sumber | Dilatih dengan Data Kita? |
| --- | --- | --- |
| **MobileNet V2** | Model pre-trained | **Tidak** (bobot dibekukan secara bawaan) |
| **Dense 120** | Kita tambahkan | **Ya** |

:::note
`hub.KerasLayer` secara bawaan memakai `trainable=False`. Artinya, bobot MobileNet V2 **tidak diubah** saat training.
:::

## Layer 2: `Dense`

**Dense** adalah layer **fully connected**: setiap output terhubung dengan **semua input**. Docstring-nya hanya menjelaskannya sebagai *regular densely-connected NN layer*.

Secara sederhana, perhitungannya:

```text
output = aktivasi(input × bobot + bias)
```

Pengaturan yang kita berikan:

| Argumen | Nilai | Arti |
| --- | --- | --- |
| `units` | `OUTPUT_SHAPE` (120) | Jumlah output, satu untuk setiap ras |
| `activation` | `"softmax"` | Fungsi aktivasi pada output |

### Berapa Parameter yang Dilatih?

Dengan **1001 input** dan **120 output**:

```text
(1001 × 120) bobot + 120 bias = 120.240 parameter
```

Cocokkan angka ini dengan jumlah **trainable params** pada `model.summary()`.

## Fungsi Aktivasi `softmax`

Penjelasan matematis **softmax** bisa terlihat rumit. Untuk saat ini, cukup pahami **dua sifat** hasilnya:

1. Setiap nilai berada di antara **0 dan 1**.
2. **Jumlah** semua nilainya adalah **1**.

$$
\text{softmax}(z_i) = \frac{e^{z_i}}{\sum_{j=1}^{K} e^{z_j}}
$$

dengan $K$ adalah jumlah kelas.

![Softmax mengubah skor 2,0, 1,0, dan 0,1 menjadi sekitar 0,66, 0,24, dan 0,10](/img/deeplearning/softmax.svg)

### Mencobanya Sendiri

```python
skor = tf.constant([[2.0, 1.0, 0.1]])
probabilitas = tf.nn.softmax(skor)

print(probabilitas.numpy())              # sekitar [[0.66 0.24 0.10]]
print(tf.reduce_sum(probabilitas).numpy())  # sekitar 1.0
```

Contoh output:

```text
[[0.6590011  0.24243298 0.09856589]]
0.99999994
```

Nilai **tertinggi** menunjukkan **label prediksi**. Pada project kita, hasilnya adalah **array 120 nilai**, dan posisi nilai tertingginya dicocokkan dengan `unique_breeds`.

:::note
Nilai softmax terlihat seperti probabilitas, tetapi nilai yang tinggi **bukan jaminan** prediksinya benar. Sebelum training, outputnya belum bermakna.
:::

## Memilih Fungsi Aktivasi Output

| Jenis Masalah | Aktivasi Output yang Umum | Jumlah Unit |
| --- | --- | --- |
| **Binary classification** | `sigmoid` | 1 |
| **Multiclass classification** | `softmax` | Sebanyak jumlah kelas |

**Sigmoid** menghasilkan satu nilai antara 0 dan 1. **Softmax** membagi nilai ke **semua kelas** sehingga totalnya 1. Karena kita punya **120 ras** dan satu gambar memiliki **satu label**, kita memakai **softmax**.

## Rangkuman Alur Model

```mermaid
flowchart LR
    A[Gambar<br/>224x224x3] --> B[MobileNet V2<br/>1001 skor]
    B --> C[Dense<br/>120 unit]
    C --> D[Softmax<br/>120 nilai, total 1]
    D --> E[Nilai tertinggi<br/>= ras prediksi]
```

Materi ini cukup padat, dan itu wajar. Pada beberapa materi berikutnya, kita akan membahasnya lebih jauh, dimulai dari **apa yang terjadi saat model di-compile**.

## Checklist

- [ ] Memahami arti `Sequential`.
- [ ] Mengetahui peran **MobileNet V2** dan layer **Dense**.
- [ ] Sudah memeriksa **shape output** layer pertama.
- [ ] Sudah mencoba **softmax** pada contoh kecil.

## Ringkasan

- `Sequential` menjalankan layer **secara berurutan**.
- `hub.KerasLayer` membawa **MobileNet V2** ke dalam model kita.
- Model mempelajari **fitur** sendiri dari data.
- Layer **Dense** menyesuaikan output menjadi **120 kelas**.
- **Softmax** dipakai untuk multiclass, sedangkan **sigmoid** untuk binary classification.

## Referensi

- [Keras: Dense layer](https://keras.io/api/layers/core_layers/dense/)
- [Keras: Fungsi aktivasi](https://keras.io/api/layers/activations/)
- [Paper: MobileNetV2](https://arxiv.org/abs/1801.04381)
- [Wikipedia: Softmax function](https://en.wikipedia.org/wiki/Softmax_function)
