---
sidebar_position: 14
title: "Menyiapkan Gambar"
---

Pada materi sebelumnya, `labels.csv` sudah dimuat ke DataFrame `labels_csv`. Isinya **id gambar** (nama file) dan **ras**-nya. Kita juga sudah melihat bahwa median jumlah gambar per ras sekitar **82**.

Bagian dari **eksplorasi data** adalah melihat datanya secara langsung. Jadi, sekarang kita akan:

1. menampilkan gambar di notebook,
2. membuat daftar **path** semua gambar training,
3. **memverifikasi** bahwa daftar tersebut sesuai dengan file yang ada.

## Menampilkan Satu Gambar

Walaupun kita bekerja di Google Colab, di balik layar yang digunakan tetap konsep **Jupyter Notebook**. Karena itu, kita bisa memakai `Image` dari **IPython**.

Ambil salah satu `id` dari data label:

```python
# Menampilkan satu gambar
from IPython.display import Image

contoh_id = labels_csv["id"][0]
Image(f"drive/MyDrive/Dog Vision/train/{contoh_id}.jpg")
```

:::note
Kolom `id` hanya berisi nama **tanpa ekstensi**. Nama file aslinya diakhiri **`.jpg`**, sehingga ekstensi tersebut harus ditambahkan.
:::

![Foto anjing pertama dari data training](/img/deeplearning/contoh-gambar-training.jpg)

Fungsi ini berguna untuk **memeriksa gambar** yang sedang diolah. Cara lainnya adalah menggunakan `imshow()` dari **Matplotlib**, yang akan digunakan nanti.

### Melihat Docstring di Colab

Letakkan kursor di dalam tanda kurung fungsi, lalu gunakan shortcut untuk melihat **docstring**:

| Sistem Operasi | Shortcut |
| --- | --- |
| **Windows/Linux** | `Ctrl + Shift + Space` |
| **macOS** | `Cmd + Shift + Space` |

Di macOS, shortcut ini bisa bentrok dengan shortcut sistem, misalnya yang membuka Siri.

## Mendapatkan Gambar dan Labelnya

Agar tidak mengetik path satu per satu, kita buat **daftar path** untuk semua gambar. Tambahkan heading di notebook:

```markdown
## Mendapatkan Gambar dan Labelnya

Membuat daftar path semua file gambar.
```

### Mulai dari yang Kecil

Kita gunakan **list comprehension** untuk mengambil semua nilai dari kolom `id`:

```python
filenames = [fname for fname in labels_csv["id"]]

# Periksa 10 data pertama
filenames[:10]
```

Contoh output:

```text
['<id-1>', '<id-2>', '<id-3>', ..., '<id-10>']
```

Hasilnya baru berupa **id**, belum path lengkap.

:::tip
Bangun kode secara **bertahap** dan periksa hasilnya di setiap langkah. Gunakan irisan `[:10]` agar output tidak terlalu panjang.
:::

### Membuat Path Lengkap

Tambahkan lokasi folder di depan dan ekstensi `.jpg` di belakang:

```python
# Membuat path dari id gambar
filenames = [
    "drive/MyDrive/Dog Vision/train/" + fname + ".jpg"
    for fname in labels_csv["id"]
]

filenames[:10]
```

Contoh output:

```text
['drive/MyDrive/Dog Vision/train/<id-1>.jpg',
 'drive/MyDrive/Dog Vision/train/<id-2>.jpg',
 ...
 'drive/MyDrive/Dog Vision/train/<id-10>.jpg']
```

| Bagian Path | Contoh |
| --- | --- |
| Folder gambar training | `drive/MyDrive/Dog Vision/train/` |
| Id dari `labels.csv` | `<id>` |
| Ekstensi file | `.jpg` |

Urutan `filenames` **sama** dengan urutan baris di `labels_csv`. Jadi, `filenames[0]` berpasangan dengan `labels_csv["breed"][0]`.

## Memverifikasi Jumlah File

Data sudah melalui beberapa tahap: **diunduh** dari Kaggle, **diunggah** ke Google Drive, lalu **diekstrak**. Kita perlu memastikan jumlah path sama dengan jumlah file di folder `train`.

:::info
Sebagian besar pekerjaan Machine Learning adalah **menyiapkan data** ke bentuk yang sesuai. Memeriksa data **sejak awal** lebih murah daripada baru menemukan masalah setelah banyak langkah dikerjakan.
:::

Fungsi `os.listdir()` menghasilkan daftar isi sebuah folder:

```python
import os

isi_folder = os.listdir("drive/MyDrive/Dog Vision/train/")

# Periksa apakah jumlah path sama dengan jumlah file
if len(isi_folder) == len(filenames):
    print("Jumlah path sesuai dengan jumlah file. Lanjutkan!")
else:
    print("Jumlah path tidak sesuai dengan jumlah file. Periksa folder tujuan.")
```

Output:

```text
Jumlah path sesuai dengan jumlah file. Lanjutkan!
```

:::caution
- `import os` harus dijalankan **sebelum** `os` digunakan. Jika belum, akan muncul `NameError: name 'os' is not defined`.
- Pastikan path mengarah ke **folder yang benar**. Folder lain bisa saja juga memiliki subfolder bernama `train`.
:::

### Pemeriksaan yang Lebih Teliti

Jumlah yang sama belum tentu berarti **nama filenya cocok**. Kita bisa membandingkan namanya:

```python
nama_di_folder = set(isi_folder)
nama_dari_label = set(labels_csv["id"] + ".jpg")

print("Tidak ada di folder:", len(nama_dari_label - nama_di_folder))
print("Tidak ada di label :", len(nama_di_folder - nama_dari_label))
```

Output:

```text
Tidak ada di folder: 0
Tidak ada di label : 0
```

Jika data lengkap, kedua hasilnya adalah **0**.

## Jika Google Drive Lambat

### Google Drive Timeout

Anda mungkin melihat pesan **"A Google Drive timeout has occurred"**. Menurut penjelasan Colab, hal ini bisa terjadi jika sebuah folder, termasuk folder utama Drive, berisi **terlalu banyak file**.

- Masalah ini sering **pulih sendiri**. Coba jalankan kembali cell-nya.
- Klik **More info** untuk melihat saran perbaikan.
- Jika perlu, rapikan file ke dalam subfolder.
- Jika masih buntu, cari pesan tersebut atau **bertanya** kepada komunitas.

### Cell Terlalu Lama Berjalan

Membaca folder berisi ribuan file di Drive bisa memakan waktu. Jika cell tampak tidak selesai-selesai:

1. **Periksa path-nya**, pastikan bukan folder yang salah.
2. Hentikan cell dengan tombol **stop**.
3. Jika cell tidak merespons, buka menu **Runtime** lalu **Restart session**.

## Pemeriksaan Terakhir

Tampilkan gambar langsung dari daftar path, misalnya pada **indeks 9000**:

```python
Image(filenames[9000])
```

Lalu cocokkan dengan labelnya:

```python
labels_csv["breed"][9000]
```

Contoh output:

```text
'tibetan_mastiff'
```

Pada contoh ini, gambar tersebut adalah **Tibetan Mastiff**.

:::note
Indeks Python dimulai dari **0**, jadi indeks `9000` adalah data ke-9001.
:::

## Langkah Selanjutnya

**Path gambar** sudah siap. Sekarang giliran **label**, yang masih berupa teks nama ras. Pada materi berikutnya, label akan diubah ke format yang bisa digunakan model.

```mermaid
flowchart LR
    A[labels.csv ✅] --> B[Path gambar ✅]
    B --> C[Label menjadi angka]
    C --> D[Tensor]
```

## Checklist

- [ ] Satu gambar berhasil ditampilkan.
- [ ] Daftar `filenames` berisi path lengkap dengan ekstensi `.jpg`.
- [ ] Jumlah path sama dengan jumlah file di folder `train`.
- [ ] Gambar dan label pada indeks yang sama sudah dicocokkan.

## Ringkasan

- `IPython.display.Image` digunakan untuk **menampilkan gambar** di notebook.
- **List comprehension** mempermudah pembuatan daftar path.
- `os.listdir()` digunakan untuk membaca **isi folder**.
- **Verifikasi data** sebelum melanjutkan ke tahap berikutnya.
- Langkah berikutnya adalah menyiapkan **label**.

## Referensi

- [Dokumentasi Python: os.listdir](https://docs.python.org/3/library/os.html#os.listdir)
- [Dokumentasi IPython: display](https://ipython.readthedocs.io/en/stable/api/generated/IPython.display.html)
- [Colaboratory FAQ](https://research.google.com/colaboratory/faq.html)
