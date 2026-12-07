---
sidebar_position: 39
title: "Membuat Prediksi pada Data Test"
---

Kita sudah punya model yang dilatih dengan **seluruh data training**, lebih dari 10.000 gambar beserta labelnya. Sekarang model tersebut dipakai untuk memprediksi **data test**, yang juga berisi sekitar **10.000 gambar**.

```markdown
## Membuat Prediksi pada Data Test
```

## Format yang Diminta Kaggle

Untuk setiap gambar test, file submission harus berisi **probabilitas untuk setiap ras**, dengan sebuah baris **header**:

```text
id,affenpinscher,afghan_hound,...,yorkshire_terrier
<id gambar>,0.01,0.002,...,0.0005
```

Probabilitas inilah yang dinilai dengan **Multiclass Log Loss**. Ingat, Multiclass Log Loss adalah **metrik penilaiannya**, dan **probabilitas** adalah **inputnya**.

## Aturan: Formatnya Harus Sama

:::info Coba pikirkan dulu
Apa yang kita lakukan pada gambar training sebelum dipakai model? Berlaku juga untuk teks, audio, atau video.
:::

Jawabannya: data harus diubah menjadi **angka**, dengan **format yang sama persis** seperti data saat model dilatih, yaitu **batch tensor gambar**.

```markdown
Model dilatih dengan gambar dalam bentuk batch tensor. Untuk memprediksi
data test, datanya harus diubah ke format yang sama.
```

Pada project pertama, perhatian utama kita adalah **input** dan **output**:

- memastikan **input** sesuai dengan bentuk yang diharapkan model,
- memastikan **output**-nya benar.

Bagian dalam algoritmanya sebagian besar sudah diimplementasikan. Semakin dalam belajar, Anda bisa mulai menyelami bagian tersebut.

## Tiga Langkah

```mermaid
flowchart TD
    A[1. Ambil path<br/>gambar test] --> B[2. Ubah menjadi batch<br/>test_data=True]
    B --> C[3. predict<br/>dengan model penuh]
    C --> D[Simpan hasilnya!]
```

:::tip
Menuliskan langkahnya dengan **bahasa sehari-hari** terlebih dahulu (teknik *rubber duck*) sangat membantu.
:::

## Langkah 1: Mengambil Path Gambar Test

```python
# Folder gambar test
test_path = "drive/MyDrive/Dog Vision/test/"

# Daftar path semua gambar test
test_filenames = [test_path + fname for fname in sorted(os.listdir(test_path))]

test_filenames[:10]
```

Contoh output:

```text
['drive/MyDrive/Dog Vision/test/<id>.jpg',
 ...]
```

`os.listdir()` mengambil **semua nama file** di folder, lalu **list comprehension** menggabungkan `test_path` dengan setiap nama. Path bisa disalin lewat **Copy path** di panel Files.

:::caution Mengapa memakai `sorted()`?
Urutan hasil `os.listdir()` **tidak dijamin**. Padahal, baris ke-`i` pada prediksi harus cocok dengan file ke-`i`. Dengan `sorted()`, urutannya **konsisten** walaupun runtime diganti.
:::

### Memeriksa Jumlahnya

```python
len(test_filenames)  # 10357
```

:::note
Membaca folder berisi ribuan file di Google Drive bisa **lambat**, atau memunculkan **Drive timeout**. Jika jumlahnya kurang dari 10.357, coba jalankan lagi.
:::

## Langkah 2: Membuat Batch Data Test

```python
# Membuat batch data test
test_data = create_data_batches(test_filenames, test_data=True)
```

```text
Membuat batch data test...
```

Data test **tidak punya label**, sehingga `create_data_batches()`:

1. mengubah **path** menjadi tensor,
2. membuat dataset dengan `from_tensor_slices()`,
3. memetakan **`process_image()`**, bukan `get_image_label()`,
4. membaginya menjadi **batch berisi 32**.

```python
test_data
```

Hasilnya adalah batch dataset **tanpa label**, dengan shape gambar `(None, 224, 224, 3)` bertipe `float32`. Fungsi yang kita buat di awal kembali terbukti bermanfaat.

## Langkah 3: Membuat Prediksi

```python
# Prediksi data test dengan model penuh yang sudah dimuat
test_predictions = loaded_full_model.predict(test_data, verbose=1)
```

Contoh output (angka ilustrasi):

```text
324/324 [==============================] - 2300s 7s/step
```

`324/324` berarti seluruh 324 batch sudah diproses, `2300s` adalah total waktunya (sekitar 38 menit), dan `7s/step` adalah rata-rata waktu per batch.

:::caution Prosesnya lama
Model harus memproses **10.357 gambar**. Sebagai contoh, ETA-nya sekitar **38 menit** sampai **1 jam**, walaupun memakai **GPU**. Sebagian besar waktu kemungkinan dipakai untuk membaca gambar dari Google Drive.
:::

Jumlah batch-nya:

```text
10.357 ÷ 32 = 323,66  →  dibulatkan ke atas menjadi 324 batch
```

Angka **32** adalah **batch size** (`BATCH_SIZE = 32`), yaitu jumlah gambar yang diproses sekaligus. Nilai ini kita tentukan pada materi [Mengubah Data Menjadi Batch](./18-mengubah-data-menjadi-batch.md).

Model **tidak belajar hal baru** saat `predict()`. Ia **menerapkan pola yang sudah dipelajari** dari data training pada gambar test.

## Simpan Hasil Prediksi!

Bayangkan menunggu **satu jam**, lalu runtime **terputus** sebelum hasilnya disimpan.

:::tip
**Sebelum** menjalankan `predict()`, siapkan cell penyimpanan di bawahnya, lalu jalankan juga agar **mengantre**.
:::

Gunakan `np.savetxt()` dengan pemisah **koma**, sehingga menjadi file **CSV**:

```python
# Menyimpan array prediksi ke CSV
np.savetxt("drive/MyDrive/Dog Vision/preds_array.csv",
           test_predictions,
           delimiter=",")
```

| Argumen | Arti |
| --- | --- |
| Argumen pertama | Lokasi file, disimpan di **Drive** agar permanen |
| `test_predictions` | Array probabilitas |
| `delimiter=","` | Nilai dipisahkan **koma** |

### Memuatnya Kembali

```python
# Memuat array prediksi dari CSV
test_predictions = np.loadtxt("drive/MyDrive/Dog Vision/preds_array.csv",
                              delimiter=",")
```

:::note
Jika file CSV prediksi **sudah disiapkan sebelumnya**, Anda bisa **menghentikan** prediksi yang masih berjalan (*keyboard interrupt*), lalu memuat file tersebut, seperti koki yang sudah menyiapkan masakannya.
:::

:::caution
Jika memakai file prediksi **buatan orang lain**, pastikan **urutan barisnya sama** dengan `test_filenames` Anda. Jika tidak, probabilitas akan dipasangkan ke **gambar yang salah**, tanpa memunculkan error.
:::

## Memeriksa Hasilnya

```python
test_predictions[:10]
```

Contoh output (angka ilustrasi):

```text
array([[3.2e-06, 1.5e-04, 8.7e-01, ..., 4.1e-05],
       ...])
```

Setiap **baris** mewakili satu gambar, dan setiap **kolom** mewakili satu ras sesuai urutan `unique_breeds`. Angka ditulis dalam **notasi ilmiah**: `8.7e-01` berarti 0,87 atau **87%**, sedangkan `3.2e-06` berarti 0,0000032, atau hampir nol.

```python
test_predictions.shape  # (10357, 120)
```

| Dimensi | Arti |
| --- | --- |
| **10357** | Jumlah gambar test |
| **120** | Probabilitas untuk setiap ras |

## Bandingkan dengan Sample Submission

File `sample_submission.csv` menunjukkan bentuk yang harus dicapai:

| Kolom | Isi |
| --- | --- |
| `id` | Id gambar test |
| 120 kolom ras | Probabilitas untuk masing-masing ras |

Array `test_predictions` baru berisi **angka**, **belum** punya kolom `id` dan nama ras.

:::tip
Untuk melihat bentuk file CSV, Anda bisa membukanya dengan pandas:

```python
pd.read_csv("drive/MyDrive/Dog Vision/sample_submission.csv").head()
```
:::

## Langkah Selanjutnya

Berikutnya, array prediksi akan diubah ke **format submission Kaggle**.

```mermaid
flowchart LR
    A[test_predictions ✅] --> B[DataFrame<br/>id + 120 ras]
    B --> C[CSV submission]
```

## Checklist

- [ ] `test_filenames` berisi **10.357** path.
- [ ] `test_data` sudah dibuat dengan `test_data=True`.
- [ ] `test_predictions` sudah **disimpan** ke Drive.
- [ ] Shape prediksi adalah **(10357, 120)**.

## Ringkasan

- Data test harus berformat **sama** dengan data training.
- `create_data_batches(..., test_data=True)` membuat batch **tanpa label**.
- `predict()` pada ribuan gambar bisa **lama**.
- Simpan hasilnya dengan `np.savetxt()`, dan muat dengan `np.loadtxt()`.
- Jaga **urutan file** agar sesuai dengan baris prediksi.

## Referensi

- [Dokumentasi NumPy: savetxt](https://numpy.org/doc/stable/reference/generated/numpy.savetxt.html)
- [Dokumentasi NumPy: loadtxt](https://numpy.org/doc/stable/reference/generated/numpy.loadtxt.html)
- [Kaggle: Evaluation Dog Breed Identification](https://www.kaggle.com/c/dog-breed-identification/overview/evaluation)
