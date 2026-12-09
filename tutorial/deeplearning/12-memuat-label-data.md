---
sidebar_position: 13
title: "Memuat Label Data"
---

Workspace sudah siap. Sekarang kita masuk ke **langkah 1** dari workflow TensorFlow: **menyiapkan data**, yaitu mengubahnya menjadi **tensor**. Kita mulai dengan memuat dan mengenali **label** data.

## Jika Runtime Terputus

Jika notebook ditinggalkan cukup lama, misalnya saat beristirahat, runtime bisa terputus. Anda mungkin juga melihat pesan **Google Drive timeout**.

| Pesan | Yang Perlu Dilakukan |
| --- | --- |
| **Runtime disconnected** | Klik **Reconnect**, lalu jalankan ulang cell yang diperlukan |
| **A Google Drive timeout has occurred** | Biasanya pulih sendiri. Jika tidak, mount ulang Google Drive |

Setelah terhubung kembali:

1. Pastikan folder **Dog Vision** bisa diakses.
2. Jalankan ulang cell **import TensorFlow** dan **TensorFlow Hub**.
3. Jalankan ulang cell **pemeriksaan GPU**.

Pengaturan **Hardware accelerator** tersimpan bersama notebook, sehingga biasanya tidak perlu dipilih ulang. Namun, **cell tetap harus dijalankan kembali**, dan ketersediaan GPU tetap perlu diperiksa.

:::tip
Tetaplah beristirahat secara berkala. Jangan duduk terlalu lama, sesekali berjalan-jalanlah.
:::

## Mengubah Data Menjadi Tensor

Tambahkan heading di notebook:

```markdown
## Menyiapkan Data (Mengubahnya Menjadi Tensor)

Seperti pada semua model Machine Learning, data harus berbentuk angka.
Jadi, langkah pertama adalah mengubah gambar menjadi tensor
(representasi numerik).
```

**Tensor** adalah **array multidimensi** berisi angka. Bentuknya mirip array **NumPy**, tetapi tensor dapat diproses di **GPU**.

| Dimensi | Sebutan | Contoh |
| --- | --- | --- |
| 0 | Skalar | satu angka |
| 1 | Vektor | daftar angka |
| 2 | Matriks | tabel angka |
| 3 atau lebih | Tensor berdimensi tinggi | gambar berwarna (tinggi × lebar × channel warna) |

![Skalar, vektor, matriks, dan tensor tiga dimensi](/img/deeplearning/dimensi-tensor.svg)

Nama **TensorFlow** menggambarkan gagasan ini: data diubah menjadi tensor, lalu **mengalir** (*flow*) melalui rangkaian proses.

### Shortcut Colab yang Berguna

Beberapa shortcut Colab berbeda dari Jupyter Notebook:

| Fungsi | Windows/Linux | macOS |
| --- | --- | --- |
| Mengubah cell menjadi **text (Markdown)** | `Ctrl + M`, lalu `M` | `Cmd + M`, lalu `M` |
| Menampilkan **daftar shortcut** | `Ctrl + M`, lalu `H` | `Cmd + M`, lalu `H` |
| **Menjalankan** cell | `Shift + Enter` | `Shift + Enter` |

## Memuat `labels.csv`

Data kita mulai dari **label**. Karena berbentuk CSV, cara paling mudah untuk membacanya adalah dengan **pandas**:

```python
# Memeriksa label data
import pandas as pd

labels_csv = pd.read_csv("drive/MyDrive/Dog Vision/labels.csv")

print(labels_csv.describe())
print(labels_csv.head())
```

Contoh output:

```text
                 id               breed
count         10222               10222
unique        10222                 120
top             ...                 ...
freq              1                 ...
                 id               breed
0               ...         boston_bull
1               ...                 ...
2               ...            pekinese
3               ...                 ...
4               ...                 ...
```

Output tersebut berisi dua tabel. Tabel pertama berasal dari `describe()`, yaitu **ringkasan** data:

| Baris | Arti |
| --- | --- |
| `count` | Jumlah baris yang terisi |
| `unique` | Jumlah nilai yang **berbeda** |
| `top` | Nilai yang **paling sering** muncul |
| `freq` | Berapa kali nilai `top` muncul |

Tabel kedua berasal dari `head()`, yaitu **5 baris pertama** data. Angka `0` sampai `4` di sisi kiri adalah **index** (nomor baris), bukan bagian dari data.

:::note
Anda bisa mengetik path secara manual untuk berlatih, atau memakai **Copy path** dari panel **Files**. Sesuaikan `MyDrive` dengan nama folder di Drive Anda.
:::

### Hasil `describe()`

| | id | breed |
| --- | --- | --- |
| **count** | 10222 | 10222 |
| **unique** | 10222 | 120 |

Artinya:

- Ada **10.222** baris data.
- Setiap **id** berbeda (unik).
- Ada **120 ras** anjing.

`describe()` juga menampilkan baris `top` (nilai yang paling sering muncul) dan `freq` (jumlah kemunculannya).

### Hasil `head()`

Untuk tampilan tabel yang lebih rapi, jalankan di cell tersendiri:

```python
labels_csv.head()
```

| Kolom | Arti |
| --- | --- |
| `id` | Nama file gambar di folder `train`, tanpa ekstensi `.jpg` |
| `breed` | Ras anjing pada gambar tersebut |

Bandingkan hasilnya dengan halaman [Data di Kaggle](https://www.kaggle.com/c/dog-breed-identification/data) untuk memastikan datanya sesuai.

:::info
Folder Google Drive yang berisi **banyak file** bisa memerlukan waktu lama untuk ditampilkan di panel **Files**. Untuk sekadar melihat struktur datanya, halaman Kaggle bisa dijadikan acuan.
:::

## Berapa Gambar untuk Setiap Ras?

Hitung jumlah gambar per ras dengan `value_counts()`:

```python
labels_csv["breed"].value_counts()
```

Contoh output:

```text
breed
scottish_deerhound    ...
...
eskimo_dog            ...
Name: count, Length: 120, dtype: int64
```

### Memvisualisasikan Distribusi

```python
labels_csv["breed"].value_counts().plot.bar(figsize=(20, 10));
```

Di Colab, grafik ini bisa langsung tampil **tanpa meng-import Matplotlib secara eksplisit**, karena pandas memakai Matplotlib di balik layar.

Grafiknya menampilkan **120 batang**, satu untuk setiap ras, diurutkan dari jumlah gambar terbanyak. Contoh ras yang terlihat pada grafik adalah **Scottish Deerhound** dan **Eskimo Dog**.

![Grafik batang jumlah gambar untuk 120 ras anjing, dari sekitar 126 gambar hingga sekitar 66 gambar](/img/deeplearning/jumlah-gambar-per-ras.png)

### Rata-rata dan Median

```python
jumlah_per_ras = labels_csv["breed"].value_counts()

print("Median   :", jumlah_per_ras.median())
print("Rata-rata:", round(jumlah_per_ras.mean(), 1))
print("Minimum  :", jumlah_per_ras.min())
print("Maksimum :", jumlah_per_ras.max())
```

Contoh output:

```text
Median   : 82.0
Rata-rata: 85.2
Minimum  : ...
Maksimum : ...
```

| Ukuran | Nilai |
| --- | --- |
| **Median** | sekitar 82 gambar per ras |
| **Rata-rata** | sekitar 85 gambar per ras (10.222 ÷ 120) |

**Median** adalah nilai tengah. Median lebih tahan terhadap nilai yang terlalu besar atau terlalu kecil (*outlier*) dibandingkan rata-rata.

:::note
`value_counts()` dilakukan **terlebih dahulu**. Kolom `breed` berisi teks, sehingga kita perlu menghitung jumlahnya sebelum mencari median atau rata-rata.
:::

## Mengapa Jumlah Gambar per Kelas Penting?

Bayangkan data yang sangat **tidak seimbang**:

| Ras | Jumlah Gambar (ilustrasi) |
| --- | --- |
| Scottish Deerhound | 500 |
| Eskimo Dog | 3 |

Model kemungkinan akan jauh lebih baik mengenali **Scottish Deerhound** karena memiliki banyak contoh. Untuk **Eskimo Dog**, tiga gambar terlalu sedikit untuk mempelajari ciri-cirinya.

### Berapa Gambar yang Dibutuhkan?

Sebagai acuan, panduan **Google AutoML** tentang persiapan data training gambar pernah menyebut angka berikut:

| Jumlah Gambar per Kelas | Keterangan |
| --- | --- |
| **Sekitar 10** | Batas minimum untuk mulai |
| **Sekitar 100** | Jumlah yang disarankan |

:::info
Angka ini hanyalah **titik awal**, bukan aturan pasti. Kebutuhan data tergantung pada tingkat kesulitan masalah, variasi gambar, kualitas label, dan metode yang digunakan. Panduan Google juga dapat berubah. Dengan **Transfer Learning**, kebutuhan datanya biasanya lebih sedikit daripada melatih model dari nol.
:::

Dataset kita memiliki sekitar **80-an gambar per ras**. Ini merupakan **awal yang baik**.

## Langkah Selanjutnya

Label dalam bentuk CSV sudah mudah diolah. Namun, **gambar-gambarnya** masih berupa file di folder `train`. Pada materi berikutnya, kita akan membuat daftar **path gambar** agar bisa digunakan di notebook.

```mermaid
flowchart LR
    A[labels.csv ✅] --> B[Path gambar]
    B --> C[Tensor]
```

## Checklist

- [ ] `labels.csv` berhasil dimuat.
- [ ] Jumlah data **10.222** dengan **120** ras.
- [ ] Grafik distribusi ras sudah ditampilkan.
- [ ] Median jumlah gambar per ras sudah dihitung.

## Ringkasan

- Data harus diubah menjadi **tensor** sebelum diproses model.
- `labels.csv` menghubungkan **id gambar** dengan **ras anjing**.
- `value_counts()` digunakan untuk menghitung **jumlah gambar per ras**.
- Distribusi data antarkelas perlu diperiksa karena bisa **memengaruhi performa model**.
- Median dataset ini sekitar **82 gambar per ras**.

## Referensi

- [Dokumentasi pandas: value_counts](https://pandas.pydata.org/docs/reference/api/pandas.Series.value_counts.html)
- [TensorFlow: Pengenalan Tensor](https://www.tensorflow.org/guide/tensor)
- [Kaggle: Data Dog Breed Identification](https://www.kaggle.com/c/dog-breed-identification/data)
