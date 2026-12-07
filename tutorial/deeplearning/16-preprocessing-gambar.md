---
sidebar_position: 17
title: "Preprocessing Gambar"
---

Data sudah terbagi menjadi training dan validation set:

| Data | Isi | Status |
| --- | --- | --- |
| `X_train`, `X_val` | **Path** gambar | Masih berupa string |
| `y_train`, `y_val` | **Label** berupa array boolean NumPy | Sudah bisa diperlakukan sebagai angka |

Sekarang giliran **gambarnya**. Tambahkan heading di notebook:

```markdown
## Preprocessing Gambar (Mengubah Gambar Menjadi Tensor)
```

Mengubah data menjadi tensor adalah hal yang akan terus ditemui saat bekerja dengan TensorFlow, **apa pun jenis datanya**: gambar, audio, maupun teks.

## Bekerja dengan Path, Memproses Saat Dibutuhkan

Kita tidak perlu memproses semua gambar di awal. Gambar cukup diproses **saat dibutuhkan**. Mengolah daftar **path** jauh lebih ringan daripada mengolah data gambarnya.

## Mulai Menggunakan Fungsi

Saat pertama belajar, kita sering menulis banyak baris kode di banyak cell, lalu **menulis ulang** kode yang sama di bagian notebook lain.

Lebih baik biasakan bertanya:

> **Apakah fungsi ini akan saya butuhkan lagi nanti?**

Jika ya, jadikan **fungsi**. Membuatnya memang butuh sedikit waktu di awal, tetapi kodenya cukup **ditulis sekali** dan bisa **dipakai berulang kali**.

## Rencana Fungsi Preprocessing

Fungsi yang akan kita buat memiliki langkah-langkah berikut:

```mermaid
flowchart TD
    A[1. Terima path gambar<br/>sebagai input] --> B[2. Baca file dengan<br/>TensorFlow]
    B --> C[3. Ubah gambar JPEG<br/>menjadi tensor]
    C --> D[4. Ubah ukuran gambar<br/>menjadi 224 x 224]
    D --> E[5. Kembalikan gambar<br/>yang sudah diproses]
```

Fungsi ini khusus untuk **gambar**, tetapi konsepnya sama untuk jenis data lain: **datanya perlu diubah menjadi tensor**.

### Coba Pikirkan

:::info Pertanyaan
Mengapa semua gambar perlu dibuat berukuran **sama**? Cobalah pikirkan jawabannya sebelum membaca penjelasan di bawah.
:::

<details>
<summary>Lihat jawabannya</summary>

- Ukuran gambar asli pada dataset ini **berbeda-beda**.
- Banyak model, terutama model *pre-trained*, mengharapkan input dengan **ukuran tertentu**.
- Gambar yang digabungkan dalam satu **batch** harus memiliki **bentuk (shape) yang sama**.

Menyamakan ukuran gambar adalah praktik umum dalam pipeline Deep Learning. Angka **224 x 224** adalah ukuran yang banyak digunakan model gambar, tetapi **bukan aturan wajib** untuk semua model.

</details>

## Sumber Belajar

Sebelum atau sesudah materi ini, luangkan sekitar **10 menit** untuk membaca masing-masing panduan berikut:

- [**tf.data: Build TensorFlow input pipelines**](https://www.tensorflow.org/guide/data), tentang cara memuat data ke TensorFlow.
- [**Load and preprocess images**](https://www.tensorflow.org/tutorials/load_data/images), tentang cara memuat dan memproses gambar.

Tidak masalah jika belum semuanya dipahami. Tujuannya adalah **mulai mengenal konsepnya**.

## Melihat Isi Sebuah Gambar

Sebelum membuat fungsi, kita bangun dulu pemahaman: **seperti apa gambar di mata komputer?**

Gunakan `imread` (*image read*) dari Matplotlib untuk membaca gambar menjadi **array NumPy**:

```python
# Mengubah gambar menjadi array NumPy
from matplotlib.pyplot import imread

image = imread(filenames[42])
image.shape
```

Contoh output:

```text
(tinggi, lebar, 3)
```

### Memahami Shape Gambar

Hasil `shape` terdiri dari tiga angka:

```text
(tinggi, lebar, channel_warna)
```

| Dimensi | Arti |
| --- | --- |
| **Tinggi** | Jumlah baris piksel |
| **Lebar** | Jumlah kolom piksel |
| **Channel warna** | **3**, yaitu merah, hijau, dan biru (**RGB**) |

Angka tinggi dan lebar **berbeda-beda** untuk setiap gambar. Itulah alasan kita akan menyamakan ukurannya.

## Nilai Piksel

![Gambar tersusun dari piksel, dan setiap piksel memiliki nilai merah, hijau, dan biru](/img/deeplearning/piksel-rgb.svg)

Setiap piksel merupakan kombinasi nilai **merah, hijau, dan biru**. Pada gambar JPEG ini, nilainya berada di rentang **0 sampai 255**.

```python
image
```

Contoh output:

```text
array([[[ R,  G,  B],
        [ R,  G,  B],
        ...]], dtype=uint8)
```

```python
image.min(), image.max()
```

Contoh output:

```text
(0, 255)
```

| Contoh Piksel (R, G, B) | Warna |
| --- | --- |
| `(0, 0, 0)` | Hitam |
| `(255, 255, 255)` | Putih |
| `(255, 0, 0)` | Merah |
| `(0, 255, 0)` | Hijau |
| `(0, 0, 255)` | Biru |

:::note
Satu gambar tertentu belum tentu memiliki nilai **tepat** 0 atau 255. Rentang 0 sampai 255 adalah **batas nilai yang mungkin**. Rentang ini berlaku untuk data bertipe `uint8`, dan format gambar lain bisa menghasilkan rentang yang berbeda.
:::

Pada dasarnya, **gambar adalah kumpulan angka**.

## Dari Array NumPy ke Tensor

Tensor sangat mirip dengan array NumPy. Banyak jenis data bisa diubah menjadi tensor menggunakan `tf.constant()`:

```python
# Mengubah array menjadi tensor
tf.constant(image)
```

Contoh output:

```text
<tf.Tensor: shape=(tinggi, lebar, 3), dtype=uint8, numpy=
array([[[ R,  G,  B],
        ...]], dtype=uint8)>
```

Baca docstring-nya, lalu **jalankan kodenya**.

> **Jika ragu, jalankan kodenya.**

### Membandingkan Keduanya

Agar output tidak terlalu panjang, tampilkan **sebagian** datanya saja:

```python
image[:2]
```

```python
tf.constant(image)[:2]
```

**Nilainya sama.** Perbedaannya terletak pada tipe objeknya:

| | Array NumPy | Tensor TensorFlow |
| --- | --- | --- |
| **Nilai piksel** | Sama | Sama |
| **Tampilan output** | `array(...)` | `<tf.Tensor: ...>` |
| **Komputasi di GPU** | NumPy berjalan di CPU | Bisa dijalankan di **GPU** oleh TensorFlow |

Karena komputasinya bisa berjalan di **GPU**, proses mencari pola pada angka-angka tersebut bisa **jauh lebih cepat** daripada hanya menggunakan CPU.

## Latihan

Sebelum lanjut, lakukan eksperimen sendiri:

- [ ] Ganti angka `42` pada `filenames[42]` dengan indeks lain.
- [ ] Periksa `shape`, nilai minimum, dan nilai maksimumnya.
- [ ] Ubah gambar tersebut menjadi **tensor**.
- [ ] Bandingkan `shape` dari beberapa gambar yang berbeda.

## Langkah Selanjutnya

Kita sudah memahami bahwa gambar adalah **kumpulan nilai piksel** dan bisa diubah menjadi **tensor**. Pada materi berikutnya, kita akan menulis **fungsi preprocessing** yang menjalankan kelima langkah di atas.

## Ringkasan

- Gambar perlu diubah menjadi **tensor** sebelum diproses model.
- Gunakan **fungsi** untuk langkah yang akan dipakai berulang kali.
- Gambar berwarna memiliki shape **(tinggi, lebar, 3)**.
- Nilai piksel pada gambar JPEG ini berada di rentang **0 sampai 255**.
- `tf.constant()` mengubah array menjadi **tensor**.

## Referensi

- [TensorFlow: tf.data](https://www.tensorflow.org/guide/data)
- [TensorFlow: Load and preprocess images](https://www.tensorflow.org/tutorials/load_data/images)
- [Dokumentasi TensorFlow: tf.constant](https://www.tensorflow.org/api_docs/python/tf/constant)
- [Dokumentasi Matplotlib: imread](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.imread.html)
