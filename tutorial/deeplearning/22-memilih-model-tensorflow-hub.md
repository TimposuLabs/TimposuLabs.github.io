---
sidebar_position: 23
title: "Memilih Model dari TensorFlow Hub"
---

Kita sudah menentukan **input shape** dan **output shape**. Satu hal lagi yang dibutuhkan adalah **model**. Sekarang kita memilihnya dari **TensorFlow Hub**.

## Apa Itu TensorFlow Hub?

**TensorFlow Hub** adalah library untuk **mempublikasikan, menemukan, dan memakai** bagian model Machine Learning yang dapat **digunakan kembali**.

Bagian tersebut berisi **graph TensorFlow** beserta **bobot (*weights*)** dan aset pendukungnya. Bobot menyimpan **pola yang sudah dipelajari** model. Pola ini bisa dipakai ulang untuk tugas lain, yang disebut **Transfer Learning**.

Manfaat Transfer Learning:

| Manfaat | Penjelasan |
| --- | --- |
| **Data lebih sedikit** | Bisa melatih model dengan dataset yang lebih kecil |
| **Generalisasi** | Dapat membantu model bekerja lebih baik pada data baru |
| **Lebih cepat** | Waktu training berkurang |

:::info
Daripada setiap orang melatih model dari nol, yang menghabiskan **komputasi, waktu, dan sumber daya**, pola dari model yang sudah dilatih **dipublikasikan** agar bisa dimanfaatkan orang lain.
:::

## Sumber Model Pre-trained Lainnya

TensorFlow adalah salah satu framework Deep Learning terbesar, tetapi bukan satu-satunya sumber model:

| Sumber | Isi |
| --- | --- |
| [**TensorFlow Hub**](https://www.tensorflow.org/hub) | Model untuk TensorFlow |
| [**PyTorch Hub**](https://pytorch.org/hub/) | Model untuk PyTorch |
| [**Model Zoo**](https://modelzoo.co/) | Kumpulan kode Deep Learning dan model pre-trained |
| **Papers with Code** | Di video: tren penelitian terbaru beserta paper dan kodenya |
| [**Kaggle Models**](https://www.kaggle.com/models) | Koleksi model, termasuk model dari TensorFlow Hub |

:::note
Kondisi layanan ini sudah berubah sejak video direkam. Model **TensorFlow Hub** (`tfhub.dev`) dipindahkan ke **Kaggle Models**, sedangkan situs **Papers with Code** sudah dihentikan.
:::

## Belum Ada Peta yang Baku

Saat belajar Scikit-Learn, ada **peta pemilihan model** (*machine learning map*) yang sudah cukup mapan. Untuk Deep Learning, panduan sebaku itu **belum ada**, karena bidangnya masih berkembang cepat. Karena itu, sumber-sumber di atas sangat membantu. Perlu diingat, **neural network** hanyalah salah satu jenis model Machine Learning.

### Cara Belajar: Dari Project

Mempelajari semuanya dari nol adalah pendekatan yang bagus. Namun, di sini kita **mendahulukan project**:

```mermaid
flowchart LR
    A[Kerjakan project<br/>end-to-end] --> B[Muncul rasa<br/>ingin tahu]
    B --> C[Dalami cara kerja<br/>di balik layar]
    C --> D[Terapkan pada<br/>project sendiri]
```

Setelah merasakan satu project dari awal sampai akhir, kita biasanya terdorong untuk **memahami lebih dalam** dan **meningkatkan hasilnya**. Seberapa dalam mempelajarinya, Anda yang menentukan.

## Mulai dari Masalah

Di sinilah pentingnya **mendefinisikan masalah** sejak awal notebook:

> **Menentukan ras seekor anjing berdasarkan fotonya.**

Di TensorFlow Hub, model bisa dijelajahi berdasarkan **domain masalah**:

1. Pilih domain **Image**.
2. Pilih tugas **image classification**.

Kategori lain, misalnya *image augmentation*, *feature vector*, atau *generator*, bukan yang kita cari saat ini.

:::tip
Di tampilan Kaggle Models, gunakan **filter atau pencarian** untuk tugas, framework, dan nama model. Susunan menunya berbeda dari yang ada di video.
:::

## Mengenal Arsitektur Model

**Arsitektur** adalah **susunan** sebuah neural network, yaitu jenis layer dan cara layer tersebut dihubungkan. Beberapa nama yang akan sering ditemui:

- **Inception ResNet V2**
- **ResNet V2 50**, **101**, dan seterusnya
- **MobileNet V2**

### Contoh: ResNet-50

Kita **tidak** akan memakai ResNet. Namun, contohnya menarik. Instruktur menunjukkan slide dari presentasi **PyTorch at Tesla** oleh **Andrej Karpathy**, yang menyebut bahwa sistem *computer vision* Tesla memakai *backbone* sejenis **ResNet-50** (dengan modifikasi dan layer tambahan).

Artinya, **arsitektur yang serupa dengan yang dipakai di industri** juga bisa kita manfaatkan. Tentu saja, arsitektur yang sama **tidak berarti** modelnya sama, karena data dan layer tambahannya berbeda.

### Apakah Angka Lebih Besar Selalu Lebih Baik?

Dalam **satu keluarga model**, angka yang lebih besar **sering** menandakan model yang lebih besar. Model seperti ini bisa lebih akurat, tetapi **lebih lambat** dan lebih berat.

| Contoh Angka | Arti |
| --- | --- |
| `50` pada ResNet 50 | Jumlah **layer** (kedalaman) |
| `130` pada MobileNet V2 130 | **Pengali lebar** 1,3 |
| `224` pada MobileNet V2 130 224 | **Ukuran input** gambar |

:::caution
Angka yang lebih besar **bukan jaminan** hasil yang lebih baik, dan angka antarkeluarga model **tidak bisa dibandingkan langsung**. Bandingkan lewat **eksperimen** pada data Anda.
:::

## Pilihan Kita: MobileNet V2

Model yang digunakan adalah **MobileNet V2 130 224** untuk **image classification**.

**MobileNet V2** adalah keluarga arsitektur neural network yang dirancang **efisien** untuk image classification dan tugas sejenis, **termasuk di perangkat** seperti ponsel (*on-device*).

Ini cocok dengan skenario kita: saat melihat seekor anjing di kafe, kita ingin **memotretnya dengan ponsel** dan mengetahui rasnya.

### Membaca Halaman Model

Sebelum memakai sebuah model, baca halamannya. Yang perlu diperhatikan:

| Informasi | Untuk Model Ini |
| --- | --- |
| **Format** | **TF2 SavedModel**. Halaman di video menyebut perlu TensorFlow 2, atau 1.15 ke atas |
| **Ukuran input** | **224 x 224**, 3 channel warna |
| **Rentang nilai piksel** | **0 sampai 1** |
| **Data training** | **ImageNet** |

Dari halaman inilah **input shape** kita berasal. Preprocessing yang sudah dibuat, yaitu ukuran **224** dan nilai **0–1**, sesuai dengan kebutuhan model.

:::info
Versi **classification** model ini mengeluarkan skor untuk kelas-kelas **ImageNet** (1001 kelas, termasuk kelas latar belakang), bukan **120 ras** kita. Karena itu, outputnya masih perlu disesuaikan saat membangun model.
:::

## Menyimpan URL Model

Salin URL model, lalu simpan sebagai string:

```python
# URL model dari TensorFlow Hub
MODEL_URL = "https://tfhub.dev/google/imagenet/mobilenet_v2_130_224/classification/4"
```

Angka di bagian akhir URL adalah **versi model**. Pastikan URL-nya sesuai dengan halaman model yang Anda buka.

:::caution
Seperti dibahas pada materi import TensorFlow, **TensorFlow 2.16 ke atas** menggunakan **Keras 3**, dan `hub.KerasLayer` bisa menimbulkan error jika digabung dengannya. Gunakan **`tf_keras`** saat membangun model.
:::

## Tiga Bahan Sudah Lengkap

```python
# Input shape untuk model
INPUT_SHAPE = [None, IMG_SIZE, IMG_SIZE, 3]

# Output shape untuk model
OUTPUT_SHAPE = len(unique_breeds)

# URL model dari TensorFlow Hub
MODEL_URL = "https://tfhub.dev/google/imagenet/mobilenet_v2_130_224/classification/4"
```

| Bahan | Variabel | Status |
| --- | --- | --- |
| Input shape | `INPUT_SHAPE` | ✅ |
| Output shape | `OUTPUT_SHAPE` | ✅ |
| Model | `MODEL_URL` | ✅ |

Pada materi berikutnya, ketiganya akan digabungkan dalam **fungsi yang membuat model**, lalu model tersebut dilatih dengan data kita.

## Tugas

- [ ] Baca penjelasan tentang **TensorFlow Hub**.
- [ ] Cari tahu tentang **MobileNet**.
- [ ] Baca halaman model **MobileNet V2 130 224**, walaupun belum semuanya dipahami.

## Ringkasan

- **TensorFlow Hub** menyediakan model pre-trained untuk **Transfer Learning**.
- Pilih model berdasarkan **domain dan jenis masalah**.
- Model yang lebih besar **tidak selalu lebih baik**, dan biasanya lebih berat.
- Kita memakai **MobileNet V2 130 224**.
- Sesuaikan **preprocessing** dengan kebutuhan model.

## Referensi

- [TensorFlow Hub](https://www.tensorflow.org/hub)
- [Model MobileNet V2 130 224](https://tfhub.dev/google/imagenet/mobilenet_v2_130_224/classification/4)
- [Paper: MobileNetV2](https://arxiv.org/abs/1801.04381)
- [Kaggle Models](https://www.kaggle.com/models)
- Rangkuman ini disusun dari catatan belajar kursus *Complete A.I. & Machine Learning, Data Science Bootcamp* (Udemy).
