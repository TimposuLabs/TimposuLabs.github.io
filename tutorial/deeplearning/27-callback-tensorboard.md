---
sidebar_position: 28
title: "Membuat Callback TensorBoard"
---

Model sudah siap dan sudah kita pahami ringkasannya. Sebelum melatihnya, kita buat **callbacks** terlebih dahulu.

## Apa Itu Callbacks?

**Callbacks** adalah **fungsi pembantu** yang bisa digunakan model **selama training**, misalnya untuk:

- **menyimpan** progresnya,
- **memeriksa** progresnya,
- **menghentikan training lebih awal** jika model berhenti membaik.

Masih banyak callback lain. Daftarnya bisa dilihat di dokumentasi **Keras callbacks**.

Tambahkan penjelasan di notebook:

```markdown
## Membuat Callbacks

Callbacks adalah fungsi pembantu yang dapat digunakan model selama training,
misalnya untuk menyimpan progres, memeriksa progres, atau menghentikan
training lebih awal jika model berhenti membaik.

Kita akan membuat dua callback: satu untuk TensorBoard yang membantu memantau
progres model, dan satu lagi untuk early stopping yang mencegah model
dilatih terlalu lama.
```

## Mengapa Perlu Callbacks?

Training bisa berlangsung **lama**. Project kita tidak selama itu, tetapi model Deep Learning yang besar bisa dilatih sampai **berhari-hari atau berminggu-minggu**. Dalam kondisi seperti itu, kita tentu ingin tahu:

- Bagaimana **progresnya**?
- Apa yang sedang **terjadi**?
- Apakah training sudah **terlalu lama**? Jika model mulai **overfitting**, training sebaiknya dihentikan.

## Dua Callback yang Akan Dibuat

| Callback | Fungsi |
| --- | --- |
| **TensorBoard** | **Dashboard** untuk memantau progres, misalnya melihat apakah **loss turun** dan **accuracy naik** |
| **Early Stopping** | Menghentikan training jika model **tidak lagi membaik** |

Keduanya berguna untuk hampir semua model Keras. Pada materi ini kita membuat **callback TensorBoard**. **Early stopping** dibuat pada materi selanjutnya.

```mermaid
flowchart LR
    A[Training model] --> B[Callback TensorBoard]
    B --> C[File log]
    C --> D[Dashboard TensorBoard]
```

## Tiga Langkah Menyiapkan TensorBoard

1. **Memuat ekstensi** TensorBoard ke notebook.
2. **Membuat callback** TensorBoard yang menyimpan **log** ke sebuah direktori, lalu memberikannya ke fungsi `fit()` milik model.
3. **Menampilkan log** training dengan magic command TensorBoard, dilakukan **setelah** model dilatih.

## Langkah 1: Memuat Ekstensi TensorBoard

```python
# Memuat ekstensi TensorBoard ke notebook
%load_ext tensorboard
```

Dengan ekstensi ini, TensorBoard dapat ditampilkan **langsung di dalam notebook** Colab.

:::note
Ingat, perintah yang diawali tanda `%` adalah **magic command** milik notebook, bukan sintaks Python biasa. Jika cell ini dijalankan lagi, bisa muncul pesan bahwa ekstensinya sudah dimuat.
:::

## Langkah 2: Membuat Callback

**Log** adalah catatan tentang **performa model selama training**.

### Membuat Folder `logs`

Buat folder bernama **`logs`** di dalam folder project **Dog Vision** pada Google Drive. Di sinilah semua log TensorBoard disimpan.

```text
Dog Vision/
├── logs/       ← log TensorBoard
├── train/
├── test/
└── labels.csv
```

### Mengapa Memakai Tanggal dan Waktu?

Kita akan menjalankan **banyak eksperimen**. Agar bisa dibedakan, setiap eksperimen diberi folder log dengan nama **tanggal dan waktu** saat dijalankan.

### Kode Fungsi

```python
import datetime
import os
import tf_keras

# Fungsi untuk membuat callback TensorBoard
def create_tensorboard_callback():
    """
    Membuat callback TensorBoard dengan folder log
    berdasarkan tanggal dan waktu saat ini.
    """
    # Folder log: logs/<tanggal-waktu>
    logdir = os.path.join(
        "drive/MyDrive/Dog Vision/logs",
        datetime.datetime.now().strftime("%Y%m%d-%H%M%S")
    )
    return tf_keras.callbacks.TensorBoard(logdir)
```

:::caution
Karena model kita dibuat dengan **`tf_keras`**, callback-nya juga harus dari **`tf_keras`**. Video memakai `tf.keras.callbacks.TensorBoard`, yang pada TensorFlow baru merujuk ke **Keras 3**. Jangan mencampur keduanya.
:::

### Memahami Kodenya

| Kode | Fungsi |
| --- | --- |
| `os.path.join(a, b)` | Menggabungkan **bagian path** dengan pemisah yang benar |
| `datetime.datetime.now()` | Mengambil **tanggal dan waktu saat ini** |
| `.strftime(...)` | Mengubah waktu menjadi **teks** dengan format tertentu |
| `TensorBoard(logdir)` | Membuat callback yang menyimpan log ke `logdir` |

### Format Waktu

| Kode | Arti | Contoh |
| --- | --- | --- |
| `%Y` | Tahun (4 digit) | `2026` |
| `%m` | Bulan | `11` |
| `%d` | Tanggal | `28` |
| `%H` | Jam (24 jam) | `17` |
| `%M` | Menit | `25` |
| `%S` | Detik | `09` |

Contoh hasil path-nya:

```text
drive/MyDrive/Dog Vision/logs/20261128-172509
```

Format waktu bisa diganti sesuai kebutuhan. Susunan **tahun-bulan-tanggal-jam** memudahkan pengurutan.

:::note
Runtime Colab umumnya memakai zona waktu **UTC**. Jadi, nama folder bisa **berbeda** dari waktu lokal Anda. Di WIB, selisihnya **7 jam**.
:::

### Apa yang Direkam TensorBoard?

Callback ini mencatat berbagai informasi untuk divisualisasikan, antara lain:

- grafik **metrik** dan **loss**,
- **graph** model,
- informasi lain selama training.

## Mencoba Fungsinya

```python
tensorboard_callback = create_tensorboard_callback()
print(tensorboard_callback.log_dir)
```

Callback ini nantinya diberikan ke `fit()` lewat argumen `callbacks`. Gambaran singkatnya:

```python
# Contoh pemakaian, akan dilakukan pada materi training
# model.fit(..., callbacks=[tensorboard_callback])
```

`fit()` mirip dengan yang pernah dipakai di **Scikit-Learn**: fungsi untuk **melatih** model.

:::tip
Buat callback **baru untuk setiap eksperimen**, agar lognya tersimpan di folder yang berbeda.
:::

## Langkah 3: Menampilkan Log (Nanti)

Setelah model dilatih, log bisa ditampilkan dengan perintah seperti berikut:

```python
%tensorboard --logdir "drive/MyDrive/Dog Vision/logs"
```

Praktiknya dilakukan **setelah training**.

## Status Persiapan

- [x] Memuat ekstensi TensorBoard.
- [x] Membuat fungsi callback TensorBoard.
- [ ] Menampilkan log setelah model dilatih.

Pada materi berikutnya, kita akan membuat **callback early stopping**. Setelah itu, kita bersiap **melatih model** dan menjalankan beberapa eksperimen.

## Checklist

- [ ] Ekstensi TensorBoard sudah dimuat.
- [ ] Folder `logs` sudah dibuat di folder **Dog Vision**.
- [ ] Fungsi `create_tensorboard_callback()` sudah dibuat.
- [ ] Path log sudah diperiksa.

## Ringkasan

- **Callbacks** membantu model selama proses training.
- **TensorBoard** digunakan untuk **memantau** progres training.
- **Early stopping** mencegah model dilatih terlalu lama.
- Setiap eksperimen disimpan di folder log berdasarkan **tanggal dan waktu**.

## Referensi

- [Keras: Callbacks](https://keras.io/api/callbacks/)
- [TensorBoard di notebook](https://www.tensorflow.org/tensorboard/tensorboard_in_notebooks)
- [Dokumentasi Python: strftime](https://docs.python.org/3/library/datetime.html#strftime-and-strptime-format-codes)
- Rangkuman ini disusun dari catatan belajar kursus *Complete A.I. & Machine Learning, Data Science Bootcamp* (Udemy).
