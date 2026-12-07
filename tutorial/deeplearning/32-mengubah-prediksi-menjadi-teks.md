---
sidebar_position: 33
title: "Mengubah Prediksi Menjadi Teks"
---

Pada materi sebelumnya, kita mengubah output model, yaitu **daftar angka panjang** yang sulit dipahami, menjadi **label prediksi** berbentuk **teks**.

Namun, menuliskan banyak `print` untuk membandingkannya cukup **merepotkan**. Sekarang kita buat **fungsi** untuk melakukannya, sebagai persiapan **menampilkan gambar** beserta prediksi dan label aslinya.

## Prediction Probability dan Confidence

**Prediction probability** sering juga disebut **confidence** (tingkat keyakinan) atau *confidence level*.

```markdown
Catatan: prediction probabilities juga dikenal sebagai confidence levels.
```

:::caution Jangan tertukar dengan confidence interval
Istilah ini mirip dengan **confidence interval**. Dalam statistika, keduanya **berbeda**:

- **Confidence score** atau prediction probability: nilai keyakinan model untuk **satu prediksi**.
- **Confidence interval**: **rentang nilai** yang menggambarkan ketidakpastian suatu **estimasi**, misalnya estimasi akurasi model.
:::

### Menggunakan Ambang Keyakinan

Salah satu strategi pemakaian model adalah menetapkan **ambang batas** (*threshold*), misalnya **0,75**:

```mermaid
flowchart TD
    A[Prediksi model] --> B{Confidence<br/>di atas 0,75?}
    B -->|Ya| C[Gunakan prediksi model]
    B -->|Tidak| D[Teruskan ke manusia<br/>untuk diperiksa]
```

Contoh menghitung berapa prediksi yang melewati ambang tersebut:

```python
AMBANG = 0.75

yakin = predictions.max(axis=1) >= AMBANG

print("Ditangani model  :", yakin.sum())
print("Diperiksa manusia:", (~yakin).sum())
```

Contoh output:

```text
Ditangani model  : ...
Diperiksa manusia: ...
```

:::note
Prediksi di atas ambang **tetap bisa salah**. Sebelum memakai strategi ini, periksa dulu **seberapa akurat** prediksi yang berada di atas ambang tersebut.
:::

## Mengapa Perlu Visualisasi?

Fungsi yang mengubah angka menjadi label sudah berguna, tetapi kita ingin melakukannya **dalam skala besar**, dan akan lebih baik lagi jika bisa **melihat gambarnya**.

Bagi seorang data scientist atau machine learning engineer, **mengevaluasi** model adalah bagian yang **sangat penting**, bahkan bisa dibilang **lebih penting daripada membangunnya**.

Menunjukkan angka akurasi saja belum banyak menjelaskan. Bagi **rekan kerja atau mitra bisnis** yang tidak memahami istilah teknis, kalimat "probabilitas prediksinya 0,75" akan jauh lebih mudah dipahami jika disertai **tampilan visual**.

:::tip
Notebook juga merupakan sarana **komunikasi**, baik untuk orang lain maupun untuk diri sendiri.
:::

## Fungsi `get_pred_label()`

Fungsi ini mengubah **array probabilitas** menjadi **label**. Isinya sama dengan kode yang sudah kita pakai, tetapi bisa **dipanggil berulang kali**.

```python
# Mengubah array probabilitas menjadi label
def get_pred_label(prediction_probabilities):
    """
    Mengubah array probabilitas prediksi menjadi label.
    """
    return unique_breeds[np.argmax(prediction_probabilities)]
```

### Mencobanya

```python
# Label prediksi untuk data validasi pertama
pred_label = get_pred_label(predictions[0])
pred_label
```

Contoh output:

```text
'border_terrier'
```

Pada contoh ini, hasilnya **Border Terrier**. Coba juga indeks lain:

```python
get_pred_label(predictions[81])
```

Contoh output:

```text
'<nama_ras>'
```

## Mengapa Data Validasi Perlu Di-*unbatch*?

Untuk membandingkan prediksi, kita membutuhkan:

| Yang Dibutuhkan | Sumber |
| --- | --- |
| **Gambar** validasi | `val_data` |
| **Label asli** (*truth label*) | `val_data` |
| **Label prediksi** | `predictions` dan `get_pred_label()` |

Masalahnya, `val_data` masih berbentuk **batch dataset**. Bentuk ini efisien untuk komputasi TensorFlow, tetapi kita perlu memisahkannya menjadi **data satu per satu**.

Setiap batch berisi **32** data, sesuai **batch size** (`BATCH_SIZE = 32`) yang kita tentukan pada materi [Mengubah Data Menjadi Batch](./18-mengubah-data-menjadi-batch.md).

TensorFlow sudah menyediakan method **`unbatch()`**, yang memecah batch menjadi **elemen tunggal**. Setelah itu, **`as_numpy_iterator()`** mengubahnya menjadi sesuatu yang bisa **di-loop** dengan nilai berbentuk array NumPy.

```mermaid
flowchart LR
    A[val_data<br/>batch berisi 32] -->|unbatch| B[satu pasang<br/>gambar dan label]
    B -->|as_numpy_iterator| C[bisa di-loop]
    C --> D[list images<br/>dan list labels]
```

## Mencoba Tanpa Fungsi Dulu

Jika kode belum dipahami, **tulis dan jalankan** terlebih dahulu.

```python
images_ = []
labels_ = []

# Memecah batch, lalu loop satu per satu
for image, label in val_data.unbatch().as_numpy_iterator():
    images_.append(image)
    labels_.append(label)

images_[0], labels_[0]
```

Nama variabel `images_` dan `labels_` diberi garis bawah agar **tidak menimpa** variabel lain.

:::note
Mencetak isi setiap gambar dengan `print` di dalam loop akan menghasilkan output yang **sangat panjang** dan bisa memberatkan browser.
:::

Gambar yang diperoleh sudah dalam bentuk **hasil preprocessing**, karena melewati fungsi `process_image()`.

## Tantangan: Buat Fungsi `unbatchify()`

:::info Coba dulu sendiri
Ubah kode di atas menjadi fungsi bernama **`unbatchify()`**. Fungsinya menerima sebuah **batch dataset** dan mengembalikan **dua list**: gambar dan label.
:::

<details>
<summary>Lihat jawabannya</summary>

```python
def unbatchify(data):
    """
    Menerima batch dataset berisi pasangan (gambar, label),
    lalu mengembalikan list gambar dan list label secara terpisah.
    """
    images = []
    labels = []

    for image, label in data.unbatch().as_numpy_iterator():
        images.append(image)
        labels.append(label)

    return images, labels
```

</details>

Di dalam fungsi, nama variabel `images` dan `labels` aman digunakan, karena bersifat **lokal**. Fungsi ini juga bisa dipakai untuk **batch dataset berlabel lainnya**.

## Mencoba `unbatchify()`

```python
val_images, val_labels = unbatchify(val_data)

val_images[0], val_labels[0]
```

`val_labels[0]` masih berbentuk **array boolean**. Gunakan `get_pred_label()` untuk mendapatkan namanya:

```python
get_pred_label(val_labels[0])
```

Contoh output:

```text
'cairn'
```

Fungsi ini juga bekerja pada label boolean, karena `np.argmax()` menemukan posisi **`True`**.

:::caution
Perhatikan **nama variabelnya**. `get_pred_label()` mudah sekali diberi variabel yang salah. Karena **gambar juga berupa angka**, kodenya tetap berjalan **tanpa error**, tetapi hasilnya **tidak bermakna**. Gunakan `val_labels`, bukan `val_images`.
:::

## Membandingkan Prediksi dengan Label Asli

```python
index = 0

print("Label asli    :", get_pred_label(val_labels[index]))
print("Label prediksi:", get_pred_label(predictions[index]))
```

Contoh output:

```text
Label asli    : cairn
Label prediksi: border_terrier
```

Pada contoh ini, gambar pertama diprediksi sebagai **Border Terrier**, sedangkan label aslinya **Cairn** (Cairn Terrier). Jadi, prediksi tersebut **salah**. Ini sejalan dengan confidence-nya yang rendah, hanya sekitar 21,6%.

### Mengapa Urutannya Cocok?

`val_data` **tidak diacak**. Karena itu, `predictions[i]`, `val_images[i]`, dan `val_labels[i]` merujuk pada **gambar yang sama**.

:::caution
Jangan membandingkan `predictions` dengan data dari dataset yang **diacak**, seperti `train_data`. Urutannya **berubah** pada setiap iterasi, sehingga pasangannya tidak cocok.
:::

### Menghitung Akurasi Sendiri

```python
label_asli = [get_pred_label(label) for label in val_labels]
label_prediksi = [get_pred_label(p) for p in predictions]

akurasi = np.mean(np.array(label_asli) == np.array(label_prediksi))
print(f"Akurasi validasi: {akurasi:.1%}")
```

Contoh output:

```text
Akurasi validasi: ...%
```

:::note
Pada materi berikutnya, `unbatchify()` akan **diubah** agar `val_labels` langsung berisi **nama ras**. Setelah perubahan itu, `val_labels` tidak perlu lagi diproses dengan `get_pred_label()`.
:::

## Langkah Selanjutnya

Kita sudah memiliki **gambar**, **label asli**, dan **label prediksi**. Pada materi berikutnya, kita akan membuat fungsi untuk **menampilkan gambar** sekaligus **membandingkan label asli dengan prediksinya**.

```mermaid
flowchart LR
    A[get_pred_label ✅] --> C[Visualisasi<br/>perbandingan]
    B[unbatchify ✅] --> C
```

## Checklist

- [ ] Fungsi `get_pred_label()` sudah dibuat.
- [ ] Fungsi `unbatchify()` sudah dibuat.
- [ ] `val_images` dan `val_labels` sudah diperiksa.
- [ ] Label prediksi sudah dibandingkan dengan label asli.

## Ringkasan

- **Prediction probability** juga disebut **confidence**, berbeda dengan **confidence interval**.
- `get_pred_label()` mengubah probabilitas menjadi **nama ras**.
- `unbatch()` memecah dataset menjadi **elemen tunggal**.
- `unbatchify()` mengembalikan **gambar** dan **label** secara terpisah.
- **Visualisasi** memudahkan evaluasi dan komunikasi hasil.

## Referensi

- [Dokumentasi TensorFlow: tf.data.Dataset](https://www.tensorflow.org/api_docs/python/tf/data/Dataset)
- [Wikipedia: Confidence interval](https://en.wikipedia.org/wiki/Confidence_interval)
