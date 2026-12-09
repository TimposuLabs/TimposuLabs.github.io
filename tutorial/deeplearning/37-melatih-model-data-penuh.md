---
sidebar_position: 38
title: "Melatih Model dengan Seluruh Data"
---

Kita sudah **memastikan semuanya berjalan**: model dilatih, prediksinya diperiksa dan dievaluasi, dan model **memang belajar**. Sejauh ini hanya dengan **1.000 gambar**. Sekarang saatnya melatih **model skala penuh** dengan **lebih dari 10.000 gambar**. Di sinilah **fungsi-fungsi** yang sudah kita buat menunjukkan manfaatnya.

```markdown
## Melatih "Big Dog Model" 🐶 (dengan Seluruh Data)
```

## Memeriksa Seluruh Data

`X` berisi **path** semua gambar training, dan `y` berisi **label boolean** untuk setiap path.

```python
len(X), len(y)  # (10222, 10222)
```

```python
X[:10]
```

Contoh output:

```text
['drive/MyDrive/Dog Vision/train/<id>.jpg',
 ...]
```

Bandingkan dengan data yang dipakai sebelumnya:

```python
len(X_train)  # 800
```

Model kita sejauh ini baru dilatih dengan **800 gambar**.

## Tiga Bahan yang Sudah Ada Fungsinya

| Langkah Workflow | Fungsi yang Dipakai |
| --- | --- |
| Siapkan data menjadi tensor | `create_data_batches()` |
| Pilih model | `create_model()` |
| Latih model dan prediksi | `fit()`, lalu `predict()` |

## 1. Membuat Batch Seluruh Data

```python
# Data batch dari seluruh data training
full_data = create_data_batches(X, y)
```

Karena ini **data training**, fungsi tersebut akan:

1. mengubah `X` dan `y` menjadi **tensor**,
2. **mengacak** datanya,
3. memetakan `get_image_label()`, sekaligus memproses gambarnya,
4. membaginya menjadi **batch berisi 32**.

Dengan 10.222 gambar, ada **320 batch** (10.222 ÷ 32, dibulatkan ke atas). Angka **32** adalah **batch size** (`BATCH_SIZE = 32`), yaitu jumlah gambar yang diproses sekaligus. Nilai ini kita tentukan pada materi [Mengubah Data Menjadi Batch](./18-mengubah-data-menjadi-batch.md).

## 2. Membuat Model Baru

```python
full_model = create_model()
```

`create_model()` membuat model **Sequential** dengan **MobileNet V2** dan layer **Dense**, lalu melakukan **compile** (loss, optimizer **Adam**, metrik **accuracy**) dan **build**.

:::note
Kita membuat **model baru**, bukan melanjutkan model 1.000 gambar.
:::

:::tip
Biasakan menambahkan **docstring** pada fungsi seperti `create_model()`. Kode di materi ini sudah memilikinya.
:::

## 3. Membuat Callbacks

```python
# Callback TensorBoard
full_model_tensorboard = create_tensorboard_callback()

# Callback early stopping
full_model_early_stopping = tf_keras.callbacks.EarlyStopping(
    monitor="accuracy",
    patience=3
)
```

### Mengapa Memantau `accuracy`?

Saat melatih dengan **seluruh data**, **tidak ada validation set**. Jadi, `val_accuracy` tidak tersedia. Kita memantau **training accuracy**: jika **tidak naik selama 3 epoch**, training dihentikan.

:::caution
Cara ini sering dianggap bisa mencegah overfitting. Namun, perlu dipahami bahwa memantau **training accuracy** **tidak bisa mendeteksi overfitting**, karena training accuracy tetap bisa terus naik saat model mulai menghafal. Callback ini terutama berfungsi **menghentikan training yang sudah tidak berkembang**.
:::

## 4. Melatih Model

```python
full_model.fit(x=full_data,
               epochs=NUM_EPOCHS,
               callbacks=[full_model_tensorboard,
                          full_model_early_stopping])
```

Contoh output (angka ilustrasi):

```text
Epoch 1/100
320/320 [==============================] - 4730s 15s/step - loss: 1.3000 - accuracy: 0.6700
Epoch 2/100
...
```

| Bagian | Arti |
| --- | --- |
| `320/320` | 320 **batch** (10.222 gambar ÷ 32, dibulatkan ke atas) |
| `4730s` | Satu epoch ini memakan 4.730 detik |
| `15s/step` | Rata-rata sekitar 15 detik per batch |
| `loss: 1.3000` | Rata-rata kesalahan pada data training |
| `accuracy: 0.6700` | 67% tebakan pada data training benar |

Tidak ada `val_loss` dan `val_accuracy`, karena kita **tidak memberikan** `validation_data`.

Perbedaannya dengan training sebelumnya hanya **datanya lebih banyak** dan **tanpa `validation_data`**.

:::caution Training ini lama
- Sebagai contoh, **epoch pertama** memakan **4.730 detik**, atau sekitar **79 menit**.
- Total waktunya bisa **berjam-jam**.
- Sebagai pembanding, epoch pertama pada 1.000 gambar hanya beberapa menit.

Waktu Anda bisa jauh berbeda.
:::

### Mengapa Kita Menguji dengan Subset Dulu?

Bayangkan melatih model selama **satu minggu**, lalu ternyata ada yang **salah**. Dengan memastikan semua langkah berjalan pada **data kecil**, kita jauh lebih yakin sebelum memulai training besar. Di perusahaan besar, training selama berhari-hari bukan hal yang mustahil.

## Simpan Model Otomatis

:::tip Sangat disarankan
**Sebelum** menunggu training selesai, siapkan **cell penyimpanan** tepat di bawah cell `fit()`, lalu **jalankan juga**. Cell tersebut akan **mengantre** dan otomatis dijalankan setelah training selesai.
:::

```python
full_model_path = save_model(full_model,
                             suffix="full-image-set-mobilenetv2-Adam")
```

Contoh output:

```text
Menyimpan model ke: drive/MyDrive/Dog Vision/models/<tanggal-waktu>-full-image-set-mobilenetv2-Adam.h5...
```

:::caution
Cara antre ini hanya berhasil jika **runtime tetap terhubung** dan training **selesai tanpa error**. Colab gratis bisa memutus sesi, terutama pada training yang lama.
:::

### Pengaman Tambahan: Checkpoint

Agar progres tidak hilang seluruhnya jika sesi terputus, Anda bisa menyimpan model **di setiap epoch**:

```python
checkpoint = tf_keras.callbacks.ModelCheckpoint(
    "drive/MyDrive/Dog Vision/models/checkpoint-full.h5",
    save_best_only=False
)
```

Tambahkan `checkpoint` ke daftar `callbacks`.

### Mempercepat Pembacaan Data

Membaca ribuan file kecil dari **Google Drive** cenderung lambat. Salah satu cara mempercepatnya adalah **menyalin file zip ke penyimpanan lokal runtime**, mengekstraknya di sana, lalu membuat path `X` dari folder tersebut. File lokal akan **hilang** saat runtime berakhir, jadi **model dan log tetap disimpan di Drive**.

## Selagi Menunggu

Menunggu training adalah bagian dari pekerjaan Machine Learning. **Berjalan-jalan** atau **beristirahat** adalah cara yang baik untuk mengisi waktunya. 🚶

Menyelesaikan training model Deep Learning pertama dengan data penuh adalah **pencapaian** yang patut diapresiasi. 🎉

## Setelah Training Selesai

Pada contoh ini, hasil **training accuracy** terlihat sangat baik. Namun:

:::caution Jangan cepat puas
Angka tersebut diukur pada **data yang dipakai untuk melatih**. Tanpa **validation set**, kita **belum tahu** seberapa baik model bekerja pada gambar baru.
:::

Untuk mengujinya, kita bisa memakai **data test** dari Kaggle: membuatnya menjadi batch, membuat prediksi, lalu **mengirimnya ke Kaggle**.

### Untuk Apa Dikirim ke Kaggle?

Tujuannya satu: **mengetahui seberapa baik model bekerja pada gambar yang belum pernah dilihatnya**.

Anggap saja seperti ujian:

| Bagian | Analogi | Keterangan |
| --- | --- | --- |
| **Data training** | Soal latihan | Kita punya kunci jawabannya, dan model belajar dari situ |
| **Data test** | Soal ujian | Kunci jawabannya **disimpan Kaggle**, bukan kita |
| **Mengirim ke Kaggle** | Mengumpulkan lembar jawaban | Kaggle memeriksanya dengan kunci rahasia, lalu memberi **nilai** |

Kita tidak bisa menilainya sendiri karena **data test tidak punya label**. Kalau model dinilai dengan soal latihan, nilainya pasti bagus karena model sudah menghafalnya, dan itu tidak membuktikan model benar-benar bisa.

:::note Mengirim ke Kaggle tidak wajib
Mengirim ke Kaggle bukan bagian dari Deep Learning-nya. Ia hanya cara untuk mendapat **nilai ujian yang jujur**. Jika kita sudah punya cara lain untuk menguji pada data yang tidak dipakai melatih, misalnya **validation set**, pengiriman ini tidak diperlukan. Bedanya, kita tidak mendapat **skor resmi** dan **peringkat** dibanding peserta lain.
:::

## Memuat Model Penuh

Periksa folder `models`, lalu muat file hasil training penuh:

```python
loaded_full_model = load_model(full_model_path)
```

Jika variabel `full_model_path` sudah hilang karena runtime baru, **salin path file** dari panel **Files**, lalu berikan sebagai **string**:

```python
loaded_full_model = load_model(
    "drive/MyDrive/Dog Vision/models/<nama-file-model>.h5"
)
```

Peringatan saat memuat bisa muncul lagi, seperti pada materi sebelumnya.

:::note
Waktu pada nama file bisa terlihat **tidak sesuai** dengan jam lokal. Penyebab yang umum adalah runtime Colab menggunakan zona waktu **UTC**.
:::

## Langkah Selanjutnya

Model yang dilatih dengan seluruh data sudah **tersimpan** dan bisa **dimuat**. Berikutnya, kita membuat **prediksi pada data test**.

```mermaid
flowchart LR
    A[Model penuh ✅] --> B[Prediksi data test]
    B --> C[Submit ke Kaggle]
```

## Checklist

- [ ] `full_data` sudah dibuat dari seluruh data.
- [ ] `full_model` dan callbacks sudah disiapkan.
- [ ] Cell `save_model()` sudah **diantrekan**.
- [ ] Model penuh berhasil disimpan dan dimuat.

## Ringkasan

- Model penuh dilatih dengan **10.222 gambar**.
- Tanpa validation set, early stopping memantau **`accuracy`**.
- Training bisa **sangat lama**, terutama pada epoch pertama.
- **Simpan model** segera setelah training selesai.
- **Training accuracy** saja tidak cukup untuk menilai performa.

## Referensi

- [Keras: ModelCheckpoint](https://keras.io/api/callbacks/model_checkpoint/)
- [TensorFlow: Save and load models](https://www.tensorflow.org/tutorials/keras/save_and_load)
- [Colaboratory FAQ](https://research.google.com/colaboratory/faq.html)
