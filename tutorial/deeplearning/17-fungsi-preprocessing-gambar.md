---
sidebar_position: 18
title: "Membuat Fungsi Preprocessing Gambar"
---

Kita sudah melihat bentuk gambar sebagai **tensor**. Sekarang kita buat **fungsi** untuk menjalankan seluruh langkah preprocessing.

## Rencana Fungsi

Langkah normalisasi kita tambahkan ke rencana sebelumnya:

1. Menerima **path gambar** sebagai input.
2. **Membaca** file dengan TensorFlow, lalu menyimpannya ke variabel `image`.
3. **Decode** gambar JPEG menjadi tensor.
4. **Normalisasi** nilai warna dari rentang 0–255 menjadi 0–1.
5. **Mengubah ukuran** gambar menjadi `(224, 224)`.
6. **Mengembalikan** gambar yang sudah diproses.

## Menentukan Ukuran Gambar

```python
# Ukuran gambar
IMG_SIZE = 224
```

### Dari Mana Angka 224?

Angka ini disesuaikan dengan **model yang akan digunakan**, yang akan kita pilih pada materi selanjutnya. Model tersebut dilatih dengan gambar berukuran **224 x 224**.

:::info Prinsip penting
Banyak pekerjaan dalam Machine Learning adalah **mencocokkan bentuk input dengan model**. Saat membuat prediksi, data harus diberikan dengan **format dan bentuk** yang sesuai dengan data saat model dilatih.
:::

Jika nanti memakai model lain, **periksa ukuran input** yang dibutuhkannya.

## Memahami Setiap Langkah

:::tip
Jika menemui fungsi yang belum dipahami, **jalankan baris demi baris** dan amati hasilnya. Biasakan juga membaca **docstring** dan dokumentasinya.
:::

### Langkah 1: Membaca File

`tf.io.read_file()` membaca **seluruh isi file**. Modul `io` merupakan singkatan dari *input/output*.

```python
tensor = tf.io.read_file(filenames[26])
tensor
```

Contoh output:

```text
<tf.Tensor: shape=(), dtype=string, numpy=b'\xff\xd8\xff\xe0\x00\x10JFIF...'>
```

Hasilnya adalah tensor bertipe **`string`** dengan `shape=()`. Isinya deretan karakter yang sulit dibaca, yaitu **byte mentah** file JPEG. Pada tahap ini, isinya **belum** berupa nilai piksel.

### Langkah 2: Decode JPEG

```python
tensor = tf.image.decode_jpeg(tensor, channels=3)
tensor
```

Contoh output:

```text
<tf.Tensor: shape=(tinggi, lebar, 3), dtype=uint8, numpy=
array([[[204, 153, 102],
        ...]], dtype=uint8)>
```

Cara membaca tampilan sebuah tensor:

| Bagian | Arti |
| --- | --- |
| `tf.Tensor` | Objeknya adalah tensor TensorFlow |
| `shape` | **Ukuran** tiap dimensi. `tinggi` dan `lebar` akan tampil sebagai angka, berbeda untuk tiap gambar |
| `dtype=uint8` | **Tipe data**: bilangan bulat 0 sampai 255 |
| `numpy=array(...)` | **Isi** tensor |
| `[204, 153, 102]` | Satu **piksel**: merah 204, hijau 153, biru 102 (angka ilustrasi) |

| Argumen | Arti |
| --- | --- |
| `tensor` | Byte file gambar yang sudah dibaca |
| `channels=3` | Menghasilkan **3 channel warna**: merah, hijau, dan biru |

Sekarang hasilnya adalah tensor angka dengan shape **(tinggi, lebar, 3)**, bernilai **0 sampai 255**.

TensorFlow juga menyediakan decoder untuk format lain, misalnya `tf.image.decode_png()`. Kita memakai `decode_jpeg` karena gambar kita berformat **JPEG**. Tiga channel **RGB** adalah format input yang umum untuk model gambar.

### Langkah 3: Normalisasi

```python
tensor = tf.image.convert_image_dtype(tensor, tf.float32)
tensor
```

Contoh output:

```text
<tf.Tensor: shape=(tinggi, lebar, 3), dtype=float32, numpy=
array([[[0.8, 0.6, 0.4],
        ...]], dtype=float32)>
```

Piksel ilustrasi tadi, `[204, 153, 102]`, berubah menjadi `[0.8, 0.6, 0.4]` karena setiap nilai dibagi 255.

Fungsi ini mengubah tipe data menjadi `float32` sekaligus **menskalakan nilai** dari **0–255** menjadi **0–1**. **Shape** gambarnya tetap sama.

| | Sebelum | Sesudah |
| --- | --- | --- |
| **Tipe data** | `uint8` | `float32` |
| **Rentang nilai** | 0 sampai 255 | 0 sampai 1 |
| **Contoh** | 0, 51, 255 | 0.0, 0.2, 1.0 |

Proses menskalakan nilai seperti ini disebut **normalisasi**. Nilai yang berada dalam rentang kecil dan seragam membantu proses pelatihan neural network, dan harus sesuai dengan **rentang input yang diharapkan model**.

:::caution
Penskalaan otomatis terjadi karena input aslinya bertipe **integer** (`uint8`). Jika input **sudah bertipe float**, fungsi ini **tidak** membagi nilainya dengan 255.
:::

### Langkah 4: Mengubah Ukuran

```python
tensor = tf.image.resize(tensor, size=[IMG_SIZE, IMG_SIZE])
tensor.shape  # TensorShape([224, 224, 3])
```

Argumen `size` memiliki urutan **[tinggi, lebar]**. Karena keduanya 224, hasilnya berbentuk **persegi**.

:::note
`tf.image.resize()` secara bawaan **tidak mempertahankan rasio aspek**. Gambar yang aslinya persegi panjang bisa terlihat sedikit melebar atau memanjang.
:::

## Fungsi Lengkap

Setelah memahami langkahnya, gabungkan semuanya:

```python
# Ukuran gambar
IMG_SIZE = 224

# Fungsi preprocessing gambar
def process_image(image_path, img_size=IMG_SIZE):
    """
    Menerima path file gambar, lalu mengubah gambar tersebut menjadi tensor.
    """
    # Membaca file gambar
    image = tf.io.read_file(image_path)

    # Mengubah JPEG menjadi tensor angka dengan 3 channel (RGB)
    image = tf.image.decode_jpeg(image, channels=3)

    # Normalisasi: mengubah nilai 0-255 menjadi 0-1
    image = tf.image.convert_image_dtype(image, tf.float32)

    # Mengubah ukuran gambar
    image = tf.image.resize(image, size=[img_size, img_size])

    return image
```

| Parameter | Arti |
| --- | --- |
| `image_path` | Path file gambar |
| `img_size` | Ukuran sisi gambar hasil, dengan nilai bawaan `IMG_SIZE` |

Ukuran dijadikan **parameter** agar fungsi lebih fleksibel: bisa diganti saat dipanggil tanpa mengubah isi fungsi.

## Mencoba Fungsi

```python
hasil = process_image(filenames[42])

print("Shape    :", hasil.shape)
print("Tipe data:", hasil.dtype)
print("Minimum  :", tf.reduce_min(hasil).numpy())
print("Maksimum :", tf.reduce_max(hasil).numpy())
```

Contoh output:

```text
Shape    : (224, 224, 3)
Tipe data: <dtype: 'float32'>
Minimum  : 0.0
Maksimum : 1.0
```

Hasil yang diharapkan: shape `(224, 224, 3)`, tipe `float32`, dan seluruh nilainya berada di antara **0 dan 1**.

### Menampilkan Hasilnya

```python
import matplotlib.pyplot as plt

plt.imshow(hasil)
plt.axis("off");
```

## Mengapa Dijadikan Fungsi?

Tanpa fungsi, baris-baris tadi harus dijalankan ulang untuk **setiap gambar**. Dengan fungsi, cukup **satu panggilan**:

```python
process_image(filenames[0])
```

Cell percobaan baris demi baris tadi boleh **dihapus** setelah dipahami.

:::info
Fungsi pertama yang Anda tulis belum tentu bagus, dan itu **wajar**. Seiring Anda memahami alur kerja sendiri, kemampuan menulis fungsi akan meningkat.
:::

## Langkah Selanjutnya

Fungsi preprocessing sudah siap. Namun, panduan TensorFlow tentang pemuatan data juga membahas pengelompokan data dalam bentuk **batch**. Kita akan mempelajarinya pada materi berikutnya.

```mermaid
flowchart LR
    A[Path gambar] --> B[process_image ✅]
    B --> C[Tensor 224 x 224 x 3]
    C --> D[Batch]
```

## Checklist

- [ ] `IMG_SIZE` sudah dibuat.
- [ ] Setiap langkah sudah dicoba satu per satu.
- [ ] Fungsi `process_image()` sudah dibuat.
- [ ] Hasilnya memiliki shape `(224, 224, 3)` dengan nilai antara 0 dan 1.

## Ringkasan

- `tf.io.read_file()` membaca **byte** file.
- `tf.image.decode_jpeg()` mengubahnya menjadi **tensor piksel**.
- `tf.image.convert_image_dtype()` melakukan **normalisasi** ke rentang 0–1.
- `tf.image.resize()` menyamakan **ukuran gambar**.
- Semua langkah digabungkan dalam fungsi **`process_image()`**.

## Referensi

- [TensorFlow: Load and preprocess images](https://www.tensorflow.org/tutorials/load_data/images)
- [Dokumentasi TensorFlow: tf.io.read_file](https://www.tensorflow.org/api_docs/python/tf/io/read_file)
- [Dokumentasi TensorFlow: tf.image](https://www.tensorflow.org/api_docs/python/tf/image)
