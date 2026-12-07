---
sidebar_position: 22
title: "Menyiapkan Input dan Output Model"
---

Data kita sudah berbentuk **batch tensor**, baik gambar maupun labelnya. Sekarang kita kembali melihat **workflow TensorFlow**.

```mermaid
flowchart TD
    A[1. Siapkan data<br/>menjadi tensor ✅] --> B[2. Pilih model<br/>dari TensorFlow Hub]
    B --> C[3. Latih model<br/>dan buat prediksi]
    C --> D[4. Evaluasi]
    D --> E[5. Tingkatkan lewat<br/>eksperimen]
    E --> F[6. Simpan dan<br/>muat ulang model]
```

Langkah **1** sudah selesai. Persiapannya memang cukup panjang, dan itu wajar.

:::info Prinsip penting
Banyak waktu dalam Machine Learning digunakan untuk **menyelaraskan input dan output** agar sesuai dengan model yang dipakai.
:::

## Alur yang Kita Inginkan

```mermaid
flowchart LR
    A[Input<br/>tensor gambar anjing<br/>beserta labelnya] --> B[Model<br/>mempelajari pola]
    B --> C[Output<br/>prediksi untuk<br/>gambar]
```

Saat **training**, model menerima gambar beserta labelnya untuk mempelajari pola. Setelah itu, pola tersebut dipakai untuk **memprediksi gambar yang belum pernah dilihat**.

## Membangun Model

Buat bagian baru di notebook:

```markdown
## Membangun Model

Sebelum membangun model, ada beberapa hal yang perlu ditentukan:

* Input shape: bentuk tensor gambar yang masuk ke model.
* Output shape: bentuk label yang dihasilkan model.
* URL model yang ingin digunakan dari TensorFlow Hub.
```

| Hal yang Ditentukan | Pertanyaannya |
| --- | --- |
| **Input shape** | Seperti apa bentuk data yang **masuk**? |
| **Output shape** | Seperti apa bentuk data yang **keluar**? |
| **Model** | Model apa yang digunakan, dan dari mana? |

Menentukan **input, output, dan model** adalah praktik yang akan ditemui di hampir semua project Machine Learning. **URL model** khusus diperlukan karena kita mengambil model yang sudah ada. Jika membangun model dari nol, URL tidak diperlukan.

## Satu dari Banyak Cara

Ada **banyak cara** membangun model Deep Learning dengan TensorFlow. Cara yang kita pakai hanyalah salah satunya, yaitu **Transfer Learning**: memanfaatkan apa yang sudah dipelajari model lain untuk masalah kita.

Keuntungannya, dibandingkan membangun dan melatih model dari nol:

- **Hemat waktu** training,
- **Hemat biaya**, karena melatih model tidak gratis,
- **Cepat mulai bereksperimen**.

Hasil pertama yang diperoleh menjadi **baseline**, yaitu titik acuan. Dari sana, kita mencoba **meningkatkannya**.

## Menentukan Input Shape

:::info Coba pikirkan dulu
Di mana kita pernah melihat bentuk `(None, 224, 224, 3)`?
:::

Jawabannya ada pada `element_spec` **data batch** kita.

```python
# Input shape untuk model
INPUT_SHAPE = [None, IMG_SIZE, IMG_SIZE, 3]  # batch, tinggi, lebar, channel warna
```

| Posisi | Nilai | Arti |
| --- | --- | --- |
| 1 | `None` | Ukuran **batch**, dibiarkan fleksibel |
| 2 | `IMG_SIZE` (224) | **Tinggi** gambar |
| 3 | `IMG_SIZE` (224) | **Lebar** gambar |
| 4 | `3` | **Channel warna** (RGB) |

## Menentukan Output Shape

Berapa banyak **label berbeda** yang kita miliki? **120 ras.** Angkanya bisa ditulis langsung, tetapi lebih baik **dihitung dari data**:

```python
# Output shape untuk model
OUTPUT_SHAPE = len(unique_breeds)  # 120
```

Dengan cara ini, nilainya tetap sesuai jika daftar kelasnya berubah.

### Bentuk Output yang Diharapkan

Untuk **setiap gambar**, model diharapkan menghasilkan **array sepanjang 120**. Setiap posisi mewakili satu ras, sesuai urutan di `unique_breeds`. Harapannya, nilai pada posisi **ras yang benar** adalah yang paling menonjol.

Ilustrasi yang disederhanakan menjadi 5 ras:

| Posisi | 0 | 1 | **2** | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| **Nilai output** | 0,02 | 0,05 | **0,85** | 0,05 | 0,03 |

Pada contoh ini, prediksinya adalah ras di **posisi 2**.

:::note
Untuk **satu gambar**, panjang output-nya 120. Untuk **satu batch berisi 32 gambar**, shape-nya menjadi `(32, 120)`. Angka **32** adalah **batch size** (`BATCH_SIZE = 32`) yang kita tentukan pada materi [Mengubah Data Menjadi Batch](./18-mengubah-data-menjadi-batch.md), sedangkan **120** adalah jumlah ras.
:::

## Menentukan URL Model

Hal ketiga adalah **URL model** dari **TensorFlow Hub**. Pemilihan modelnya akan dibahas pada materi berikutnya. Sebelum itu, ada **tantangan eksplorasi**.

:::info Tantangan
Jelajahi **TensorFlow Hub** sendiri. Ingat bahwa masalah kita adalah **multiclass image classification**. Dengan bekal tersebut, informasi apa yang bisa Anda temukan?
:::

Beberapa hal yang bisa diperhatikan saat melihat sebuah model:

- Untuk **tugas** apa model tersebut? Apakah untuk **image classification**?
- Berapa **ukuran input** yang diharapkan?
- Berapa **rentang nilai piksel** yang diharapkan, misalnya 0–1?
- Apakah model dibuat untuk **TensorFlow 2**?
- Pada **data apa** model tersebut dilatih?
- Apa **lisensi** penggunaannya?

:::note
Koleksi model **TensorFlow Hub** sudah dipindahkan ke **Kaggle Models**, sehingga tautan lama `tfhub.dev` bisa mengarah ke sana. Tampilannya juga bisa berubah dari waktu ke waktu.
:::

## Kode Lengkap

```python
# Input shape untuk model
INPUT_SHAPE = [None, IMG_SIZE, IMG_SIZE, 3]  # batch, tinggi, lebar, channel warna

# Output shape untuk model
OUTPUT_SHAPE = len(unique_breeds)

print("Input shape :", INPUT_SHAPE)
print("Output shape:", OUTPUT_SHAPE)
```

Output:

```text
Input shape : [None, 224, 224, 3]
Output shape: 120
```

`MODEL_URL` akan ditambahkan setelah model dipilih.

## Checklist

- [ ] `INPUT_SHAPE` sudah dibuat dan cocok dengan `element_spec` data batch.
- [ ] `OUTPUT_SHAPE` bernilai **120**.
- [ ] Sudah menjelajahi model untuk **image classification**.
- [ ] Sudah mencatat ukuran input yang diharapkan oleh model yang menarik.

## Ringkasan

- Sebelum membangun model, tentukan **input shape**, **output shape**, dan **model** yang dipakai.
- Input shape project ini adalah `[None, 224, 224, 3]`.
- Output shape-nya adalah **120**, sesuai jumlah ras.
- Kita menggunakan **Transfer Learning** untuk mendapatkan **baseline** dengan cepat.
- Selanjutnya, kita akan **memilih model** dari TensorFlow Hub.

## Referensi

- [TensorFlow Hub](https://www.tensorflow.org/hub)
- [Kaggle Models](https://www.kaggle.com/models)
