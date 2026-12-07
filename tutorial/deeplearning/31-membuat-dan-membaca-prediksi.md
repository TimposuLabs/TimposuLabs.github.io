---
sidebar_position: 32
title: "Membuat dan Membaca Prediksi"
---

Kita sudah mengevaluasi model lewat **accuracy** dan **loss**, serta melacak eksperimen dengan **TensorBoard**. Cara lain yang sangat baik untuk menilai model adalah **menggunakannya untuk tujuan kita**.

:::info Selalu ingat tujuan akhirnya
Tujuan **Dog Vision** adalah membuat model yang bisa **mengenali ras anjing dari sebuah foto**.
:::

## Posisi di Workflow

Kita sudah melatih model, dan sekarang waktunya **membuat prediksi**.

```mermaid
flowchart LR
    A[Siapkan data ✅] --> B[Pilih model ✅]
    B --> C[Latih ✅ dan<br/>prediksi]
    C <--> D[Evaluasi]
```

:::note
Langkah dalam workflow **tidak selalu linear**. Urutan di atas dibuat agar mudah dipahami, tetapi pada praktiknya Anda bisa bolak-balik antarlangkah.
:::

Tambahkan heading di notebook:

```markdown
## Membuat dan Mengevaluasi Prediksi dengan Model yang Sudah Dilatih
```

## Menggunakan `predict()`

Membuat prediksi mirip dengan cara di **Scikit-Learn**: panggil fungsi `predict()`. Syarat pentingnya, data harus diberikan dalam **format yang sama** dengan data saat model dilatih.

```python
# Membuat prediksi pada data validasi (tidak dipakai untuk melatih model)
predictions = model.predict(val_data, verbose=1)
```

Contoh output (angka ilustrasi):

```text
7/7 [==============================] - 1s 187ms/step
```

| Bagian | Arti |
| --- | --- |
| `7/7` | 7 dari 7 **batch** selesai (200 gambar ÷ 32, dibulatkan ke atas) |
| `1s` | Total waktu sekitar 1 detik |
| `187ms/step` | Rata-rata waktu per batch: 187 milidetik |

Angka **32** adalah **batch size** (`BATCH_SIZE = 32`), yaitu jumlah gambar yang diproses sekaligus. Nilai ini kita tentukan pada materi [Mengubah Data Menjadi Batch](./18-mengubah-data-menjadi-batch.md).

`predict()` tidak menampilkan `loss` atau `accuracy`, karena tugasnya hanya **menghasilkan prediksi**.

| Bagian | Arti |
| --- | --- |
| `val_data` | **Data batch** validasi, berisi gambar dan label |
| `verbose=1` | Menampilkan **progress bar** |

`val_data` **tidak digunakan untuk memperbarui bobot** model. Ingat, performa model dinilai pada data yang **tidak dipelajarinya**: **validation set** (latihan ujian) dan **test set** (ujian akhir).

:::note
Walaupun `val_data` berisi **gambar dan label**, `predict()` hanya memakai **gambarnya**. Labelnya kita gunakan nanti untuk **membandingkan** prediksi dengan jawaban yang benar.
:::

:::caution
`val_data` juga dipakai oleh **early stopping** untuk menentukan kapan training berhenti. Karena itu, hasil pada data ini bisa **sedikit terlalu optimistis** dibandingkan data yang benar-benar baru.
:::

Dengan **GPU**, prediksi untuk 200 gambar berlangsung sangat cepat. Sebagai contoh, progress bar menunjukkan sekitar **187 milidetik**. Waktu total di runtime Anda bisa berbeda, terutama jika gambar perlu dibaca dari Drive.

## Memahami Bentuk Output

```python
predictions.shape
```

```text
(200, 120)
```

| Dimensi | Nilai | Berasal Dari |
| --- | --- | --- |
| Pertama | **200** | `len(y_val)`, jumlah gambar validasi |
| Kedua | **120** | `len(unique_breeds)`, jumlah ras |

Jadi, ada **200 array**, masing-masing berisi **120 angka**.

```python
predictions[0]
```

```python
len(predictions[0])  # 120
```

Output:

```text
120
```

Sebagian besar angkanya **sangat kecil**. Setiap angka adalah **probabilitas prediksi** untuk satu ras: seberapa besar kemungkinan, menurut model, gambar tersebut termasuk ras itu.

:::tip
Di Scikit-Learn, kita memakai `predict_proba()` untuk mendapatkan probabilitas. Pada model Keras kita, `predict()` **langsung mengembalikan nilai probabilitas**, karena layer terakhirnya memakai **softmax**.
:::

## Mengapa Jumlahnya Mendekati 1?

Layer terakhir memakai **softmax**, sehingga setiap nilai berada di antara **0 dan 1**, dan jumlahnya **1**.

```python
np.sum(predictions[0]), np.sum(predictions[1])
```

Contoh output:

```text
(1.0, 0.99999994)
```

Hasilnya **sangat dekat dengan 1**, tetapi bisa sedikit kurang atau sedikit lebih.

### Presisi Angka Desimal

Komputer menyimpan angka desimal (*floating point*) dengan **presisi terbatas**, sehingga banyak pecahan tidak bisa disimpan **secara persis**. Selisih kecil bisa muncul saat banyak angka dijumlahkan. Contohnya di Python:

```python
0.1 + 0.2  # 0.30000000000000004
```

Output:

```text
0.30000000000000004
```

:::caution
Jangan membandingkan jumlahnya dengan `== 1`. Gunakan toleransi, misalnya `np.isclose(np.sum(predictions[0]), 1)`.
:::

## Mengingat Kembali Softmax

Layer `Dense` terakhir mengubah output **MobileNet V2** menjadi array berisi **120 nilai** menggunakan **softmax**.

| Jenis Masalah | Aktivasi Output |
| --- | --- |
| **Multiclass** | `softmax` |
| **Binary** | `sigmoid` |

:::note
MobileNet V2 sering dijelaskan menghasilkan **1280** angka sebelum diubah menjadi 120. Namun, seperti dibahas pada materi **Memahami Ringkasan Model**, pada model kita inputnya adalah **1001** angka dari MobileNet V2 versi *classification*.
:::

## Mengubah Angka Menjadi Sesuatu yang Bisa Dipahami

Di awal, kita banyak bekerja untuk **menyiapkan input** menjadi angka. Sekarang giliran **mengolah output**: angka-angka itu perlu diubah menjadi **sesuatu yang dipahami manusia**.

```python
# Melihat prediksi pertama
index = 0

print(predictions[index])
print(f"Nilai maksimum (probabilitas prediksi): {np.max(predictions[index])}")
print(f"Jumlah: {np.sum(predictions[index])}")
print(f"Indeks nilai maksimum: {np.argmax(predictions[index])}")
print(f"Label prediksi: {unique_breeds[np.argmax(predictions[index])]}")
```

Contoh output:

```text
[2.1e-04 5.3e-05 4.7e-04 ... 1.1e-03]
Nilai maksimum (probabilitas prediksi): 0.216...
Jumlah: 1.0
Indeks nilai maksimum: 17
Label prediksi: border_terrier
```

Baris pertama adalah array berisi **120 probabilitas** (angka di dalamnya ilustrasi). Tulisan seperti `2.1e-04` adalah **notasi ilmiah**:

| Tertulis | Nilai Sebenarnya | Dalam Persen |
| --- | --- | --- |
| `2.1e-04` | 0,00021 | 0,021% |
| `5.3e-05` | 0,000053 | 0,0053% |
| `1.1e-03` | 0,0011 | 0,11% |

Angka setelah `e-` menunjukkan berapa posisi koma digeser ke kiri. Nilai maksimum `0.216` berarti model memberi keyakinan sekitar **21,6%** pada ras di indeks 17.

| Kode | Hasil |
| --- | --- |
| `np.max()` | **Nilai tertinggi**, yaitu probabilitas prediksi |
| `np.sum()` | Jumlah seluruh nilai |
| `np.argmax()` | **Indeks** dari nilai tertinggi |
| `unique_breeds[...]` | **Nama ras** pada indeks tersebut |

:::info Coba pikirkan dulu
Sebelum menjalankan baris terakhir: jika kita mencari **indeks** nilai tertinggi, lalu mengambil elemen pada indeks tersebut di `unique_breeds`, apa yang akan diperoleh?
:::

```mermaid
flowchart LR
    A[120 probabilitas] -->|argmax| B[Indeks, misalnya 17]
    B -->|unique_breeds| C[border_terrier]
```

## Contoh Hasil

| | `index = 0` | `index = 42` |
| --- | --- | --- |
| **Probabilitas tertinggi** | sekitar **21,6%** | sekitar **75%** |
| **Indeks** | 17 | 113 |
| **Label prediksi** | Border Terrier | Walker Hound |

Ganti nilai `index` untuk melihat gambar lain.

:::note
Hasil Anda **bisa berbeda**, karena setiap training tidak menghasilkan model yang persis sama.
:::

## Arti Tingkat Keyakinan

Semakin dekat nilai tertinggi ke **1**, semakin **yakin** model dengan prediksinya. Pada contoh di atas, model jauh lebih yakin pada gambar ke-42 daripada gambar pertama.

:::caution
**Yakin tidak sama dengan benar.** Model bisa sangat yakin pada jawaban yang **salah**. Kebenarannya baru diketahui setelah prediksi **dibandingkan dengan label asli**.
:::

Sebagai pembanding, jika model menebak **merata** di 120 kelas, setiap kelas hanya bernilai sekitar **0,8%** (1 ÷ 120). Jadi, 21,6% sudah jauh di atas tebakan merata, walaupun masih tergolong ragu.

## Langkah Selanjutnya

Kode `print` seperti di atas akan **membosankan** jika ditulis berulang, jadi kita akan menjadikannya **fungsi**. Berikutnya, kita akan:

1. membuat fungsi untuk mendapatkan **label prediksi** dari **setiap** data validasi,
2. melakukan **unbatch** pada data validasi,
3. **membandingkan secara visual** prediksi model dengan **label asli**.

Membandingkan prediksi model dengan kenyataan adalah salah satu bagian yang **paling seru**.

## Checklist

- [ ] `predictions` berhasil dibuat dengan shape **(200, 120)**.
- [ ] Jumlah nilai pada satu prediksi sudah diperiksa.
- [ ] Label prediksi untuk beberapa indeks sudah ditampilkan.
- [ ] Memahami perbedaan antara **keyakinan** dan **kebenaran**.

## Ringkasan

- `predict()` memerlukan data dengan **format yang sama** seperti saat training.
- Output-nya berukuran **(jumlah gambar, 120)**.
- Setiap baris berisi **probabilitas** yang jumlahnya mendekati **1**.
- `np.argmax()` dan `unique_breeds` mengubah prediksi menjadi **nama ras**.
- Probabilitas tinggi **bukan jaminan** prediksi benar.

## Referensi

- [Keras: Model training APIs](https://keras.io/api/models/model_training_apis/)
- [Python: Floating-Point Arithmetic](https://docs.python.org/3/tutorial/floatingpoint.html)
- [Dokumentasi NumPy: argmax](https://numpy.org/doc/stable/reference/generated/numpy.argmax.html)
