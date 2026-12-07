---
sidebar_position: 19
title: "Mengubah Data Menjadi Batch"
---

Fungsi `process_image()` sudah bisa mengubah gambar menjadi **tensor**. Kita masih berada di langkah **menyiapkan data**, sebelum memilih model.

Berdasarkan panduan TensorFlow tentang pemuatan data, data sebaiknya diberikan ke model dalam bentuk **batch**. Konsep ini berlaku untuk **semua jenis data**. Gambar hanyalah contoh yang sedang kita pakai.

## Apa Itu Batch?

**Batch** (sering juga disebut **mini-batch**) adalah **sebagian kecil** dari keseluruhan data yang diproses **sekaligus**.

Dengan batch berukuran 32, model memproses **32 gambar**, lalu **32 gambar berikutnya**, dan seterusnya sampai seluruh data selesai diproses.

```mermaid
flowchart LR
    A[Seluruh data<br/>training] --> B[Batch 1<br/>32 gambar]
    A --> C[Batch 2<br/>32 gambar]
    A --> D[...]
    A --> E[Batch terakhir<br/>sisa gambar]
    B --> M[Model]
    C --> M
    D --> M
    E --> M
```

Untuk **800** data training dengan batch size **32**, jumlahnya tepat **25 batch**. Jika jumlah data tidak habis dibagi, batch terakhir berisi lebih sedikit data.

## Mengapa Menggunakan Batch?

Memproses lebih dari **10.000 gambar sekaligus** bisa melampaui **kapasitas memori**.

GPU sangat cepat dalam komputasi, tetapi **memorinya terbatas**. Sebagai contoh, RAM komputer bisa 16 GB, sedangkan memori GPU bisa saja hanya 8 GB. Jika data yang diproses melebihi memori tersebut, training bisa **gagal**. Dengan batch, data yang perlu ada di memori jauh lebih sedikit.

### Perkiraan Kasar

Satu gambar hasil preprocessing berukuran 224 x 224 x 3, dengan tipe `float32` (4 byte per nilai):

```text
224 × 224 × 3 × 4 byte = 602.112 byte (sekitar 0,6 MB)
```

| Jumlah Gambar | Perkiraan Memori untuk Gambar Saja |
| --- | --- |
| 1 | sekitar 0,6 MB |
| **32** | sekitar **19 MB** |
| **10.222** | sekitar **6,2 GB** |

:::note
Training membutuhkan memori **jauh lebih banyak** daripada angka ini, karena model dan hasil perhitungannya juga disimpan di memori.
:::

## Berapa Batch Size yang Baik?

**32** adalah **nilai bawaan** yang banyak digunakan, misalnya oleh `model.fit()` di Keras. Nilai ini merupakan **titik awal** yang baik, dan bisa diubah jika diperlukan.

```python
# Ukuran batch
BATCH_SIZE = 32
```

**Yann LeCun**, salah satu tokoh penting Deep Learning, pernah menulis di Twitter yang intinya **menyarankan agar tidak memakai mini-batch lebih besar dari 32**. Alasannya, batch besar dapat memperburuk *test error*. Ia merujuk paper [**Revisiting Small Batch Training for Deep Neural Networks**](https://arxiv.org/abs/1804.07612) karya Masters dan Luschi.

:::info
Anggap ini sebagai **panduan**, bukan hukum mutlak. Batch size terbaik tergantung pada data, model, pengaturan training, dan memori yang tersedia. Banyak project berhasil menggunakan batch yang lebih besar. **Eksperimen** tetap diperlukan.
:::

### Tips Mencari Informasi

Saat menemukan **nama tokoh** di bidang Machine Learning, coba cari **nama tersebut bersama konsep yang ingin dipelajari**, misalnya:

- `Yann LeCun batch size`
- `Jeremy Howard batch size`

Anda bisa menemukan diskusi, tulisan, atau paper yang berguna. Tetap periksa sumbernya, karena pendapat tokoh pun perlu dibandingkan dengan bukti.

:::tip
**Bagikan pekerjaan dan pengetahuan Anda.** Banyak hal bermanfaat bisa kita temukan karena ada orang yang mau membagikannya.
:::

## Format yang Dibutuhkan: Pasangan Tensor

Tambahkan heading di notebook:

```markdown
## Mengubah Data Menjadi Batch

Agar bisa diolah TensorFlow dengan efisien, data kita siapkan dalam bentuk
tuple tensor seperti ini: (gambar, label)
```

Setiap data berupa **pasangan**:

```text
(tensor gambar, tensor label)
```

Pasangan ini nantinya dikelompokkan **32 sekaligus**. Model mempelajari pola yang menghubungkan **gambar** dengan **labelnya**, batch demi batch, sampai seluruh data diproses.

## Membuat Fungsi `get_image_label()`

Sebelum membuat batch, kita perlu fungsi yang menghasilkan pasangan tersebut. Karena fungsi `process_image()` sudah ada, fungsinya sangat sederhana:

```python
# Fungsi untuk menghasilkan tuple (gambar, label)
def get_image_label(image_path, label):
    """
    Menerima path gambar dan labelnya, memproses gambar tersebut,
    lalu mengembalikan tuple (gambar, label).
    """
    image = process_image(image_path)
    return image, label
```

| Bagian | Fungsi |
| --- | --- |
| `image_path` | Path file gambar |
| `label` | Label yang sesuai dengan gambar tersebut |
| `process_image(image_path)` | Mengubah gambar menjadi tensor |
| `return image, label` | Mengembalikan keduanya sebagai **tuple** |

Fungsi ini juga bisa ditulis lebih ringkas dengan `return process_image(image_path), label`.

## Mencoba Fungsi

Gunakan data ke-42 dari `X` dan `y`:

```python
# Contoh penggunaan
gambar, label = get_image_label(X[42], y[42])

print("Tipe gambar :", type(gambar))
print("Shape gambar:", gambar.shape)
print("Tipe label  :", type(label))
```

Contoh output:

```text
Tipe gambar : <class 'tensorflow.python.framework.ops.EagerTensor'>
Shape gambar: (224, 224, 3)
Tipe label  : <class 'numpy.ndarray'>
```

Hasilnya:

- **Gambar** sudah berupa **tensor**, karena diproses oleh `process_image()`.
- **Label** masih berupa **array boolean NumPy**.

Label bisa diubah menjadi tensor dengan `tf.constant()`:

```python
(process_image(X[42]), tf.constant(y[42]))
```

Contoh output:

```text
(<tf.Tensor: shape=(224, 224, 3), dtype=float32, numpy=array(..., dtype=float32)>,
 <tf.Tensor: shape=(120,), dtype=bool, numpy=array(...)>)
```

Sekarang kita memiliki pasangan **(gambar, label)** dalam bentuk tensor.

:::info
Sebagian besar pekerjaan Machine Learning adalah **menyiapkan data ke format yang sesuai dengan model**. Pola pasangan **(data, label)** berlaku juga untuk teks atau audio. Yang berbeda adalah **cara preprocessing** datanya.
:::

## Langkah Selanjutnya

Pada materi berikutnya, kita akan membuat fungsi yang mengubah pasangan **(gambar, label)** menjadi **batch**. Ada beberapa hal yang perlu diperhatikan, karena perlakuannya berbeda untuk data **training**, **validation**, dan **test**.

## Checklist

- [ ] Memahami konsep **batch** dan alasannya.
- [ ] `BATCH_SIZE` diatur ke **32**.
- [ ] Fungsi `get_image_label()` sudah dibuat.
- [ ] Hasil fungsinya berupa **tuple (gambar, label)**.

## Ringkasan

- **Batch** adalah sebagian data yang diproses sekaligus.
- Batch membantu agar pemrosesan **muat di memori**.
- **32** adalah titik awal yang umum untuk batch size.
- Data disiapkan dalam bentuk pasangan **(gambar, label)**.
- `get_image_label()` menggabungkan **preprocessing gambar** dengan **labelnya**.

## Referensi

- [Paper: Revisiting Small Batch Training for Deep Neural Networks](https://arxiv.org/abs/1804.07612)
- [TensorFlow: tf.data](https://www.tensorflow.org/guide/data)
- [TensorFlow: Load and preprocess images](https://www.tensorflow.org/tutorials/load_data/images)
