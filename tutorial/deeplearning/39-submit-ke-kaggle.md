---
sidebar_position: 40
title: "Mengirim Prediksi ke Kaggle"
---

Kita sudah punya **array prediksi**. Sekarang array tersebut diubah ke **format submission Kaggle**, lalu dikirim.

```markdown
## Menyiapkan Prediksi Data Test untuk Kaggle
```

## Format yang Dibutuhkan

Berdasarkan [`sample_submission.csv`](https://www.kaggle.com/c/dog-breed-identification/overview/evaluation), Kaggle meminta:

| Kolom | Isi |
| --- | --- |
| `id` | **Id file** gambar test |
| Satu kolom untuk **setiap ras** | **Probabilitas prediksi** |

Hasil akhirnya berupa file **CSV**. Di pandas, kita menyusunnya dulu sebagai **DataFrame**, lalu mengekspornya.

```markdown
Kaggle meminta probabilitas prediksi dalam bentuk CSV dengan kolom id
dan satu kolom untuk setiap ras anjing.
Langkahnya:
* Membuat DataFrame dengan kolom id dan kolom untuk setiap ras.
* Mengisi kolom id dengan id gambar test dari path filenya.
* Mengisi kolom ras dengan probabilitas prediksi.
* Mengekspor DataFrame menjadi CSV.
```

```mermaid
flowchart TD
    A[DataFrame kosong<br/>id + 120 ras] --> B[Isi kolom id]
    B --> C[Isi probabilitas]
    C --> D[Ekspor CSV]
    D --> E[Submit ke Kaggle]
```

Inilah tahap **menyiapkan output**, kebalikan dari tahap menyiapkan input di awal.

## Langkah 1: Membuat DataFrame Kosong

Nama kolomnya adalah `id`, ditambah semua nama ras:

```python
["id"] + list(unique_breeds)
```

Output:

```text
['id',
 'affenpinscher',
 'afghan_hound',
 'african_hunting_dog',
 ...]
```

`unique_breeds` adalah **array NumPy**, jadi diubah menjadi **list** dengan `list()` sebelum digabungkan.

```python
# DataFrame kosong dengan nama kolom
preds_df = pd.DataFrame(columns=["id"] + list(unique_breeds))
preds_df.head()
```

Hasilnya DataFrame **tanpa baris**, dengan kolom `id` dan **120 ras** sesuai urutan `unique_breeds`.

:::caution
Urutan `unique_breeds` sama dengan urutan **output model**. Jangan mengubah urutannya.
:::

## Langkah 2: Mengisi Kolom `id`

Id gambar adalah **nama file tanpa ekstensi** `.jpg`.

### Mengenal `os.path.splitext()`

```python
os.path.splitext("abc123.jpg")  # ('abc123', '.jpg')
```

Fungsi ini memisahkan **ekstensi** dari bagian depannya. Karena kita hanya perlu bagian depannya, ambil elemen **`[0]`**.

:::note
Jika diterapkan pada **path lengkap**, bagian depannya masih berisi nama folder:

```python
os.path.splitext("folder/abc123.jpg")  # ('folder/abc123', '.jpg')
```

Karena itu, gunakan **nama filenya saja**.
:::

### Membuat Daftar Id

Id harus berurutan **sama dengan baris prediksi**. Cara paling aman adalah membuatnya dari **`test_filenames`**, yaitu daftar yang dipakai saat membuat prediksi:

```python
# Id gambar test, urutannya sama dengan prediksi
test_ids = [os.path.splitext(os.path.basename(path))[0]
            for path in test_filenames]

preds_df["id"] = test_ids
preds_df.head()
```

| Fungsi | Kegunaan |
| --- | --- |
| `os.path.basename()` | Mengambil **nama file** dari path |
| `os.path.splitext()[0]` | Membuang **ekstensi** |

:::caution Hati-hati dengan urutan
Hindari membuat id dengan memanggil **`os.listdir(test_path)`** lagi. Urutan `os.listdir()` **tidak dijamin**. Jika urutannya berbeda dari saat prediksi, **id akan tertukar** dengan probabilitas gambar lain, **tanpa error**. Akibatnya, skor submission menjadi sangat buruk.
:::

## Langkah 3: Mengisi Probabilitas

Isi seluruh kolom ras dengan array prediksi **sekaligus**:

```python
preds_df[list(unique_breeds)] = test_predictions
preds_df.head()
```

:::info Coba pikirkan
Kita punya `test_predictions` berukuran **(10357, 120)** dan `unique_breeds` berisi **120** nama. Keduanya sudah **selaras**, sehingga bisa dipasangkan dalam satu baris kode.
:::

Bandingkan dengan `sample_submission.csv`. Strukturnya sama, tetapi **angkanya berbeda**, karena berasal dari **model kita**.

### Memeriksa Sebelum Ekspor

```python
print(preds_df.shape)  # (10357, 121)

sample = pd.read_csv("drive/MyDrive/Dog Vision/sample_submission.csv")
print("Kolom sama        :", list(preds_df.columns) == list(sample.columns))
print("Himpunan id sama  :", set(preds_df["id"]) == set(sample["id"]))
print("Jumlah per baris  :", preds_df[list(unique_breeds)].sum(axis=1).head().tolist())
```

Contoh output:

```text
(10357, 121)
Kolom sama        : True
Himpunan id sama  : True
Jumlah per baris  : [1.0..., 1.0..., 1.0..., 1.0..., 1.0...]
```

Kedua perbandingan seharusnya menghasilkan `True`, dan jumlah probabilitas per baris mendekati **1**.

## Langkah 4: Ekspor ke CSV

```python
# Menyimpan DataFrame prediksi ke CSV untuk dikirim ke Kaggle
preds_df.to_csv(
    "drive/MyDrive/Dog Vision/full_model_predictions_submission_1_mobilenetV2.csv",
    index=False
)
```

`index=False` mencegah **index DataFrame** ikut tersimpan sebagai kolom tambahan.

:::tip
Beri nama file yang **informatif**, misalnya memuat nomor submission dan nama model.
:::

## Hati-hati Membuka Folder Besar

:::caution
**Jangan membuka** folder berisi ribuan file, seperti `test` atau `train`, di panel **Files** Colab. Tampilannya bisa **membeku**. Jika itu terjadi, **muat ulang** halaman Colab.
:::

## Mengunduh CSV

1. Buka panel **Files**.
2. Cari file CSV di folder **Dog Vision**. Jika belum muncul, klik **Refresh**.
3. Klik kanan file, lalu pilih **Download**.

Ukurannya sekitar **30 MB**. File ini juga bisa diunduh lewat Google Drive.

## Mengirim ke Kaggle

1. Buka halaman kompetisi [Dog Breed Identification](https://www.kaggle.com/c/dog-breed-identification).
2. Karena kompetisinya sudah ditutup, pilih **Late Submission**.
3. Unggah file CSV.
4. Isi deskripsi, misalnya `Transfer learning dengan MobileNetV2`.
5. Kirim, lalu tunggu Kaggle memberi **skor**.

:::note
Tombol dan menu Kaggle bisa berubah dari waktu ke waktu. Ikuti juga **aturan kompetisi** yang berlaku.
:::

## Memahami Skor

Skornya adalah **Multiclass Log Loss**, jadi **semakin kecil semakin baik**.

:::info Soal leaderboard
Jika ada peserta dengan skor **0** di leaderboard, skor tersebut **patut diragukan**. Skor pada kompetisi seperti ini bisa **diakali**.
:::

### Fokus pada Skor Sendiri

> Saat baru memulai, fokuslah **mengalahkan skor Anda sendiri**, bukan mengejar peringkat di leaderboard.

Simpan skor submission pertama sebagai **baseline**. Setiap eksperimen baru dibandingkan dengan angka tersebut.

## Pencapaian Kita 🎉

Kita sudah menjalani proses **dari awal sampai akhir**:

```mermaid
flowchart LR
    A[Data] --> B[Preprocessing]
    B --> C[Model]
    C --> D[Training]
    D --> E[Evaluasi]
    E --> F[Prediksi]
    F --> G[Submission]
```

## Langkah Selanjutnya

Tujuan awal kita sebenarnya adalah **mengenali ras anjing dari foto yang kita ambil sendiri**, misalnya foto anjing di kafe. Pada materi berikutnya, kita akan membuat prediksi pada **gambar milik sendiri**.

## Checklist

- [ ] `preds_df` berukuran **(10357, 121)**.
- [ ] Id berasal dari **`test_filenames`**.
- [ ] Kolom sama dengan `sample_submission.csv`.
- [ ] CSV disimpan tanpa index.
- [ ] Skor submission pertama sudah dicatat sebagai **baseline**.

## Ringkasan

- Submission berisi **`id`** dan **120 kolom probabilitas**.
- **Urutan** id harus sama dengan baris prediksi.
- `to_csv(..., index=False)` mengekspor hasilnya.
- Pada Multiclass Log Loss, **skor kecil lebih baik**.
- Targetkan **mengalahkan baseline sendiri**.

## Referensi

- [Dokumentasi pandas: to_csv](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_csv.html)
- [Dokumentasi Python: os.path](https://docs.python.org/3/library/os.path.html)
- [Kaggle: Evaluation Dog Breed Identification](https://www.kaggle.com/c/dog-breed-identification/overview/evaluation)
