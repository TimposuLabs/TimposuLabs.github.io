---
sidebar_position: 30
title: "Melatih Neural Network Pertama"
---

Perjalanannya cukup panjang: mengubah gambar dan label menjadi **tensor**, menyiapkan data, memilih model dari **TensorFlow Hub**, dan membuat **callbacks**. Sekarang kita siap **melatih model Deep Learning pertama** kita.

```markdown
## Melatih Model (pada Sebagian Data)

Model pertama kita hanya dilatih dengan 1.000 gambar
untuk memastikan semuanya berjalan dengan benar.
```

## Mulai dari 1.000 Gambar

Tujuannya adalah **memperpendek waktu antar-eksperimen**. Kode kita melibatkan banyak langkah, dan bisa saja ada yang salah. Lebih baik memastikan semuanya berjalan pada **1.000 gambar** sebelum menghabiskan banyak waktu melatih dengan lebih dari **10.000 gambar**. Prinsip yang sama berlaku untuk data yang jauh lebih besar.

| Data | Jumlah |
| --- | --- |
| Total subset | 1.000 |
| Training | 800 |
| Validasi | 200 |

## Menentukan Jumlah Epoch

**Epoch** adalah **satu putaran penuh** melewati **seluruh data training**. Setelah setiap epoch, kita mengevaluasinya dengan data validasi.

`NUM_EPOCHS` menentukan **berapa kali paling banyak** model boleh mempelajari data training.

```python
# Jumlah epoch maksimum
NUM_EPOCHS = 100  #@param {type:"slider", min:10, max:100, step:10}
```

Kita memilih **100**, karena sudah ada **early stopping**. Angka ini adalah **batas atas**, dan training bisa berhenti jauh sebelum mencapainya.

### Apa yang Terjadi dalam Training?

```mermaid
flowchart LR
    A[Ambil batch<br/>gambar] --> B[Model menebak<br/>label]
    B --> C[Loss mengukur<br/>kesalahan]
    C --> D[Adam memperbaiki<br/>bobot]
    D -->|batch berikutnya| A
```

Seperti pada cerita bukit: tebakan yang **buruk** menghasilkan **loss tinggi**, **Adam** membantu memperbaikinya, dan **juri** (accuracy) menilai hasilnya.

## Memastikan GPU Aktif

Sebelum training, periksa sekali lagi. Tanpa GPU, training gambar akan **sangat lama**.

```python
# Pastikan masih menggunakan GPU
print("GPU", "tersedia ✅" if tf.config.list_physical_devices("GPU") else "tidak tersedia ❌")
```

Contoh output:

```text
GPU tersedia ✅
```

## Membuat Fungsi `train_model()`

Rencana fungsinya:

1. Membuat model dengan `create_model()`.
2. Menyiapkan **callback TensorBoard** baru.
3. Memanggil `fit()` dengan data training, data validasi, jumlah epoch, dan callbacks.
4. Mengembalikan model yang **sudah dilatih**.

```python
# Fungsi untuk melatih model dan mengembalikan model yang sudah dilatih
def train_model():
    """
    Membuat model, melatihnya, lalu mengembalikan versi yang sudah dilatih.
    """
    # Membuat model
    model = create_model()

    # Sesi TensorBoard baru untuk setiap training
    tensorboard = create_tensorboard_callback()

    # Melatih model
    model.fit(x=train_data,
              epochs=NUM_EPOCHS,
              validation_data=val_data,
              validation_freq=1,
              callbacks=[tensorboard, early_stopping])

    # Mengembalikan model yang sudah dilatih
    return model
```

Di sinilah **manfaat fungsi** terasa. Membuatnya butuh waktu di awal, tetapi sangat menghemat waktu saat menjalankan **banyak eksperimen**.

### Argumen `fit()`

| Argumen | Isi | Arti |
| --- | --- | --- |
| `x` | `train_data` | Data batch berisi **gambar dan label** |
| `epochs` | `NUM_EPOCHS` | Jumlah epoch **maksimum** |
| `validation_data` | `val_data` | Data untuk **menguji** pola yang dipelajari |
| `validation_freq` | `1` | Validasi dilakukan **setiap epoch** |
| `callbacks` | `[tensorboard, early_stopping]` | Fungsi pembantu selama training |

Setiap kali `train_model()` dipanggil, dibuat **folder log baru**, sehingga setiap eksperimen bisa dilacak dan dibandingkan.

:::note
Versi fungsi ini masih bisa disempurnakan. Langkah pertama adalah membuatnya **berjalan**, baru kemudian merapikannya.
:::

## Menjalankan Training

```python
model = train_model()
```

Contoh output:

```text
Epoch 1/100
25/25 [==============================] - ...s - loss: ... - accuracy: ... - val_loss: ... - val_accuracy: ...
...
Epoch 18/100
25/25 [==============================] - ...s - loss: ... - accuracy: 1.0000 - val_loss: ... - val_accuracy: ...
```

## Membaca Output Training

### Jumlah Step

Setiap epoch terdiri atas sejumlah **step**, yaitu satu step untuk satu batch.

| Data | Perhitungan | Step |
| --- | --- | --- |
| **Training** | 800 ÷ 32 = 25 | **25** |
| **Validasi** | 200 ÷ 32 = 6,25, dibulatkan **ke atas** | **7** |

### Metrik yang Ditampilkan

| Nama | Data | Arti | Harapan |
| --- | --- | --- | --- |
| `loss` | Training | Seberapa buruk tebakan | **Turun** |
| `accuracy` | Training | Proporsi tebakan benar | **Naik** |
| `val_loss` | Validasi | Loss pada data validasi | **Turun** |
| `val_accuracy` | Validasi | Akurasi pada data validasi | **Naik** |

**ETA** (*estimated time of arrival*) menunjukkan perkiraan sisa waktu. Hasil `val_loss` dan `val_accuracy` muncul di **akhir epoch**.

## Mengapa Epoch Pertama Lama?

Sebagai contoh, **epoch pertama** memakan waktu beberapa menit (sekitar 5 menit), sedangkan epoch berikutnya hanya **sekitar 5 detik**. Waktu pada runtime Anda bisa berbeda. Data yang lebih besar umumnya membutuhkan waktu lebih lama.

Epoch pertama harus **memuat data** terlebih dahulu.

:::info Tambahan
Penyebab utama lambatnya epoch pertama kemungkinan besar adalah **membaca gambar dari Google Drive untuk pertama kali**. Setelah itu, file biasanya sudah **tersimpan sementara** (*cache*) di runtime. Gambar tidak disimpan seluruhnya di memori GPU; pipeline `tf.data` kita tetap memproses data **batch demi batch** di setiap epoch.
:::

## Contoh Hasil Training

- Training berhenti pada **epoch ke-18** dari 100, karena **early stopping**.
- **Training accuracy** mencapai **1.0** (100%) dengan loss yang rendah.
- Performa pada **data validasi** jauh di bawah performa pada data training.

Early stopping bekerja karena **`val_accuracy` tidak membaik selama 3 epoch**.

:::note
Angka Anda **bisa berbeda**, misalnya karena urutan data training diacak dan bobot layer `Dense` dimulai secara acak.
:::

## Model Mengalami Overfitting

Akurasi training **100%**, tetapi akurasi validasi jauh lebih rendah. Itu tanda **overfitting**.

Ibarat mahasiswa yang **menghafal materi** tanpa memahami cara memecahkan masalah, model kesulitan saat menghadapi **soal latihan** (validation set) yang belum pernah dilihat. Artinya, **kemampuan generalisasinya masih lemah**.

:::tip Untuk percobaan pertama, ini pertanda baik
Kemampuan mencapai akurasi tinggi pada data training menunjukkan **pipeline kita berjalan** dan model **mampu mempelajari pola**, dengan memanfaatkan apa yang sudah dipelajari **MobileNet V2** dari ImageNet. Namun, tujuan akhirnya tetap model yang bagus pada **data baru**.
:::

## Pekerjaan Rumah

> Model kita tampaknya overfitting, karena performanya jauh lebih baik pada data training daripada data validasi. **Apa saja cara untuk mencegah overfitting pada deep neural network?**

Cari jawabannya sebelum lanjut. Mulailah peka terhadap **petunjuk** overfitting.

<details>
<summary>Lihat beberapa contoh jawaban</summary>

| Cara | Gambaran Singkat |
| --- | --- |
| **Menambah data** | Lebih banyak contoh membuat model sulit sekadar menghafal. Kita masih bisa menambah dari 1.000 ke seluruh data |
| **Data augmentation** | Membuat variasi gambar training, misalnya dibalik atau diputar |
| **Dropout** | Menonaktifkan sebagian unit secara acak saat training |
| **Regularisasi (L1/L2)** | Memberi penalti pada bobot yang terlalu besar |
| **Early stopping** | Menghentikan training saat metrik tidak membaik |
| **Model lebih sederhana** | Mengurangi kapasitas model |

</details>

## Jika Training Gagal

Training bergantung pada **banyak cell** sebelumnya.

| Gejala | Yang Diperiksa |
| --- | --- |
| `NameError` | Jalankan ulang cell yang membuat variabel atau fungsi tersebut |
| Training sangat lambat | Pastikan **GPU** aktif, dan ingat epoch pertama memang lebih lama |
| Error terkait `KerasLayer` atau callback | Pastikan model dan callbacks sama-sama memakai **`tf_keras`** |
| Error baca file | Pastikan **Google Drive** ter-mount dan path-nya benar |

## Langkah Selanjutnya

Model sudah dilatih, tetapi kita **belum membuat prediksi** sendiri. Selanjutnya kita akan **mengevaluasi performanya dengan TensorBoard**, lalu membuat **prediksi**.

```mermaid
flowchart LR
    A[Latih model ✅] --> B[Evaluasi dengan<br/>TensorBoard]
    B --> C[Buat prediksi]
```

## Checklist

- [ ] `NUM_EPOCHS` sudah dibuat.
- [ ] GPU **tersedia**.
- [ ] Fungsi `train_model()` sudah dibuat dan dijalankan.
- [ ] Sudah membandingkan metrik **training** dan **validasi**.
- [ ] Pekerjaan rumah tentang overfitting sudah dikerjakan.

## Ringkasan

- Mulai training dengan **sebagian data** untuk memastikan pipeline berjalan.
- **Epoch** adalah satu putaran penuh melewati data training.
- `fit()` melatih model dengan **data training** dan mengevaluasinya dengan **data validasi**.
- **Early stopping** menghentikan training sebelum 100 epoch.
- Akurasi training yang jauh lebih tinggi daripada validasi menandakan **overfitting**.

## Referensi

- [Keras: Model training APIs](https://keras.io/api/models/model_training_apis/)
- [TensorFlow: Overfit and underfit](https://www.tensorflow.org/tutorials/keras/overfit_and_underfit)
- [TensorFlow: Data augmentation](https://www.tensorflow.org/tutorials/images/data_augmentation)
