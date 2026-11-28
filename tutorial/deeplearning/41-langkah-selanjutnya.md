---
sidebar_position: 42
title: "Dog Vision Selesai: Apa Selanjutnya?"
---

Selamat! 🎉 Kita sudah menyelesaikan project **multiclass image classification** dari awal sampai akhir. Jenis masalah **computer vision** seperti ini juga ditemui di bidang lain, misalnya pada **mobil otonom**, hanya dengan data yang berbeda.

Anggap project ini sebagai **pembangun momentum** untuk project Deep Learning berikutnya.

## Titik Awal Perbaikan: Overfitting

Pada eksperimen awal dengan **1.000 gambar**, hasil pada **training set** jauh melampaui hasil pada **validation set**. Itu tanda **overfitting**. Salah satu tujuan pengembangan selanjutnya adalah **menguranginya**.

Ada tiga ide utama:

```mermaid
flowchart TD
    A[Meningkatkan Dog Vision] --> B[Mencoba model lain]
    A --> C[Data augmentation]
    A --> D[Fine-tuning]
```

## 1. Mencoba Model Lain

Model lain mungkin **lebih cocok** untuk dataset kita. Pilihannya:

- model *pre-trained* lain dari **TensorFlow Hub** (**Kaggle Models**),
- model bawaan di modul **`keras.applications`**.

Dengan fungsi `create_model()`, mengganti model Hub cukup dengan memberi **URL yang berbeda**:

```python
# Ganti dengan URL model lain yang ingin dicoba
URL_MODEL_LAIN = "<URL model dari TensorFlow Hub>"

model_baru = create_model(model_url=URL_MODEL_LAIN)
```

:::caution Sesuaikan preprocessing
Setiap model bisa mengharapkan **ukuran input** dan **rentang nilai piksel** yang berbeda. Baca dokumentasinya.

Contohnya, model di `keras.applications` memiliki aturan preprocessing masing-masing. **MobileNetV2** di sana mengharapkan nilai **-1 sampai 1**, bukan 0 sampai 1 seperti pipeline kita.
:::

## 2. Data Augmentation

**Data augmentation** adalah membuat **variasi** dari gambar training, sehingga model melihat contoh yang lebih beragam.

| Jenis | Contoh |
| --- | --- |
| **Manipulasi** | Memotong (*crop*), mengubah ukuran (*resize*) |
| **Distorsi** | Membalik (*flip*), memutar (*rotate*) |

Modul **`tf.image`** menyediakan banyak fungsi untuk mengolah gambar. Contoh sederhana:

```python
def augment_image(image, label):
    """Membuat variasi acak dari gambar training."""
    image = tf.image.random_flip_left_right(image)
    image = tf.image.random_brightness(image, max_delta=0.1)
    image = tf.image.random_contrast(image, lower=0.9, upper=1.1)

    # Perbesar sedikit, lalu potong secara acak ke ukuran semula
    image = tf.image.resize(image, [IMG_SIZE + 24, IMG_SIZE + 24])
    image = tf.image.random_crop(image, [IMG_SIZE, IMG_SIZE, 3])

    # Jaga nilai tetap di rentang 0 sampai 1
    image = tf.clip_by_value(image, 0.0, 1.0)
    return image, label

def create_augmented_batches(X, y, batch_size=BATCH_SIZE):
    data = tf.data.Dataset.from_tensor_slices((tf.constant(X), tf.constant(y)))
    data = data.shuffle(buffer_size=len(X))
    data = data.map(get_image_label)
    data = data.map(augment_image)
    return data.batch(batch_size)

train_data_aug = create_augmented_batches(X_train, y_train)
```

:::caution
Augmentasi diterapkan **hanya pada data training**. Data **validasi** dan **test** tidak diubah, agar penilaiannya adil.

Pilih augmentasi yang masih masuk akal. Membalik foto anjing secara horizontal umumnya wajar, tetapi membaliknya **atas-bawah** belum tentu membantu.
:::

Periksa hasilnya secara visual:

```python
images, labels = next(train_data_aug.as_numpy_iterator())
show_25_images(images, labels)
```

Ide latihan yang bagus: pelajari contoh **klasifikasi gambar kucing dan anjing**, lalu **terapkan tekniknya** pada masalah ras anjing kita.

## 3. Fine-tuning

Pada project ini, **MobileNet V2** dipakai apa adanya. Bobotnya **dibekukan**, dan kita hanya melatih layer **Dense** di atasnya.

Dengan **fine-tuning**, pengetahuan yang sudah ada **disesuaikan** dengan data kita. Pola di dalam model **diperbarui** agar lebih spesifik pada **foto anjing**, bukan hanya gambar umum.

| | Feature Extraction (yang kita lakukan) | Fine-tuning |
| --- | --- | --- |
| **Model pre-trained** | Dibekukan | Sebagian atau seluruh bobot **dilatih** |
| **Parameter yang dilatih** | Sedikit | Jauh lebih banyak |
| **Komputasi** | Lebih ringan | Lebih berat |
| **Learning rate** | Bawaan optimizer bisa dipakai | Sebaiknya **kecil** |

Gambaran caranya:

```python
model_ft = tf_keras.Sequential([
    hub.KerasLayer(MODEL_URL, trainable=True),   # bobot ikut dilatih
    tf_keras.layers.Dense(OUTPUT_SHAPE, activation="softmax")
])

model_ft.compile(
    loss=tf_keras.losses.CategoricalCrossentropy(),
    optimizer=tf_keras.optimizers.Adam(learning_rate=1e-5),
    metrics=["accuracy"]
)

model_ft.build(INPUT_SHAPE)
```

:::tip
Strategi yang umum: latih **layer output** terlebih dahulu dengan model dibekukan, **baru lakukan fine-tuning** dengan learning rate kecil. Jika layer output masih acak, bobot pre-trained mudah **rusak** karena pembaruan yang besar.

Dokumentasi transfer learning juga menganjurkan memakai versi model **feature vector** sebagai dasar. Periksa dukungan fine-tuning pada halaman model yang dipakai.
:::

:::note
Fine-tuning **tidak otomatis** memperbaiki hasil. Dengan data sedikit, model bisa **semakin overfitting**. Selalu bandingkan pada **validation set**.
:::

## Cara Bereksperimen

1. Catat hasil **baseline**.
2. Ubah **satu hal** dalam satu waktu.
3. Mulai dari **subset kecil**, lalu perbesar.
4. Bandingkan lewat **TensorBoard**, dengan data validasi yang **sama**.

| Eksperimen | Perubahan | `val_accuracy` | `val_loss` |
| --- | --- | --- | --- |
| Baseline | MobileNet V2, 1.000 gambar | | |
| 1 | Menambah data | | |
| 2 | Data augmentation | | |
| 3 | Model lain | | |
| 4 | Fine-tuning | | |

Selain tiga ide tadi, **menambah data training** juga layak dicoba.

## Mencari Ide Lebih Lanjut

Gunakan kata kunci pencarian seperti:

- `How to improve a TensorFlow 2.x image classification model?`
- `TensorFlow 2.x image classification best practices`
- `Transfer learning for image classification with TensorFlow 2.x`
- `Deep learning project examples with TensorFlow 2.x`

Tim TensorFlow juga mengumpulkan banyak **sumber belajar** Machine Learning di situs resminya.

## Jika Ragu, Jalankan Kodenya

Saat menemukan contoh yang terlihat **terlalu rumit**, ingat:

> **If in doubt, run the code.**

Cobalah **mereproduksi** apa yang Anda lihat. Itu cara terbaik untuk praktik langsung dan membangun pengetahuan sendiri.

Tidak ada orang yang sejak awal tahu cara mengerjakan semuanya. Lama-kelamaan, kita menjadi **semakin tahu apa yang harus dicari**. Jika punya pertanyaan, jangan ragu **bertanya** kepada komunitas belajar.

## Checklist

- [ ] Hasil **baseline** sudah dicatat.
- [ ] Sudah memilih **satu** ide perbaikan.
- [ ] Eksperimen sudah dijalankan pada subset data.
- [ ] Hasilnya sudah dibandingkan dengan baseline.

## Ringkasan

- Target pengembangan berikutnya adalah **mengurangi overfitting** dan meningkatkan hasil.
- Tiga ide utama: **model lain**, **data augmentation**, dan **fine-tuning**.
- Setiap perubahan harus **diuji**, bukan diasumsikan lebih baik.
- Praktik langsung adalah cara terbaik untuk terus belajar.

## Referensi

- [TensorFlow: Data augmentation](https://www.tensorflow.org/tutorials/images/data_augmentation)
- [TensorFlow: Image classification](https://www.tensorflow.org/tutorials/images/classification)
- [TensorFlow: Transfer learning dan fine-tuning](https://www.tensorflow.org/tutorials/images/transfer_learning)
- [Dokumentasi tf.image](https://www.tensorflow.org/api_docs/python/tf/image)
- [Keras Applications](https://keras.io/api/applications/)
- [Sumber belajar TensorFlow](https://www.tensorflow.org/resources/learn-ml)
- Rangkuman ini disusun dari catatan belajar kursus *Complete A.I. & Machine Learning, Data Science Bootcamp* (Udemy).
