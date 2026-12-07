---
sidebar_position: 6
title: "Menyiapkan Data Project"
---

File `dog-breed-identification.zip` sudah ada di folder **Dog Vision** pada Google Drive. Langkah berikutnya adalah **mengekstraknya** agar data di dalamnya bisa digunakan.

## Memastikan Unggahan Sudah Selesai

Sebelum mengekstrak, pastikan unggahan benar-benar **selesai**. Salah satu caranya adalah membandingkan **ukuran file** di Google Drive dengan ukuran file di komputer.

Anda mungkin melihat angka yang berbeda, misalnya **724 MB** dan **691 MB**. Perbedaan seperti ini bisa terjadi karena cara menghitung satuan yang berbeda. Sebagai contoh, file berukuran **724.495.926 byte** sama dengan:

| Cara Menghitung | 1 MB dianggap | Hasil |
| --- | --- | --- |
| **Desimal** (MB) | 1.000.000 byte | sekitar 724 MB |
| **Biner** (MiB) | 1.048.576 byte | sekitar 691 MiB |

:::tip
Jika ragu, bandingkan ukuran file dalam satuan **byte**. Angka ini lebih akurat daripada ukuran yang sudah dibulatkan.
:::

## Apa Isi File Zip?

Menurut halaman data di Kaggle, isinya adalah:

| Nama | Isi |
| --- | --- |
| `train/` | Gambar untuk melatih model |
| `test/` | Gambar untuk diprediksi |
| `labels.csv` | ID gambar training beserta ras anjingnya |
| `sample_submission.csv` | Contoh format hasil yang dikirim ke Kaggle |

File `labels.csv` memiliki **10.222 ID unik**, yaitu satu ID untuk setiap gambar training. Informasi dari Kaggle seperti ini bisa kita gunakan untuk **memeriksa** apakah data sudah lengkap.

## Menjalankan Perintah Terminal di Notebook

Sama seperti di Jupyter, perintah *command line* bisa dijalankan dari cell notebook dengan menambahkan tanda seru **`!`** di depannya. Tanda ini sering disebut **bang**.

Contohnya:

```python
!ls
```

## Mengekstrak File dengan `unzip`

Jalankan perintah berikut di sebuah cell:

```python
!unzip "drive/MyDrive/Dog Vision/dog-breed-identification.zip" -d "drive/MyDrive/Dog Vision/"
```

Contoh output:

```text
Archive:  drive/MyDrive/Dog Vision/dog-breed-identification.zip
  inflating: drive/MyDrive/Dog Vision/labels.csv
  inflating: drive/MyDrive/Dog Vision/sample_submission.csv
  inflating: drive/MyDrive/Dog Vision/test/<id>.jpg
  ...
```

Jalankan cell dengan menekan `Shift + Enter`, atau klik tombol **▶ (Run)**.

### Penjelasan Perintah

| Bagian | Arti |
| --- | --- |
| `!` | Menjalankan perintah *command line* |
| `unzip` | Program untuk mengekstrak file `.zip` |
| Path pertama | Lokasi file `.zip` |
| `-d` | Menentukan **folder tujuan** (*destination*) |
| Path kedua | Tempat hasil ekstraksi disimpan |

Kita mengekstraknya ke **folder yang sama**, yaitu folder **Dog Vision**.

## Memperhatikan Path File

:::caution
Path harus **sama persis** dengan nama folder Anda, termasuk spasi dan huruf besar atau kecil.

- Gunakan **tanda kutip** karena nama folder `Dog Vision` mengandung spasi.
- Nama folder utama Drive bisa tampil sebagai **`MyDrive`** atau **`My Drive`**. Periksa nama yang muncul di panel **Files**, lalu sesuaikan path-nya.
:::

### Menyalin Path

Agar tidak salah ketik:

1. Buka panel **Files**.
2. Klik kanan file `.zip`.
3. Pilih **Copy path**.
4. Tempel path tersebut ke dalam perintah.

Path hasil salinan biasanya diawali `/content/`:

```text
/content/drive/MyDrive/Dog Vision/dog-breed-identification.zip
```

Direktori kerja bawaan Colab adalah `/content`. Karena itu, selama direktori kerja belum diubah, kedua penulisan berikut mengarah ke lokasi yang sama:

| Jenis Path | Contoh Awalan |
| --- | --- |
| **Absolut** | `/content/drive/MyDrive/...` |
| **Relatif** | `drive/MyDrive/...` |

## Menunggu Proses Ekstraksi

Setelah perintah dijalankan, akan muncul **output yang sangat panjang**, karena ada ribuan gambar yang diekstrak. Proses ini bisa memakan waktu beberapa menit, atau lebih lama karena file ditulis ke Google Drive.

:::caution
**Tunggu sampai cell selesai dijalankan** sebelum menggunakan datanya. Jika diproses terlalu cepat, jumlah file bisa lebih sedikit daripada yang seharusnya, dan hal ini dapat menimbulkan berbagai error pada tahap berikutnya.
:::

Daftar file di panel **Files** mungkin terlambat diperbarui. Gunakan output cell untuk memantau prosesnya.

:::note
Perintah ini cukup dijalankan **satu kali**, karena hasilnya tersimpan di Google Drive. Jika dijalankan lagi, `unzip` akan bertanya apakah file lama ingin ditimpa.
:::

## Memeriksa Kelengkapan Data

Setelah ekstraksi selesai, kita bisa membandingkan jumlah gambar training dengan jumlah ID di `labels.csv`:

```python
import os
import pandas as pd

folder = "drive/MyDrive/Dog Vision"

labels = pd.read_csv(f"{folder}/labels.csv")
gambar_train = os.listdir(f"{folder}/train")

print("ID unik di labels.csv :", labels["id"].nunique())
print("Gambar di folder train:", len(gambar_train))
```

Output:

```text
ID unik di labels.csv : 10222
Gambar di folder train: 10222
```

Kedua angka tersebut seharusnya menunjukkan **10.222**. Jika jumlah gambar lebih sedikit, pastikan unggahan dan ekstraksi sudah selesai. Google Drive juga mungkin memerlukan waktu untuk menampilkan semua file.

## Checklist

- [ ] Unggahan file `.zip` sudah selesai.
- [ ] Path file sudah sesuai dengan folder di Drive.
- [ ] Cell `unzip` sudah selesai dijalankan.
- [ ] Folder `train/`, `test/`, serta kedua file CSV sudah ada.
- [ ] Jumlah gambar training sesuai dengan jumlah ID di `labels.csv`.

## Ringkasan

- Pastikan file sudah terunggah **sepenuhnya** sebelum diekstrak.
- Tanda **`!`** digunakan untuk menjalankan perintah *command line* di notebook.
- **`unzip`** mengekstrak file, dan **`-d`** menentukan folder tujuannya.
- Gunakan **tanda kutip** untuk path yang mengandung spasi.
- **Tunggu ekstraksi selesai**, lalu periksa kelengkapan data.

## Referensi

- [Kaggle: Data Dog Breed Identification](https://www.kaggle.com/c/dog-breed-identification/data)
- [Notebook contoh: memuat data eksternal](https://colab.research.google.com/notebooks/io.ipynb)
