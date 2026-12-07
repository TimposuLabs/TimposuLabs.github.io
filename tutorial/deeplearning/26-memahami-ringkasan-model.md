---
sidebar_position: 27
title: "Memahami Ringkasan Model"
---

Fungsi `create_model()` sudah selesai dan kita sudah memahami isinya. Sekarang kita pahami apa yang ditampilkan oleh **`model.summary()`**.

```python
model = create_model()
model.summary()
```

## Membaca Hasil `model.summary()`

Hasilnya seperti berikut:

```text
Model: "sequential"
_________________________________________________________________
Layer (type)                 Output Shape              Param #
=================================================================
keras_layer (KerasLayer)     multiple                  5432713
_________________________________________________________________
dense (Dense)                multiple                  120240
=================================================================
Total params: 5,552,953
Trainable params: 120,240
Non-trainable params: 5,432,713
```

:::note
Tampilan di TensorFlow atau Keras yang Anda gunakan bisa **sedikit berbeda**, misalnya nama layer atau tulisan pada kolom **Output Shape**.
:::

| Kolom | Arti |
| --- | --- |
| **Layer (type)** | Nama dan jenis layer |
| **Output Shape** | Bentuk output layer. Pada contoh ini tertulis `multiple` |
| **Param #** | Jumlah **parameter** pada layer |

**Params** adalah singkatan dari **parameters**, yaitu angka-angka di dalam model, seperti **bobot (*weights*)** dan **bias**. Di sinilah **pola** yang dipelajari model disimpan.

## Trainable dan Non-trainable

| Jenis Parameter | Jumlah | Berasal Dari | Diubah Saat Training? |
| --- | --- | --- | --- |
| **Non-trainable** | **5.432.713** | `keras_layer` (MobileNet V2) | **Tidak** |
| **Trainable** | **120.240** | Layer `dense` | **Ya** |
| **Total** | **5.552.953** | Keduanya | |

Perhatikan bahwa:

- jumlah **non-trainable** sama persis dengan parameter **`keras_layer`**,
- jumlah **trainable** sama persis dengan parameter **`dense`**.

### Dari Mana Angka 120.240?

Layer pertama menghasilkan **1001** angka, dan layer `Dense` mengubahnya menjadi **120** output:

```text
bobot : 1001 × 120 = 120.120
bias  :               120
total :               120.240
```

Angka ini cocok dengan hasil `model.summary()`, sehingga mendukung penjelasan pada materi **Memahami Layer Model**: layer `Dense` menerima **1001** skor, bukan 1280 fitur. Jika inputnya 1280, parameternya akan berjumlah `1280 × 120 + 120 = 153.720`.

## Inilah Manfaat Transfer Learning

Parameter yang **non-trainable** adalah pola yang sudah dipelajari **MobileNet V2** saat dilatih dengan gambar-gambar lain. Pada model kita, bobot tersebut **dibekukan**.

```mermaid
flowchart LR
    A[Gambar anjing] --> B[MobileNet V2<br/>5.432.713 parameter<br/>dibekukan]
    B --> C[Dense<br/>120.240 parameter<br/>dilatih]
    C --> D[120 ras]
```

Kita **tidak perlu** mempelajari sekitar **5,4 juta parameter** tersebut dari nol, yang bisa membutuhkan banyak waktu dan daya komputasi. Kita cukup melatih sekitar **120 ribu parameter** di layer paling atas.

Secara sederhana, kita mengatakan kepada model:

> Data kami berbeda. Gunakan **apa yang sudah kamu pelajari** dari ImageNet untuk membantu **mengenali ras anjing** pada foto kami.

:::note
Hanya **sekitar 2%** dari seluruh parameter yang dilatih.
:::

## MobileNet V2 Dilatih dengan Data Apa?

Menurut halaman modelnya, bobot awal MobileNet V2 diperoleh dari training menggunakan dataset **ILSVRC-2012-CLS** untuk image classification, yang merupakan bagian dari **ImageNet**.

| Istilah | Penjelasan |
| --- | --- |
| **ImageNet** | Database gambar yang sangat besar, berisi **lebih dari 14 juta gambar**, disusun mengikuti hierarki **WordNet** |
| **ILSVRC-2012-CLS** | **Subset** ImageNet untuk klasifikasi, sekitar **1,28 juta gambar training** dalam **1.000 kelas** |

:::caution
Jadi, model ini **tidak** dilatih dengan seluruh 14 juta gambar ImageNet, melainkan dengan **subset ILSVRC-2012**. Output **1001** kelas berasal dari 1.000 kelas tersebut ditambah satu **kelas latar belakang**.
:::

## Mengapa Disebut *Deep* Learning?

Di dalam MobileNet V2 terdapat **banyak layer** yang tersusun **bertingkat**. Jika digambarkan, ada input layer, lalu layer demi layer **terus ke bawah**. Susunan yang **dalam** inilah asal istilah **deep learning**.

Untuk membayangkannya, setiap layer bisa dianggap sebagai **tahap pencari pola** yang bekerja di atas hasil tahap sebelumnya.

![Perbandingan jaringan dengan satu hidden layer dan jaringan dalam dengan banyak hidden layer bertingkat](/img/deeplearning/mengapa-deep-learning.svg)

Pola yang tertulis di samping tiap layer hanya **ilustrasi**. Pada model yang sebenarnya, pembagiannya tidak setegas itu.

:::info
Gambaran "setiap layer adalah model kecil" hanyalah **penyederhanaan**. Pada dasarnya, setiap layer adalah **transformasi** terhadap data, dan seluruh layer bekerja bersama sebagai **satu model**.
:::

## Memeriksa Parameter lewat Kode

Anda bisa menghitung sendiri jumlah parameternya:

```python
import numpy as np

def hitung(daftar_bobot):
    return int(sum(np.prod(w.shape) for w in daftar_bobot))

print("Trainable    :", hitung(model.trainable_weights))
print("Non-trainable:", hitung(model.non_trainable_weights))
```

Output:

```text
Trainable    : 120240
Non-trainable: 5432713
```

Hasil yang diharapkan adalah **120.240** dan **5.432.713**.

## Langkah Selanjutnya

Model sudah siap. Sebelum melatihnya, kita akan membuat **callbacks**, lalu membuat **fungsi untuk melatih model**.

```mermaid
flowchart LR
    A[Model ✅] --> B[Callbacks]
    B --> C[Fungsi training]
```

## Checklist

- [ ] `model.summary()` sudah dijalankan.
- [ ] Bisa membedakan parameter **trainable** dan **non-trainable**.
- [ ] Bisa menghitung asal angka **120.240**.
- [ ] Mengetahui data yang dipakai untuk melatih **MobileNet V2**.

## Ringkasan

- `model.summary()` menampilkan **layer** dan **jumlah parameter**.
- **MobileNet V2** memiliki **5.432.713** parameter yang **dibekukan**.
- Layer **Dense** memiliki **120.240** parameter yang **dilatih**.
- MobileNet V2 dilatih dengan subset **ILSVRC-2012** dari **ImageNet**.
- **Transfer Learning** memanfaatkan pola yang sudah dipelajari, sehingga training jauh lebih ringan.

## Referensi

- [ImageNet](https://www.image-net.org/)
- [Model MobileNet V2 130 224](https://tfhub.dev/google/imagenet/mobilenet_v2_130_224/classification/4)
- [TensorFlow: Transfer learning](https://www.tensorflow.org/tutorials/images/transfer_learning)
