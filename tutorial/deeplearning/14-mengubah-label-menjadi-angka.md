---
sidebar_position: 15
title: "Mengubah Label Menjadi Angka"
---

Pada materi sebelumnya, kita membuat `filenames`, yaitu daftar **path** gambar training. Perlu diingat, isinya masih berupa **string**, **bukan gambarnya**. Gambar akan diubah menjadi tensor nanti.

Sekarang kita menyiapkan **label**. Prinsip Machine Learning adalah mengubah data menjadi **angka**. Di TensorFlow, data tersebut disimpan sebagai **tensor**.

Tambahkan penjelasan di notebook:

```markdown
## Menyiapkan Label

Path gambar training sudah tersimpan dalam list.
Sekarang kita siapkan labelnya.
```

## Mengambil Label sebagai Array NumPy

Label ada di kolom `breed`. Awalnya berbentuk **Series** pandas dengan tipe data `object`:

```python
labels = labels_csv["breed"]
labels
```

Contoh output:

```text
0        boston_bull
1                ...
2           pekinese
            ...
Name: breed, Length: 10222, dtype: object
```

Ubah menjadi **array NumPy**:

```python
import numpy as np

labels = labels_csv["breed"].to_numpy()

print(labels)
print(len(labels))  # 10222
```

Contoh output:

```text
['boston_bull' ... 'pekinese' ...]
10222
```

Ada beberapa cara lain, misalnya dengan `np.array()`:

```python
labels = np.array(labels_csv["breed"])  # hasilnya sama
```

:::tip
Di Colab, gunakan `Ctrl + /` (Windows/Linux) atau `Cmd + /` (macOS) untuk menjadikan baris sebagai **komentar**.
:::

## Mencocokkan Jumlah Label dan Path

Setiap gambar harus punya **satu label**. Pada data terstruktur, data yang hilang bisa terlihat sebagai sel kosong di DataFrame. Pada data gambar, hal itu lebih sulit dilihat. Salah satu pemeriksaan awal adalah **membandingkan jumlah label dengan jumlah path**:

```python
if len(labels) == len(filenames):
    print("Jumlah label sesuai dengan jumlah path.")
else:
    print("Jumlah label tidak sesuai dengan jumlah path. Periksa folder data.")
```

Output:

```text
Jumlah label sesuai dengan jumlah path.
```

:::note
Pemeriksaan ini hanya membandingkan **jumlah**. Kecocokan dengan file di folder sudah diperiksa pada materi sebelumnya.
:::

Urutan juga penting. Elemen pada indeks yang sama adalah **pasangan**:

```text
filenames[i]  ↔  labels[i]
```

Contohnya, gambar `filenames[9000]` memiliki label `labels[9000]`.

## Mencari Label Unik

Model tidak bisa menggunakan **string** sebagai target secara langsung, jadi label perlu diubah menjadi angka. Langkah pertamanya adalah mencari daftar **semua ras yang unik**.

:::info Coba pikirkan dulu
Jika Anda memiliki array NumPy, bagaimana cara mencari nilai uniknya?
:::

Jawabannya adalah `np.unique()`:

```python
unique_breeds = np.unique(labels)

print(len(unique_breeds))  # 120
unique_breeds[:10]
```

Output:

```text
120
array(['affenpinscher', 'afghan_hound', 'african_hunting_dog', 'airedale',
       'american_staffordshire_terrier', 'appenzeller',
       'australian_terrier', 'basenji', 'basset', 'beagle'], dtype=object)
```

Hasilnya berisi **120 ras**, sesuai dengan jumlah kelas pada project ini.

:::note
`np.unique()` mengembalikan nilai unik yang **sudah terurut**. Posisi setiap ras di `unique_breeds` akan menjadi **nomor kelasnya**, sehingga urutan ini harus dipakai secara konsisten.
:::

## Satu Label Menjadi Array Boolean

Bandingkan **satu label** dengan **seluruh** `unique_breeds`:

```python
print(labels[0])

labels[0] == unique_breeds
```

Contoh output:

```text
boston_bull
array([False False False ... False False False])
```

NumPy membandingkan label tersebut dengan setiap elemen satu per satu. Hasilnya adalah array berisi **120 nilai boolean**:

- `False` di posisi yang **tidak cocok**,
- `True` di **satu-satunya** posisi yang cocok.

Pada contoh ini, `labels[0]` adalah **Boston Bull**, dan nilai `True` berada di **indeks 19**.

## Menerapkan ke Semua Label

Gunakan **list comprehension** untuk melakukan hal yang sama pada setiap label:

```python
boolean_labels = [label == unique_breeds for label in labels]

print(len(boolean_labels))  # 10222
boolean_labels[:2]
```

Contoh output:

```text
10222
[array([False False False ... False False False]),
 array([False False False ... False False False])]
```

Sekarang ada **10.222 array boolean**, dan masing-masing berisi **120 nilai**.

## Boolean Menjadi Angka

Nilai boolean mudah diubah menjadi integer:

| Boolean | Integer |
| --- | --- |
| `False` | `0` |
| `True` | `1` |

Jalankan contoh berikut:

```python
# Contoh: mengubah array boolean menjadi integer
print(labels[0])                                  # label asli
print(np.where(unique_breeds == labels[0])[0][0]) # posisi di unique_breeds
print(boolean_labels[0].argmax())                 # posisi True di array boolean
print(boolean_labels[0].astype(int))              # array berisi 0 dan 1
```

Contoh output:

```text
boston_bull
19
19
[0 0 0 ... 0 0 0]
```

| Kode | Fungsi |
| --- | --- |
| `np.where(...)` | Mencari **indeks** yang memenuhi kondisi |
| `argmax()` | Mengembalikan indeks **nilai terbesar**. Pada array boolean, ini adalah posisi `True` pertama |
| `astype(int)` | Mengubah boolean menjadi integer |

Untuk **Boston Bull**, `np.where()` dan `argmax()` sama-sama menghasilkan **19**. Pada hasil `astype(int)`, angka **1** berada di indeks 19, sedangkan posisi lainnya **0**.

:::note
Indeks dimulai dari **0**, jadi indeks 19 adalah elemen **ke-20**.
:::

## One-Hot Encoding

Format dengan **satu angka 1** dan sisanya **0** disebut **one-hot encoding**.

Gambaran sederhana dengan 5 kelas khayalan:

| Label | Kelas 0 | Kelas 1 | Kelas 2 | Kelas 3 | Kelas 4 |
| --- | --- | --- | --- | --- | --- |
| Ras A | **1** | 0 | 0 | 0 | 0 |
| Ras C | 0 | 0 | **1** | 0 | 0 |
| Ras E | 0 | 0 | 0 | 0 | **1** |

Pada project kita, panjang setiap array adalah **120**.

:::info
Mengapa tidak cukup memberi nomor 0, 1, 2, dan seterusnya? Nomor ras tidak memiliki makna **urutan** atau **besaran**. One-hot encoding menyatakan setiap kelas secara **terpisah**. Format ini juga selaras dengan keluaran model nantinya, yaitu **satu probabilitas untuk setiap kelas**.
:::

Coba periksa contoh lain, misalnya `labels[2]`:

```python
print(labels[2])
print(boolean_labels[2].astype(int))
```

Contoh output:

```text
pekinese
[0 0 0 ... 0 0 0]
```

Pada contoh ini, label tersebut adalah **Pekinese**, dengan angka 1 berada di posisi ras tersebut.

## Posisi Kita Sekarang

| Data | Variabel | Status |
| --- | --- | --- |
| Path gambar | `filenames` | Mudah diakses, tetapi gambarnya **belum** menjadi angka |
| Label | `boolean_labels` | Sudah dalam bentuk yang bisa diperlakukan sebagai angka 0 dan 1 |

Gambar akan diubah menjadi **tensor** menggunakan TensorFlow pada tahap berikutnya.

Sebelum itu, ada satu hal penting. Data dari Kaggle hanya terbagi menjadi **`train`** dan **`test`**. Untuk eksperimen, kita memerlukan **data validasi**. Pada materi berikutnya, data training akan dibagi menjadi **training set** dan **validation set**.

```mermaid
flowchart LR
    A[Path gambar ✅] --> C[Bagi data:<br/>training dan validasi]
    B[Label menjadi angka ✅] --> C
    C --> D[Tensor]
```

## Checklist

- [ ] `labels` sudah berbentuk array NumPy berisi **10.222** label.
- [ ] Jumlah `labels` sama dengan jumlah `filenames`.
- [ ] `unique_breeds` berisi **120** ras.
- [ ] `boolean_labels` berisi **10.222** array boolean.
- [ ] Posisi nilai `True` sudah diperiksa pada beberapa contoh.

## Ringkasan

- `filenames` masih berupa **string path**, bukan gambar.
- `np.unique()` digunakan untuk mencari **kelas unik**.
- Membandingkan label dengan `unique_breeds` menghasilkan **array boolean**.
- `astype(int)` mengubahnya menjadi format **one-hot**.
- Selanjutnya, kita akan membuat **data validasi**.

## Referensi

- [Dokumentasi NumPy: unique](https://numpy.org/doc/stable/reference/generated/numpy.unique.html)
- [Dokumentasi NumPy: where](https://numpy.org/doc/stable/reference/generated/numpy.where.html)
- [Dokumentasi pandas: to_numpy](https://pandas.pydata.org/docs/reference/api/pandas.Series.to_numpy.html)
