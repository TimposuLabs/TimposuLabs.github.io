---
sidebar_position: 24
title: "Membangun Model dengan Keras"
---

**Input shape**, **output shape**, dan **model** sudah siap. Sekarang kita **menggabungkannya** menjadi sebuah model Deep Learning.

Ada **banyak cara** membangun model di TensorFlow. Salah satu cara terbaik untuk memulai adalah menggunakan **Keras**.

## Apa Itu Keras?

**Keras** adalah **API tingkat tinggi** untuk **membangun dan melatih** model Deep Learning. Di TensorFlow 2.0, Keras menjadi API utamanya, yang diakses lewat `tf.keras`. Keras cocok untuk membuat **prototipe dengan cepat**, riset, maupun produksi.

Tiga keunggulan utamanya:

| Keunggulan | Arti |
| --- | --- |
| **User friendly** | Mudah digunakan |
| **Modular dan composable** | Model disusun dari bagian-bagian yang bisa digabungkan |
| **Mudah diperluas** | Bisa dikembangkan sesuai kebutuhan |

## Konsep Layer

Dengan Keras, mendefinisikan model Deep Learning bisa sesederhana menyebutkan **daftar layer**-nya.

```mermaid
flowchart LR
    A[Input<br/>data masuk] --> B[Hidden layer<br/>mencari pola]
    B --> C[Output layer<br/>menghasilkan prediksi]
```

## Sequential API dan Functional API

Pada project ini kita memakai **Sequential API**, yaitu layer disusun **secara berurutan**: pertama ini, lalu ini, kemudian ini.

:::info Tugas
Baca panduan Keras sekitar **10 menit**, lalu jawab: **apa perbedaan Sequential API dan Functional API?** Cobalah bagikan jawaban Anda di forum diskusi.
:::

<details>
<summary>Lihat gambaran jawabannya</summary>

| | Sequential API | Functional API |
| --- | --- | --- |
| **Susunan** | Layer berurutan dalam satu jalur | Layer dihubungkan seperti **graph** |
| **Input dan output** | Cocok untuk satu input dan satu output | Mendukung **banyak** input dan output |
| **Percabangan** | Tidak didukung | Bisa bercabang, bergabung, atau berbagi layer |
| **Kemudahan** | Paling sederhana | Lebih fleksibel |

</details>

## Rencana Fungsi `create_model()`

Seperti sebelumnya, kodenya kita jadikan **fungsi** agar bisa dipakai ulang. Tambahkan penjelasan di notebook:

```markdown
Input, output, dan model sudah siap. Mari gabungkan menjadi model Deep Learning Keras.

Kita buat fungsi yang:
* Menerima input shape, output shape, dan URL model sebagai parameter.
* Mendefinisikan layer model Keras secara sequential.
* Melakukan compile model (menentukan cara model dievaluasi dan ditingkatkan).
* Melakukan build model (memberi tahu bentuk input yang akan diterima).
* Mengembalikan model.
```

```mermaid
flowchart TD
    A[1. Terima parameter] --> B[2. Susun layer]
    B --> C[3. Compile]
    C --> D[4. Build]
    D --> E[5. Return model]
```

:::note
Langkah **build** juga dicontohkan pada halaman model **MobileNet V2** di TensorFlow Hub.
:::

## Perhatikan Versi Keras

:::caution Penting untuk Colab saat ini
Video kursus menggunakan `tf.keras` bawaan TensorFlow 2.x yang lama. Pada **TensorFlow 2.16 ke atas**, `tf.keras` adalah **Keras 3**, dan `hub.KerasLayer` **tidak bisa langsung digunakan** di dalamnya.

Karena itu, kode di bawah memakai **`tf_keras`**, yaitu Keras 2.
:::

Import paketnya:

```python
import tensorflow as tf
import tensorflow_hub as hub
import tf_keras
```

Jika muncul `ModuleNotFoundError`, instal terlebih dahulu:

```python
!pip install tf_keras
```

| Kode di Video | Kode di Materi Ini |
| --- | --- |
| `tf.keras.Sequential` | `tf_keras.Sequential` |
| `tf.keras.layers.Dense` | `tf_keras.layers.Dense` |
| `tf.keras.losses...` | `tf_keras.losses...` |
| `tf.keras.optimizers...` | `tf_keras.optimizers...` |

## Kode Fungsi

```python
# Fungsi untuk membuat model Keras
def create_model(input_shape=INPUT_SHAPE, output_shape=OUTPUT_SHAPE,
                 model_url=MODEL_URL):
    """
    Membuat, meng-compile, dan mem-build model Keras Sequential.
    """
    print("Membangun model dengan:", model_url)

    # Menyusun layer model
    model = tf_keras.Sequential([
        hub.KerasLayer(model_url),                      # Layer 1: model pre-trained
        tf_keras.layers.Dense(units=output_shape,
                              activation="softmax")     # Layer 2: output layer
    ])

    # Compile model
    model.compile(
        loss=tf_keras.losses.CategoricalCrossentropy(),
        optimizer=tf_keras.optimizers.Adam(),
        metrics=["accuracy"]
    )

    # Build model
    model.build(input_shape)

    return model
```

### Mengapa Dijadikan Parameter?

Dengan parameter, kita bisa **mengganti model** atau bentuk input dan output **tanpa mengubah isi fungsi**. Cukup berikan nilai lain saat memanggilnya.

## Sekilas tentang Isinya

Tidak masalah jika istilah berikut belum dipahami. Semuanya akan **dibahas pada materi berikutnya**.

| Kode | Gambaran Singkat |
| --- | --- |
| `hub.KerasLayer(model_url)` | Membungkus **model pre-trained** menjadi satu layer |
| `Dense(units=120)` | Layer dengan **120 output**, satu untuk setiap ras |
| `softmax` | Fungsi aktivasi yang menghasilkan nilai seperti **probabilitas** |
| `CategoricalCrossentropy` | **Loss function** |
| `Adam` | **Optimizer** |
| `accuracy` | **Metrik** evaluasi |

:::note
Di video, layer pertama disebut **input layer**. Sebenarnya `hub.KerasLayer` ini memuat **seluruh model MobileNet V2** yang terdiri dari banyak layer. Bagi model kita, ia diperlakukan sebagai **satu layer** pertama.
:::

:::tip
**Coba pikirkan:** apa yang sedang terjadi pada susunan dua layer di atas? Hubungkan dengan penjelasan **Sequential model** di panduan Keras.
:::

## Membuat Model

Jalankan fungsi dengan **parameter bawaan**, lalu tampilkan ringkasannya:

```python
model = create_model()
model.summary()
```

Output-nya menampilkan **URL model** yang dipakai, lalu tabel ringkasan berisi **layer**, **output shape**, dan **jumlah parameter**.

:::info Coba perhatikan
Pada bagian bawah ringkasan ada jumlah parameter yang **trainable** dan **non-trainable**. Menurut Anda, apa artinya? Kita akan membahasnya pada materi berikutnya.
:::

## Jika Muncul Error

Menemui error adalah hal yang **wajar**. Di video, ada kesalahan penulisan yang perlu diperbaiki.

| Penyebab Umum | Perbaikan |
| --- | --- |
| Menulis `optimizer.Adam` | Yang benar `optimizers.Adam` (**jamak**) |
| `NameError` pada `MODEL_URL` atau variabel lain | Jalankan ulang cell yang membuatnya |
| `ValueError` terkait `KerasLayer` pada `Sequential` | Pastikan memakai `tf_keras`, bukan `tf.keras` Keras 3 |
| `ModuleNotFoundError: tf_keras` | Instal dengan `!pip install tf_keras` |

:::note
`model_url` dimuat dari internet, jadi pemanggilan pertama bisa membutuhkan waktu.
:::

## Latihan

- [ ] **Tulis ulang** fungsi `create_model()` dengan tangan sendiri.
- [ ] Jalankan `model.summary()`.
- [ ] Baca bagian **Sequential model** di panduan Keras.
- [ ] Coba tebak fungsi dari setiap layer.

## Ringkasan

- **Keras** adalah API tingkat tinggi untuk membangun model Deep Learning.
- **Sequential API** menyusun layer secara berurutan.
- Model kita terdiri atas **MobileNet V2** dan sebuah layer **Dense** dengan **softmax**.
- Fungsi `create_model()` melakukan **susun layer, compile, build**, lalu mengembalikan model.
- Pada TensorFlow baru, gunakan **`tf_keras`** untuk `hub.KerasLayer`.

## Referensi

- [Panduan Keras di TensorFlow](https://www.tensorflow.org/guide/keras)
- [Keras: Sequential model](https://keras.io/guides/sequential_model/)
- [Keras: Functional API](https://keras.io/guides/functional_api/)
- [TensorFlow Hub](https://www.tensorflow.org/hub)
- Rangkuman ini disusun dari catatan belajar kursus *Complete A.I. & Machine Learning, Data Science Bootcamp* (Udemy).
