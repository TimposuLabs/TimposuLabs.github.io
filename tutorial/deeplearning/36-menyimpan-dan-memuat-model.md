---
sidebar_position: 37
title: "Menyimpan dan Memuat Model"
---

Kita sudah mulai mengevaluasi **Dog Vision** dengan memvisualisasikan prediksinya. Sekarang kita pelajari cara **menyimpan** model dan **memuatnya kembali**.

## Tantangan: Confusion Matrix

:::info Tantangan tambahan
Kita sudah punya **label prediksi** dan **label asli**. **Bagaimana cara membuat confusion matrix** untuk mengetahui di mana model kebingungan?
:::

**Confusion matrix** membandingkan label prediksi dengan label asli, sehingga terlihat **kelas mana yang sering tertukar**. Alat ini berguna untuk berbagai masalah **multiclass classification**.

<details>
<summary>Lihat salah satu jawaban</summary>

Dengan 120 kelas, matriksnya berukuran 120 x 120. Mencari pasangan yang paling sering tertukar lebih mudah dibaca daripada menampilkan seluruh matriks:

```python
from sklearn.metrics import confusion_matrix
import pandas as pd

label_prediksi = [get_pred_label(p) for p in predictions]

matriks = confusion_matrix(val_labels, label_prediksi, labels=unique_breeds)
tabel = pd.DataFrame(matriks, index=unique_breeds, columns=unique_breeds)

pasangan = tabel.stack()
asli = pasangan.index.get_level_values(0)
tebakan = pasangan.index.get_level_values(1)

salah = pasangan[(asli != tebakan) & (pasangan > 0)]
salah.sort_values(ascending=False).head(10)
```

Contoh output:

```text
<label_asli>  <label_prediksi>    <jumlah>
...
dtype: int64
```

Baris menunjukkan **label asli**, dan kolom menunjukkan **prediksi**. Karena data validasi hanya 200 gambar, jumlah tiap pasangan akan kecil.

</details>

## Mengapa Model Perlu Disimpan?

- Kita sudah bersusah payah sampai tahap ini, jadi **progresnya perlu diamankan**.
- Model yang tersimpan bisa **dibagikan** kepada orang lain.
- Model bisa dibawa **keluar dari notebook Colab**, misalnya untuk dipakai di **aplikasi web**.

```markdown
## Menyimpan dan Memuat Ulang Model yang Sudah Dilatih
```

:::tip
Panduan resmi bisa dicari dengan kata kunci **TensorFlow save and load models**.
:::

## Folder untuk Model

Buat folder **`models`** di dalam folder project **Dog Vision**:

```text
Dog Vision/
├── logs/      ← log TensorBoard
├── models/    ← model yang disimpan
├── train/
└── test/
```

## Fungsi `save_model()`

Seperti log TensorBoard, nama file model diberi **tanggal dan waktu** agar eksperimen bisa dilacak. Ditambah sebuah **suffix** (akhiran) yang memberi **keterangan tentang model**.

```python
import datetime
import os

# Fungsi untuk menyimpan model
def save_model(model, suffix=None):
    """
    Menyimpan model ke folder models dan menambahkan suffix pada namanya.
    """
    # Nama dasar file berdasarkan waktu saat ini
    modeldir = os.path.join(
        "drive/MyDrive/Dog Vision/models",
        datetime.datetime.now().strftime("%Y%m%d-%H%M%S")
    )

    # Menambahkan suffix dan ekstensi .h5
    model_path = modeldir + "-" + str(suffix) + ".h5"

    print(f"Menyimpan model ke: {model_path}...")
    model.save(model_path)

    return model_path
```

| Bagian | Fungsi |
| --- | --- |
| `suffix` | Keterangan model, misalnya jumlah data dan optimizer |
| `.h5` | Format file **HDF5** |
| `model.save()` | Method untuk menyimpan model |
| `return model_path` | Mengembalikan path agar bisa dipakai saat **memuat** model |

:::note
Ekstensi file menunjukkan **format penyimpanan**, seperti `.jpg` pada gambar. Keras mendukung beberapa format. Di materi ini kita memakai **HDF5** (`.h5`), yang masih didukung oleh `tf_keras`.
:::

## Fungsi `load_model()`

```python
# Fungsi untuk memuat model yang tersimpan
def load_model(model_path):
    """
    Memuat model yang tersimpan dari path tertentu.
    """
    print(f"Memuat model dari: {model_path}")

    model = tf_keras.models.load_model(
        model_path,
        custom_objects={"KerasLayer": hub.KerasLayer}
    )

    return model
```

### Mengapa Perlu `custom_objects`?

`load_model()` membangun kembali model beserta **bobot** dan, jika tersimpan, **status optimizer**-nya. Contoh di dokumentasi sering memakai model sederhana.

Model kita memakai layer dari TensorFlow Hub, yaitu **`hub.KerasLayer`**, yang **bukan layer bawaan Keras**. Kita perlu memberi tahu Keras cara mengenalinya lewat **`custom_objects`**.

:::caution Keamanan
Muat hanya file model yang **Anda percaya**. File model dari sumber yang tidak dikenal bisa berbahaya.
:::

:::note
Contoh kode lama sering memakai `tf.keras.models.load_model`. Karena model kita dibuat dengan **`tf_keras`**, gunakan `tf_keras` juga saat memuatnya.
:::

## Menguji Kedua Fungsi

### Menyimpan Model 1.000 Gambar

```python
model_path = save_model(model, suffix="1000-images-mobilenetv2-Adam")
```

Contoh output:

```text
Menyimpan model ke: drive/MyDrive/Dog Vision/models/<tanggal-waktu>-1000-images-mobilenetv2-Adam.h5...
```

Suffix bebas diisi. Yang penting **informatif**, sehingga saat membuka folder `models`, Anda atau rekan Anda tidak hanya melihat deretan waktu dan bisa tahu **model yang mana**.

Jika muncul error **`Unable to create file`**, periksa kemungkinan **salah ketik pada path**. Setelah path benar, file `.h5` muncul di folder `models`.

:::tip
**Salah ketik** dan masalah **bentuk data** (*shape*) adalah dua hal yang akan sering ditemui dalam Machine Learning. Baca pesan errornya dengan teliti.
:::

### Memuat Kembali

```python
loaded_1000_image_model = load_model(model_path)
```

## Tentang Peringatan Saat Memuat

Saat memuat model, bisa muncul **peringatan** yang cukup panjang, antara lain terkait model **Sequential** tanpa `input_shape` pada layer pertama, sehingga **status optimizer** tidak dapat dimuat ulang. Menurut dokumentasi, peringatan terkait penyimpanan status optimizer bisa diabaikan.

:::caution Baca sesuai kebutuhan
Untuk **evaluasi dan prediksi**, status optimizer tidak diperlukan. Namun, jika model akan **dilanjutkan training-nya**, hilangnya status optimizer **berpengaruh**: optimizer mulai lagi dari awal. Baca isi peringatannya sebelum mengabaikannya.
:::

## Membuktikan Model Sama

Bandingkan performa model **sebelum disimpan** dan **setelah dimuat** dengan `evaluate()`:

```python
# Model asli
model.evaluate(val_data)
```

Contoh output (angka ilustrasi):

```text
7/7 [==============================] - 1s 190ms/step - loss: 1.2607 - accuracy: 0.6300
[1.2607, 0.63]
```

```python
# Model yang dimuat
loaded_1000_image_model.evaluate(val_data)
```

Contoh output (angka ilustrasi):

```text
7/7 [==============================] - 1s 190ms/step - loss: 1.2607 - accuracy: 0.6300
[1.2607, 0.63]
```

`evaluate()` menghitung **loss** dan **metrik** model pada dataset yang diberikan.

| Bagian | Arti |
| --- | --- |
| `7/7` | 7 batch data validasi selesai dinilai (200 gambar ÷ 32 gambar per batch, dibulatkan ke atas) |
| `loss: 1.2607` | Rata-rata kesalahan. Semakin kecil semakin baik |
| `accuracy: 0.6300` | 63% gambar ditebak dengan benar |
| `[1.2607, 0.63]` | Nilai yang **dikembalikan**: `[loss, accuracy]` |

Angka **32** adalah **batch size** (`BATCH_SIZE = 32`), yaitu jumlah gambar yang diproses sekaligus. Nilai ini kita tentukan pada materi [Mengubah Data Menjadi Batch](./18-mengubah-data-menjadi-batch.md).

Pada contoh ini, keduanya menghasilkan **loss 1,2607** dengan **akurasi yang sama persis**. Artinya, model berhasil disimpan dan dimuat kembali. ✅

:::note
Angka Anda **bisa berbeda** dari contoh ini, tetapi hasil model asli dan model yang dimuat seharusnya **sama** atau hanya berbeda sangat kecil.
:::

## Langkah Selanjutnya

Alur dari data sampai penyimpanan model sudah berjalan. Sekarang saatnya **melatih model dengan seluruh data**, yaitu lebih dari **10.000 gambar**.

## Checklist

- [ ] Folder `models` sudah dibuat.
- [ ] Fungsi `save_model()` dan `load_model()` sudah dibuat.
- [ ] Model 1.000 gambar sudah disimpan dan dimuat kembali.
- [ ] Hasil `evaluate()` kedua model sudah dibandingkan.

## Ringkasan

- Menyimpan model **mengamankan progres** dan memudahkan **berbagi**.
- Nama file memuat **waktu** dan **suffix** yang informatif.
- `custom_objects` diperlukan agar Keras mengenali **`hub.KerasLayer`**.
- Gunakan `evaluate()` untuk **memastikan** model yang dimuat sama.

## Referensi

- [TensorFlow: Save and load models](https://www.tensorflow.org/tutorials/keras/save_and_load)
- [Dokumentasi Scikit-Learn: confusion_matrix](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html)
