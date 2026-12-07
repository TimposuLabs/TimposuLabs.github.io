---
sidebar_position: 16
title: "Membuat Validation Set"
---

Data kita sekarang sudah lebih mudah diakses:

| Variabel | Isi |
| --- | --- |
| `filenames` | **Path** gambar training |
| `boolean_labels` | **Label** dalam bentuk boolean, yang mudah diubah menjadi 0 dan 1 |

```python
boolean_labels[:2]
```

Contoh output:

```text
[array([False False False ... False False False]),
 array([False False False ... False False False])]
```

Namun, data dari Kaggle hanya terdiri atas **training** dan **test**. Kita belum punya **validation set**, jadi kita akan membuatnya sendiri.

```markdown
## Membuat Validation Set

Dataset dari Kaggle tidak menyediakan validation set, jadi kita membuatnya sendiri.
```

## Mengingat Kembali Tiga Set Data

Salah satu konsep **terpenting** dalam Machine Learning adalah tiga set data:

| Set Data | Fungsi | Analogi |
| --- | --- | --- |
| **Training set** | Melatih model | Materi pelajaran |
| **Validation set** | Mengevaluasi eksperimen selama pengembangan | Latihan ujian |
| **Test set** | Pengujian akhir | Ujian akhir |

```mermaid
flowchart LR
    A[Training set<br/>latih model] --> B[Validation set<br/>evaluasi eksperimen]
    B -->|perbaiki eksperimen| A
    B --> C[Test set<br/>ujian akhir]
```

:::note
Gambar di folder `test` dari Kaggle **tidak memiliki label**. Karena itu, kita tidak bisa menghitung sendiri akurasinya. Prediksi untuk gambar tersebut bisa dikirim ke Kaggle sebagai *submission*.
:::

## Membuat Variabel `X` dan `y`

Agar lebih ringkas, kita gunakan nama variabel yang umum dalam Machine Learning:

- **`X`** untuk **data**,
- **`y`** untuk **label**.

```python
X = filenames
y = boolean_labels
```

## Mulai dengan Sebagian Data

Kita memiliki **10.222** gambar. Dalam eksperimen, salah satu tujuan penting adalah **memperpendek waktu antar-eksperimen**, agar kita cepat mengetahui apa yang berhasil dan apa yang tidak.

Melatih model deep learning dengan lebih dari 10.000 gambar di setiap percobaan akan memakan **waktu lama**. Jadi, kita mulai dengan **1.000 gambar**, lalu menambahnya sesuai kebutuhan.

:::tip
Prinsip ini berlaku untuk **semua project Machine Learning**. Misalnya, jika Anda punya 100.000 email untuk klasifikasi spam, Anda bisa mulai dengan 5.000 email, lalu menambahnya secara bertahap. Yang penting, pastikan seluruh alur kerjanya **berjalan dengan benar** terlebih dahulu.
:::

```markdown
Kita mulai bereksperimen dengan 1.000 gambar, lalu menambahnya sesuai kebutuhan.
```

## Membuat Parameter dengan Slider di Colab

Pengaturan yang kita tentukan sendiri sering ditulis dengan **HURUF KAPITAL**, misalnya `NUM_IMAGES`.

Google Colab memiliki fitur **Forms** untuk mengubah nilai variabel menjadi kontrol interaktif, seperti **slider**:

```python
# Jumlah gambar untuk eksperimen
NUM_IMAGES = 1000  #@param {type:"slider", min:1000, max:10000, step:1000}
```

| Pengaturan | Arti |
| --- | --- |
| `#@param` | Menjadikan variabel sebagai parameter form |
| `type:"slider"` | Menampilkan slider |
| `min:1000` | Nilai paling kecil |
| `max:10000` | Nilai paling besar |
| `step:1000` | Besar perubahan setiap geseran |

Menggeser slider akan mengubah angka di dalam kode.

:::caution
Setelah menggeser slider, **jalankan ulang cell** tersebut agar nilai variabelnya diperbarui. Jalankan juga ulang cell lain yang menggunakannya.
:::

:::note
`#@param` adalah fitur **khusus Colab**. Di Jupyter biasa, baris tersebut dianggap sebagai komentar, sehingga kodenya tetap berjalan tanpa menampilkan slider.
:::

## Membagi Data dengan `train_test_split`

Coba ingat kembali: saat belajar **Scikit-Learn**, fungsi apa yang digunakan untuk membagi data?

Jawabannya adalah **`train_test_split`**.

Walaupun namanya mengandung kata *test*, fungsi ini pada dasarnya **membagi data menjadi dua bagian** dengan ukuran yang bisa ditentukan. Karena itu, fungsi ini bisa dipakai untuk membuat **training set** dan **validation set**. Pembagian juga bisa dilakukan manual dengan indexing, tetapi fungsi ini lebih praktis.

```python
from sklearn.model_selection import train_test_split

# Membagi data menjadi training dan validation
X_train, X_val, y_train, y_val = train_test_split(
    X[:NUM_IMAGES],
    y[:NUM_IMAGES],
    test_size=0.2,
    random_state=42,
)

len(X_train), len(y_train), len(X_val), len(y_val)
```

Output:

```text
(800, 800, 200, 200)
```

| Argumen | Arti |
| --- | --- |
| `X[:NUM_IMAGES]` | Mengambil sejumlah `NUM_IMAGES` **path** pertama |
| `y[:NUM_IMAGES]` | Mengambil **label** yang sesuai |
| `test_size=0.2` | **20%** data menjadi bagian kedua, di sini sebagai validation set |
| `random_state=42` | Membuat hasil pembagian bisa **diulang** |

Dengan `NUM_IMAGES = 1000`, hasilnya:

| Variabel | Jumlah |
| --- | --- |
| `X_train` dan `y_train` | **800** |
| `X_val` dan `y_val` | **200** |

![Dari 10.222 gambar diambil 1.000, lalu dibagi menjadi 800 data training dan 200 data validasi](/img/deeplearning/pembagian-data.svg)

:::info
Kita bekerja dengan **path file**, bukan gambarnya, karena jauh lebih **ringan dan cepat**. Gambar baru akan dimuat pada tahap berikutnya.
:::

### Mengenal `random_state`

Fungsi ini **mengacak** data sebelum membaginya. Dengan menetapkan `random_state=42`, pembagiannya **sama** setiap kali dijalankan dengan data dan versi library yang sama. Dengan begitu, hasil eksperimen lebih adil untuk dibandingkan.

Penggunaannya mirip dengan *random seed*. Bedanya, `random_state` hanya berlaku untuk **pemanggilan fungsi tersebut**, sedangkan `np.random.seed(42)` mengatur generator acak global milik NumPy. Angka `42` bisa diganti dengan angka lain.

:::note
Hanya `NUM_IMAGES` data **pertama** yang diambil, lalu bagian tersebut diacak. Subset kecil ini belum tentu memuat **semua 120 ras** dengan proporsi seimbang, termasuk di training maupun validation set.
:::

## Selalu Periksa Bentuk Data

Memeriksa ukuran dan isi data adalah kebiasaan penting. Data dengan **bentuk yang salah** sering menjadi sumber error yang memakan waktu lama untuk dilacak.

Lihat sedikit contohnya saja, karena setiap label berisi 120 nilai:

```python
X_train[:5], y_train[:2]
```

Contoh output:

```text
(['drive/MyDrive/Dog Vision/train/<id>.jpg',
  ...],
 [array([False False False ... False False False]),
  array([False False False ... False False False])])
```

Pastikan:

- `X_train` berisi **path file**,
- `y_train` berisi **array boolean**.

Anda juga bisa memeriksa berapa ras yang masuk ke subset:

```python
import numpy as np

print("Ras di training  :", np.array(y_train).any(axis=0).sum())
print("Ras di validation:", np.array(y_val).any(axis=0).sum())
```

Contoh output:

```text
Ras di training  : ...
Ras di validation: ...
```

## Langkah Selanjutnya

Data sudah terbagi menjadi **training set** dan **validation set** dalam ukuran kecil, agar eksperimen berjalan cepat. Selanjutnya, kita akan membuat fungsi untuk **mengubah gambar dan label menjadi tensor**.

## Checklist

- [ ] `X` dan `y` sudah dibuat.
- [ ] `NUM_IMAGES` diatur ke **1000**.
- [ ] Data sudah dibagi menjadi **800** training dan **200** validation.
- [ ] Isi `X_train` dan `y_train` sudah diperiksa.

## Ringkasan

- **Training set** untuk melatih, **validation set** untuk mengevaluasi eksperimen, dan **test set** untuk ujian akhir.
- Mulai dengan **sebagian data** agar eksperimen lebih cepat.
- `#@param` membuat **slider** di Google Colab.
- `train_test_split` digunakan untuk membagi data menjadi **80% training** dan **20% validation**.
- `random_state` membuat pembagian data **bisa diulang**.

## Referensi

- [Dokumentasi Scikit-Learn: train_test_split](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html)
- [Colab: Forms](https://colab.research.google.com/notebooks/forms.ipynb)
