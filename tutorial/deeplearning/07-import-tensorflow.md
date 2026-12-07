---
sidebar_position: 8
title: "Menyiapkan Notebook dan Import TensorFlow"
---

Data sudah tersedia di Google Drive dan dapat diakses dari Colab. Sekarang kita **merapikan notebook**, menuliskan gambaran masalah, lalu melakukan **import TensorFlow**.

Karena banyak library sudah terpasang di Colab, kita tidak perlu membuat *environment* dari awal seperti saat menggunakan Miniconda.

## Merapikan Notebook

Perintah `unzip` cukup dijalankan satu kali. Cell tersebut bisa **dihapus**, atau dijadikan **komentar** agar tidak dijalankan lagi:

```python
# !unzip "drive/MyDrive/Dog Vision/dog-breed-identification.zip" -d "drive/MyDrive/Dog Vision/"
```

## Membuat Dokumentasi Project

Tambahkan **text cell** di bagian paling atas notebook, lalu tulis judul, tujuan, dan gambaran masalahnya. Contoh isinya:

```markdown
# 🐶 End-to-end Multiclass Dog Breed Classification

Notebook ini membangun image classifier multiclass secara end-to-end
menggunakan TensorFlow 2 dan TensorFlow Hub.

## 1. Problem
Menentukan ras seekor anjing berdasarkan fotonya.

## 2. Data
Kompetisi Kaggle Dog Breed Identification:
https://www.kaggle.com/c/dog-breed-identification/data

## 3. Evaluation
File berisi probabilitas prediksi tiap ras untuk setiap gambar test.
https://www.kaggle.com/c/dog-breed-identification/overview/evaluation

## 4. Features
- Data berupa gambar (tidak terstruktur), sehingga cocok menggunakan
  deep learning atau transfer learning.
- Ada 120 ras anjing, berarti ada 120 kelas.
- Ada sekitar 10.000 gambar training, yang memiliki label.
- Ada sekitar 10.000 gambar test, yang tidak memiliki label.
```

Bagian-bagian ini mengikuti **6 langkah pemodelan Machine Learning**. Dua langkah lainnya, **Modelling** dan **Experimentation**, akan dikerjakan pada tahap selanjutnya.

:::tip
Dokumentasi bukan hanya untuk orang lain yang membaca notebook Anda. Dokumentasi juga membantu **diri sendiri** memahami tujuan yang sedang dikerjakan. Pahami dulu **masalahnya**, baru siapkan tools-nya.
:::

## 1. Problem

> Saat melihat seekor anjing lalu memotretnya, saya ingin tahu **ras anjing** tersebut.

Menuliskan masalah dalam situasi nyata seperti ini membuat tujuan model lebih mudah dipahami.

## 2. Data

Data berasal dari kompetisi Kaggle [Dog Breed Identification](https://www.kaggle.com/c/dog-breed-identification/data).

## 3. Evaluation

Sebelum melihat aturan kompetisi, coba pikirkan: metrik apa yang cocok untuk klasifikasi? Salah satu yang paling umum adalah **accuracy**.

Namun, kompetisi ini menggunakan **Multiclass Log Loss**. Karena itu, biasakan membaca halaman [Evaluation](https://www.kaggle.com/c/dog-breed-identification/overview/evaluation) pada setiap kompetisi.

Untuk setiap gambar test, kita harus memberikan **probabilitas untuk semua 120 ras**, bukan hanya satu nama ras. File hasilnya mengikuti format berikut (disederhanakan menjadi tiga ras):

```text
id,ras_a,ras_b,ras_c
gambar_001,0.90,0.07,0.03
gambar_002,0.10,0.25,0.65
```

Gunakan `sample_submission.csv` untuk melihat nama kolom yang sebenarnya.

### Mengenal Multiclass Log Loss

Secara sederhana, log loss menilai **seberapa besar probabilitas yang diberikan model pada kelas yang benar**:

$$
\text{LogLoss} = -\frac{1}{N} \sum_{i=1}^{N} \sum_{j=1}^{M} y_{ij} \log(p_{ij})
$$

| Simbol | Arti |
| --- | --- |
| $N$ | Jumlah gambar |
| $M$ | Jumlah kelas |
| $y_{ij}$ | Bernilai 1 jika gambar $i$ termasuk kelas $j$, selain itu 0 |
| $p_{ij}$ | Probabilitas prediksi bahwa gambar $i$ termasuk kelas $j$ |

**Semakin kecil nilainya, semakin baik.** Model yang sangat yakin pada jawaban yang **salah** akan mendapat penalti besar.

:::info
Kompetisi ini sudah ditutup dan termasuk kategori **Playground**. Format file submission-nya tetap kita jadikan target hasil akhir project.
:::

## 4. Features

Informasi penting tentang data:

| Aspek | Keterangan |
| --- | --- |
| **Jenis data** | Gambar (tidak terstruktur) |
| **Pendekatan** | Deep Learning atau Transfer Learning |
| **Jumlah ras** | 120 |
| **Tipe masalah** | Multiclass classification |
| **Data training** | Sekitar 10.000+ gambar, **memiliki label** |
| **Data test** | Sekitar 10.000+ gambar, **tanpa label** (akan diprediksi) |

Jika hanya ada **2 kelas**, masalahnya disebut **binary classification**, misalnya memprediksi apakah seseorang memiliki penyakit jantung atau tidak.

:::caution
`labels.csv` memiliki **10.222 ID unik**, sedangkan hitungan isi folder `train` di komputer bisa menunjukkan angka yang sedikit berbeda, misalnya **10.223**. Salah satu kemungkinannya adalah ada item lain yang ikut terhitung, seperti file tersembunyi. Untuk memastikannya, hitung hanya file gambar:

```python
import os

gambar = [f for f in os.listdir("drive/MyDrive/Dog Vision/train") if f.endswith(".jpg")]
print(len(gambar))
```

Output:

```text
10222
```
:::

## Menggunakan Judul sebagai Navigasi

Judul (*heading*) di text cell otomatis muncul di panel **Table of contents** di sisi kiri Colab. Dengan begitu, kita bisa melompat antarbagian notebook dengan cepat.

Tambahkan bagian baru untuk menyiapkan workspace:

```markdown
## Menyiapkan Workspace

- Import TensorFlow
- Import TensorFlow Hub
- Memastikan GPU tersedia
```

## Import TensorFlow

Sesuai workflow, data gambar perlu diubah menjadi **tensor** menggunakan **TensorFlow**. Singkatan yang umum digunakan adalah `tf`, sama seperti `np` untuk NumPy dan `pd` untuk pandas.

```python
import tensorflow as tf

print("Versi TensorFlow:", tf.__version__)
```

Contoh output:

```text
Versi TensorFlow: 2.x.x
```

Perhatikan `__version__` menggunakan **dua garis bawah** di depan dan **dua** di belakang.

:::tip
Colab menyediakan *autocomplete*. Namun, saat sedang belajar, cobalah **mengetik kodenya sendiri** agar lebih terbiasa.
:::

### Jika Perlu Memulai Ulang Runtime

Jika diminta memulai ulang, buka menu **Runtime**, lalu pilih **Restart session** (pada tampilan lama bernama **Restart runtime**). Setelah itu, jalankan kembali cell yang diperlukan. Variabel di memori akan hilang saat runtime dimulai ulang.

### Memeriksa Versi

Project ini membutuhkan **TensorFlow 2.x**. Pastikan angka versinya diawali dengan `2`.

:::note
Pada versi lama, Colab masih menggunakan **TensorFlow 1.15** secara bawaan, sehingga muncul pesan bahwa versi bawaannya akan beralih ke 2.x. Colab saat ini sudah menggunakan TensorFlow 2.x. Jika versi Anda sudah 2.x, Anda tidak memerlukan trik untuk mengganti versi.
:::

## Import TensorFlow Hub

Kita juga akan menggunakan **TensorFlow Hub** untuk memilih model *pre-trained*:

```python
import tensorflow_hub as hub

print("Versi TensorFlow Hub:", hub.__version__)
```

Contoh output:

```text
Versi TensorFlow Hub: 0.x.x
```

:::caution
**TensorFlow 2.16 ke atas** menggunakan **Keras 3** secara bawaan. `hub.KerasLayer`, yang biasa dipakai untuk memuat model TensorFlow Hub, dapat menimbulkan error jika digabung dengan Keras 3. Salah satu solusinya adalah menggunakan paket **`tf_keras`** (Keras 2) saat membangun model. Ingat catatan ini ketika sampai di tahap pembuatan model.
:::

## Checklist

- [ ] Cell `unzip` sudah dihapus atau dijadikan komentar.
- [ ] Notebook memiliki judul dan penjelasan masalah.
- [ ] Bagian Problem, Data, Evaluation, dan Features sudah ditulis.
- [ ] TensorFlow berhasil di-import dengan versi 2.x.
- [ ] TensorFlow Hub berhasil di-import.

## Ringkasan

- Pahami **masalah, data, dan cara evaluasinya** sebelum menulis kode.
- Kompetisi ini menggunakan **Multiclass Log Loss**, dengan probabilitas untuk **120 ras**.
- Gambar training **memiliki label**, sedangkan gambar test **tidak**.
- TensorFlow di-import dengan `import tensorflow as tf`.
- Selalu periksa **versi library** yang digunakan.

## Referensi

- [Kaggle: Evaluation Dog Breed Identification](https://www.kaggle.com/c/dog-breed-identification/overview/evaluation)
- [Dokumentasi TensorFlow](https://www.tensorflow.org/)
- [TensorFlow Hub](https://www.tensorflow.org/hub)
