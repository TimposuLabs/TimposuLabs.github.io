---
sidebar_position: 21
title: "Memvisualisasikan Data Batch"
---

Data kita sudah berbentuk **batch**. Namun, output `element_spec` hanya menampilkan **shape** dan **tipe data**. Kita tahu isinya gambar dan label, tetapi akan jauh lebih mudah dipahami jika bisa **melihatnya langsung**.

Tambahkan penjelasan di notebook:

```markdown
## Memvisualisasikan Data Batch

Data kita sekarang berbentuk batch. Karena agak sulit dipahami,
mari kita visualisasikan.
```

## Membuat Fungsi `show_25_images()`

Karena ada ribuan gambar, kita tampilkan **25 gambar** saja, dalam susunan **5 baris x 5 kolom**. Setiap gambar diberi **label** sebagai judulnya.

```python
import matplotlib.pyplot as plt

def show_25_images(images, labels):
    """
    Menampilkan 25 gambar beserta labelnya dari sebuah data batch.
    """
    # Menyiapkan figure
    plt.figure(figsize=(10, 10))

    # Perulangan untuk 25 gambar
    for i in range(25):
        # Membuat subplot: 5 baris, 5 kolom
        plt.subplot(5, 5, i + 1)

        # Menampilkan gambar
        plt.imshow(images[i])

        # Menambahkan label sebagai judul
        plt.title(unique_breeds[labels[i].argmax()])

        # Menyembunyikan sumbu
        plt.axis("off")

    plt.tight_layout()
```

:::note
Fungsi ini membutuhkan **minimal 25 gambar**. Variabel `unique_breeds` juga harus **masih ada di memori**. Jika runtime baru dimulai ulang, jalankan lagi cell yang membuatnya.
:::

## Memahami Kodenya

| Kode | Fungsi |
| --- | --- |
| `plt.figure(figsize=(10, 10))` | Mengatur ukuran figure. Bisa diubah jika kurang pas |
| `plt.subplot(5, 5, i + 1)` | Membuat posisi grid: **jumlah baris, jumlah kolom, indeks** |
| `plt.imshow(images[i])` | Menampilkan gambar ke-`i` |
| `plt.title(...)` | Menambahkan nama ras |
| `plt.axis("off")` | Menghilangkan garis sumbu dan angka di sekeliling gambar |

:::note
Indeks subplot dimulai dari **1**, sedangkan `range(25)` dimulai dari **0**. Karena itu ditulis `i + 1`.
:::

### Dari One-Hot ke Nama Ras

Label berbentuk **array boolean** berisi 120 nilai. Untuk mendapatkan nama rasnya:

```mermaid
flowchart LR
    A["labels[i]<br/>array boolean"] -->|argmax| B[Indeks, misalnya 19]
    B -->|unique_breeds| C[boston_bull]
```

```python
indeks = y[0].argmax()     # posisi nilai True
unique_breeds[indeks]      # nama ras
```

Contoh output:

```text
'<nama_ras>'
```

:::tip
Jika ada bagian fungsi yang membingungkan, **pisahkan** bagian tersebut dan jalankan sendiri di cell lain. Itu cara yang baik untuk memahami kode.
:::

## Mengambil Satu Batch: *Unbatch*

Fungsi tadi membutuhkan **array gambar** dan **array label**, sedangkan `train_data` adalah dataset yang berisi batch. Kita ambil **satu batch** dengan cara berikut:

```python
train_images, train_labels = next(train_data.as_numpy_iterator())
```

| Bagian | Fungsi |
| --- | --- |
| `as_numpy_iterator()` | Membuat **iterator** yang menghasilkan isi dataset sebagai **array NumPy** |
| `next(...)` | Mengambil **item berikutnya**, di sini batch pertama dari iterator baru |
| `train_images, train_labels` | Memisahkan tuple menjadi gambar dan label |

:::note
Yang diperoleh adalah **satu batch utuh**, bukan satu gambar. TensorFlow juga memiliki method bernama `unbatch()`, yang fungsinya berbeda: memecah **seluruh dataset** menjadi elemen satu per satu.
:::

:::info
Menjalankan kode ini bisa membutuhkan **beberapa saat**. Pada fungsi data batch, kita memakai `map()` dengan `get_image_label()`. Gambar baru **dibaca dan diproses ketika datanya diminta**.
:::

### Memeriksa Isinya

```python
len(train_images), len(train_labels)  # (32, 32)
```

```python
train_images.shape, train_labels.shape  # ((32, 224, 224, 3), (32, 120))
```

| Angka | Asalnya |
| --- | --- |
| `32` | **Batch size** (`BATCH_SIZE = 32`), lihat materi [Mengubah Data Menjadi Batch](./18-mengubah-data-menjadi-batch.md) |
| `224, 224` | Tinggi dan lebar gambar (`IMG_SIZE = 224`) |
| `3` | Channel warna: merah, hijau, biru |
| `120` | Jumlah ras anjing, yaitu panjang setiap label |

Sekarang kita tidak lagi berurusan dengan path file, melainkan **gambar yang sudah diproses**.

## Menampilkan Batch Training

```python
show_25_images(train_images, train_labels)
```

![25 gambar dari satu batch training beserta nama rasnya](/img/deeplearning/batch-training-1.jpg)

Semua gambar berbentuk **persegi**, karena sudah diubah ukurannya menjadi **224 x 224**.

## Menampilkan Batch Validasi

```python
val_images, val_labels = next(val_data.as_numpy_iterator())
show_25_images(val_images, val_labels)
```

## Eksperimen: Mengapa Gambarnya Berubah?

Lakukan percobaan berikut:

1. Jalankan cell **batch training**, lalu ingat beberapa gambar di baris pertama.
2. **Jalankan lagi** cell yang sama. Perhatikan gambarnya **berubah**.
3. Jalankan cell **batch validasi**, ingat beberapa gambarnya.
4. **Jalankan lagi**. Gambar yang muncul **tetap sama**.

Berikut hasil menjalankan ulang cell batch training. Gambar dan labelnya sudah **berbeda** dari sebelumnya:

![25 gambar dari batch training setelah cell dijalankan ulang, berbeda dari sebelumnya](/img/deeplearning/batch-training-2.jpg)

| Dataset | Diacak? | Saat Cell Dijalankan Ulang |
| --- | --- | --- |
| **Training** | Ya | Batch pertamanya **berubah** |
| **Validation** | Tidak | Batch pertamanya **tetap sama** |

### Mengapa Demikian?

Saat membuat data training, kita memanggil `shuffle()`. Secara bawaan, dataset **mengacak ulang setiap kali iterator baru dibuat** (`reshuffle_each_iteration=True`). Setiap kali cell dijalankan, `as_numpy_iterator()` membuat iterator baru, sehingga urutannya berubah. Kita **tidak perlu** membuat ulang `train_data`.

Data validasi **tidak diacak**, sehingga urutannya selalu sama.

:::info Coba pikirkan lagi
Mengapa urutan data validasi yang tetap itu berguna? Salah satu jawabannya: saat nanti membandingkan **prediksi model** dengan gambar, kita bisa melihat **contoh yang sama** dari satu eksperimen ke eksperimen berikutnya.
:::

## Pentingnya Memvisualisasikan Data

Melihat data secara langsung juga membantu kita **memeriksa hasil pipeline**:

- Apakah gambarnya tampil dengan benar?
- Apakah **label** cocok dengan gambarnya?
- Apakah ukuran gambar sudah seragam?
- Apakah ada gambar yang sulit, misalnya anjing yang tertutup benda lain atau digendong seseorang?

## Langkah Selanjutnya

Data sudah disiapkan, dibuat menjadi batch, dan diperiksa secara visual. Langkah berikutnya adalah **membangun dan melatih model**.

```mermaid
flowchart LR
    A[Siapkan data ✅] --> B[Buat batch ✅]
    B --> C[Visualisasi ✅]
    C --> D[Bangun model]
```

## Checklist

- [ ] Fungsi `show_25_images()` sudah dibuat.
- [ ] Satu batch berisi **32 gambar** dan **32 label** sudah diambil.
- [ ] Batch training dan validasi sudah ditampilkan.
- [ ] Perbedaan saat cell dijalankan ulang sudah diamati.

## Ringkasan

- **Visualisasi** membantu memahami dan memeriksa data.
- `as_numpy_iterator()` dan `next()` digunakan untuk **mengambil satu batch**.
- `argmax()` dan `unique_breeds` mengubah label **one-hot** menjadi **nama ras**.
- Data **training diacak ulang** pada setiap iterasi baru, sedangkan data **validasi tetap**.

## Referensi

- [Dokumentasi Matplotlib: subplot](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.subplot.html)
- [Dokumentasi TensorFlow: tf.data.Dataset](https://www.tensorflow.org/api_docs/python/tf/data/Dataset)
- [TensorFlow: tf.data](https://www.tensorflow.org/guide/data)
