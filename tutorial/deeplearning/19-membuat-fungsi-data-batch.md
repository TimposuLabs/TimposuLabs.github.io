---
sidebar_position: 20
title: "Membuat Fungsi Data Batch"
---

Kita sudah punya `process_image()` untuk mengubah gambar menjadi tensor, dan `get_image_label()` untuk menghasilkan pasangan **(gambar, label)**. Namun, `get_image_label()` hanya menangani **satu data**.

Sekarang kita buat fungsi untuk mengubah **seluruh data** menjadi **batch berukuran 32**.

Angka **32** adalah **batch size**, yaitu jumlah gambar dalam satu batch. Alasan memilih nilai ini dibahas pada materi [Mengubah Data Menjadi Batch](./18-mengubah-data-menjadi-batch.md). Di kode, nilainya disimpan dalam variabel `BATCH_SIZE`.

```markdown
Sekarang kita punya cara mengubah data menjadi tuple tensor: (gambar, label).
Selanjutnya, kita buat fungsi untuk mengubah semua data (X dan y) menjadi batch.
```

:::tip
Sumber utama untuk belajar memuat data adalah **dokumentasi TensorFlow**. Tidak masalah jika belum paham saat pertama kali membaca. Baca, coba, lalu coba lagi.
:::

## Tiga Jenis Data Batch

Perlakuannya sedikit berbeda untuk setiap jenis data:

| Jenis Data | Punya Label? | Diacak? | Fungsi yang Dipetakan |
| --- | --- | --- | --- |
| **Training** | Ya | **Ya** | `get_image_label` |
| **Validation** | Ya | Tidak | `get_image_label` |
| **Test** | **Tidak** | Tidak | `process_image` |

Karena data test **tidak punya label**, parameter `y` pada fungsi kita bernilai bawaan `None`.

### Mengapa Training Diacak?

Urutan data pada file aslinya bisa saja memiliki **pola tertentu**. Kita tidak ingin model terpengaruh oleh **urutan**. Model harus bisa belajar dengan baik, dalam urutan apa pun gambar datang.

### Mengapa Validation Tidak Diacak?

:::info Coba pikirkan dulu
Mengapa data validasi tidak perlu diacak?
:::

<details>
<summary>Lihat jawabannya</summary>

- Data validasi hanya dipakai untuk **mengevaluasi**, bukan melatih. Hasil metrik pada seluruh data validasi pada dasarnya tidak dipengaruhi urutan.
- Urutan yang **tetap** memudahkan kita **mencocokkan prediksi** dengan gambar dan label aslinya.

Alasan serupa berlaku untuk **data test**: setiap prediksi harus bisa dicocokkan kembali dengan **file gambarnya**.

</details>

## Tips: Jelaskan Dulu dengan Bahasa Biasa

Jika bingung menulis kodenya, **jelaskan dulu dengan bahasa sehari-hari**. Teknik ini mirip **rubber duck debugging**: bayangkan Anda menjelaskan masalah kepada bebek karet. Bebek itu tidak mengerti apa-apa, sehingga Anda harus menjelaskannya dengan **sangat jelas**.

Penjelasan ini kita jadikan **docstring**:

> Fungsi ini membuat batch dari pasangan gambar (`X`) dan label (`y`). Data diacak jika merupakan data training, tetapi tidak diacak jika merupakan data validasi. Fungsi ini juga menerima data test, yang tidak memiliki label.

## Fungsi `create_data_batches()`

```python
# Ukuran batch
BATCH_SIZE = 32

# Fungsi untuk mengubah data menjadi batch
def create_data_batches(X, y=None, batch_size=BATCH_SIZE,
                        valid_data=False, test_data=False):
    """
    Membuat batch dari pasangan gambar (X) dan label (y).
    Data training diacak, data validasi tidak diacak.
    Juga menerima data test, yang tidak memiliki label.
    """
    # Data test: hanya path file, tanpa label
    if test_data:
        print("Membuat batch data test...")
        data = tf.data.Dataset.from_tensor_slices(tf.constant(X))
        data_batch = data.map(process_image).batch(batch_size)
        return data_batch

    # Data validasi: punya label, tidak perlu diacak
    elif valid_data:
        print("Membuat batch data validasi...")
        data = tf.data.Dataset.from_tensor_slices((tf.constant(X),   # path file
                                                   tf.constant(y)))  # label
        data_batch = data.map(get_image_label).batch(batch_size)
        return data_batch

    # Data training: punya label dan perlu diacak
    else:
        print("Membuat batch data training...")
        data = tf.data.Dataset.from_tensor_slices((tf.constant(X),   # path file
                                                   tf.constant(y)))  # label

        # Acak SEBELUM memproses gambar, karena mengacak path jauh lebih ringan
        data = data.shuffle(buffer_size=len(X))

        # Membuat tuple (gambar, label), sekaligus memproses gambarnya
        data = data.map(get_image_label)

        data_batch = data.batch(batch_size)
        return data_batch
```

:::note
Fungsi ini bisa ditulis lebih ringkas. Namun, versi ini sengaja dibuat **eksplisit** agar alurnya mudah dipahami.
:::

## Memahami Kodenya

### `from_tensor_slices()`

`tf.data.Dataset.from_tensor_slices()` membuat **dataset TensorFlow** dengan **memotong tensor** menjadi elemen satu per satu.

| Input | Isi Setiap Elemen |
| --- | --- |
| `tf.constant(X)` | Satu **path file** |
| `(tf.constant(X), tf.constant(y))` | Pasangan **(path file, label)** |

Perhatikan **tanda kurung ganda** pada data berlabel. `X` dan `y` diberikan sebagai **satu tuple**.

### `map()`

`map()` menerapkan sebuah fungsi ke **setiap elemen** dataset. Di sinilah gunanya kita membuat fungsi sejak awal.

| Data | Fungsi | Hasil |
| --- | --- | --- |
| Berlabel | `get_image_label` | `(gambar, label)` |
| Test | `process_image` | `gambar` |

:::caution
Kesalahan yang mudah terjadi adalah memakai `process_image` untuk **data validasi**. Data validasi **punya label**, jadi harus menggunakan `get_image_label`. Fungsi `process_image` hanya untuk data **tanpa label**.
:::

### `batch()`

`batch()` menggabungkan elemen yang **berurutan** menjadi satu kelompok. Coba contoh sederhana ini:

```python
contoh = tf.data.Dataset.range(8).batch(3)

for isi in contoh:
    print(isi.numpy())
```

```text
[0 1 2]
[3 4 5]
[6 7]
```

Angka `3` adalah **jumlah elemen per batch**, bukan jumlah batch. Batch terakhir berisi sisa data.

:::note
Pada `Dataset.batch()`, ukuran batch **wajib ditentukan**. Nilai bawaan 32 berlaku di tempat lain, misalnya pada `model.fit()` di Keras.
:::

### `shuffle()` dan `buffer_size`

**`buffer_size`** menentukan **seberapa banyak elemen** yang ditampung sebagai kumpulan untuk dipilih secara acak. Agar seluruh data teracak dengan baik, kita atur sebesar **jumlah datanya**: `len(X)`.

Jika `buffer_size` hanya **100**, setiap pengambilan hanya memilih dari **100 elemen yang sedang ada di buffer**. Elemen di bagian akhir data tidak bisa muncul di awal.

### Mengapa Diacak Sebelum `map()`?

Di tutorial lain, Anda mungkin melihat `shuffle()` dipanggil **setelah** `map()`. Dengan buffer sebesar seluruh data, cara itu jauh lebih berat:

| Urutan | Yang Ditampung di Buffer |
| --- | --- |
| `shuffle()` lalu `map()` | **Path file** dan label, sangat ringan |
| `map()` lalu `shuffle()` | **Gambar** hasil preprocessing, memakan banyak waktu dan memori |

Prinsipnya: **acak data saat ukurannya masih paling kecil**. Ini membantu mempercepat jeda antar-eksperimen.

## Membuat Batch Training dan Validasi

```python
train_data = create_data_batches(X_train, y_train)
val_data = create_data_batches(X_val, y_val, valid_data=True)
```

Output yang muncul:

```text
Membuat batch data training...
Membuat batch data validasi...
```

:::tip
Pesan `print` di dalam fungsi membantu kita **memastikan jenis batch yang dibuat sudah benar**, misalnya jika tidak sengaja mengaktifkan `test_data=True`.
:::

## Memeriksa Atribut Data Batch

```python
train_data.element_spec, val_data.element_spec
```

Untuk masing-masing dataset, hasilnya seperti berikut (tampilan bisa sedikit berbeda antarversi):

```text
(TensorSpec(shape=(None, 224, 224, 3), dtype=tf.float32, name=None),
 TensorSpec(shape=(None, 120), dtype=tf.bool, name=None))
```

| Bagian | Shape | Tipe | Arti |
| --- | --- | --- | --- |
| **Gambar** | `(None, 224, 224, 3)` | `float32` | batch, tinggi, lebar, channel warna |
| **Label** | `(None, 120)` | `bool` | batch, 120 ras anjing |

### Mengapa `None`, Bukan 32?

Dimensi pertama adalah **ukuran batch**. Nilainya ditulis `None` karena bisa **berubah-ubah**. Contohnya, batch terakhir bisa berisi kurang dari 32 data.

Untuk melihat ukuran sebenarnya, ambil satu batch:

```python
gambar, label = next(iter(val_data))
print(gambar.shape, label.shape)  # (32, 224, 224, 3) (32, 120)
```

## Cara Belajar Fungsi yang Panjang

Fungsi ini cukup **kompleks**, dan wajar jika membingungkan pada awalnya.

1. **Baca ulang** fungsinya.
2. **Tulis sendiri** kodenya.
3. **Pecah** menjadi baris demi baris, lalu amati hasil tiap barisnya.
4. Baca panduan **Load and preprocess images** dari TensorFlow.

Konsep batch masih sulit dibayangkan hanya dari output seperti di atas. Karena itu, pada materi berikutnya kita akan membuat fungsi untuk **memvisualisasikan isi data batch**.

## Checklist

- [ ] Fungsi `create_data_batches()` sudah dibuat.
- [ ] `train_data` dan `val_data` sudah dibuat.
- [ ] `element_spec` sudah diperiksa.
- [ ] Memahami perbedaan perlakuan data training, validasi, dan test.

## Ringkasan

- `from_tensor_slices()` membuat **dataset** dari tensor.
- `map()` menerapkan fungsi ke **setiap elemen**.
- `batch()` mengelompokkan data.
- Hanya data **training** yang diacak, dan pengacakan dilakukan **sebelum** memproses gambar.
- Data **test** tidak memiliki label.

## Referensi

- [TensorFlow: tf.data](https://www.tensorflow.org/guide/data)
- [Dokumentasi TensorFlow: tf.data.Dataset](https://www.tensorflow.org/api_docs/python/tf/data/Dataset)
- [TensorFlow: Load and preprocess images](https://www.tensorflow.org/tutorials/load_data/images)
