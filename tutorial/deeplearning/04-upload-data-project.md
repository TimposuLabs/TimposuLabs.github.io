---
sidebar_position: 5
title: "Mengunggah Data Project"
---

Tanpa data, tidak ada project Machine Learning. Sekarang kita akan memasukkan file `.zip` yang sudah diunduh dari Kaggle ke **Google Drive**, lalu menghubungkannya dengan notebook Google Colab.

:::tip
Sebelum lanjut, luangkan 5 sampai 10 menit untuk membaca [**Colaboratory FAQ**](https://research.google.com/colaboratory/faq.html). Banyak kendala umum bisa terjawab di sana, tanpa harus menghabiskan berjam-jam untuk menebak penyebabnya.
:::

## Mengapa Menggunakan Google Drive?

Seperti dibahas pada materi sebelumnya, file di penyimpanan sementara runtime bisa **hilang**. **Google Drive** adalah penyimpanan cloud yang tersedia melalui akun Google, dan file di dalamnya **tetap tersimpan** walaupun runtime terputus.

| Dulu (Jupyter lokal) | Sekarang (Colab) |
| --- | --- |
| Data ada di komputer sendiri | Data ada di Google Drive |
| Notebook ada di komputer sendiri | Notebook tersimpan di Google Drive |

```mermaid
flowchart LR
    A[File zip<br/>di komputer] -->|upload| B[Google Drive<br/>folder Dog Vision]
    B <-->|mount| C[Notebook<br/>Google Colab]
```

## Langkah 1: Menyiapkan Notebook

1. Ubah nama notebook menjadi **Dog Vision**, misalnya `dog-vision.ipynb`.
2. Hapus cell percobaan yang sudah tidak diperlukan.

## Langkah 2: Mount Google Drive

**Mount Drive** berarti menghubungkan Google Drive ke notebook, sehingga file di Drive dapat diakses dari Colab.

1. Buka panel **Files** (ikon folder) di sisi kiri.
2. Klik tombol **Mount Drive**.
3. Pilih akun Google, lalu berikan izin akses jika diminta.
4. Tunggu proses mounting sampai selesai.

Setelah berhasil, folder Google Drive muncul di panel **Files**.

Mounting juga bisa dilakukan lewat kode. Jika tombol tadi menambahkan cell berisi kode ini, jalankan cell tersebut:

```python
from google.colab import drive
drive.mount('/content/drive')
```

:::caution
Setelah Drive di-mount, kode di dalam notebook dapat **membaca dan mengubah file** di Google Drive Anda. Berikan izin hanya pada notebook yang Anda percaya, dan periksa kodenya sebelum dijalankan.
:::

:::info
Notebook Colab biasanya disimpan di folder **Colab Notebooks** pada Google Drive.
:::

## Langkah 3: Membuat Folder Project

1. Buka folder utama Drive (**MyDrive**).
2. Buat folder baru.
3. Beri nama **Dog Vision**.

Folder baru mungkin perlu beberapa saat sebelum muncul. Gunakan tombol **Refresh** jika belum terlihat.

:::note
Perhatikan penulisan nama folder, termasuk **spasi** dan **huruf besar atau kecil**. Nama ini akan menjadi bagian dari *path* file di dalam kode.
:::

## Langkah 4: Mengunggah Data ke Folder Drive

### Cara yang Tepat

1. Di panel **Files**, cari folder **Dog Vision** di dalam Drive.
2. **Klik kanan** folder tersebut.
3. Pilih **Upload**.
4. Pilih file `dog-breed-identification.zip`, biasanya ada di folder **Downloads**.

Dengan cara ini, file masuk ke **Google Drive**.

### Cara Alternatif

File juga bisa diunggah langsung melalui [drive.google.com](https://drive.google.com/):

1. Buka folder **Dog Vision**.
2. Tarik (*drag and drop*) file `.zip` ke folder tersebut.

### Kesalahan yang Perlu Dihindari

:::caution
Jangan sembarangan menarik file ke **panel Files** di Colab. Jika file tidak masuk ke folder di dalam Drive, file tersebut disimpan di **runtime** dan akan hilang saat runtime diganti.
:::

Biasanya Colab menampilkan peringatan seperti **"Reminder, uploaded files will get deleted when this runtime is recycled"**. Jika peringatan ini muncul, periksa kembali **lokasi tujuan** unggahan Anda.

| Tujuan Unggahan | Setelah Runtime Diganti |
| --- | --- |
| Penyimpanan runtime | File **hilang** |
| Folder di Google Drive | File **tetap ada** |

## Langkah 5: Tunggu Sampai Selesai

Ukuran file datanya sekitar **724 MB**, sehingga proses unggah bisa memakan waktu cukup lama, tergantung kecepatan internet.

:::caution
**Jangan membuka atau mengekstrak file `.zip` sebelum unggahan selesai 100%.** File yang belum lengkap tidak bisa digunakan dengan benar.
:::

Pastikan juga kapasitas Google Drive Anda mencukupi. Setelah diekstrak, data akan membutuhkan **ruang tambahan** di luar file `.zip` itu sendiri.

File tersebut masih terkompresi, jadi perlu **diekstrak** (*unzip*) sebelum datanya dapat digunakan. Langkah ini akan dilakukan pada materi selanjutnya.

## Checklist

- [ ] Notebook sudah diberi nama **Dog Vision**.
- [ ] Google Drive sudah di-**mount**.
- [ ] Folder **Dog Vision** sudah dibuat di Drive.
- [ ] File `dog-breed-identification.zip` sudah diunggah ke folder tersebut.
- [ ] Unggahan sudah **selesai** dan file terlihat di Google Drive.

## Ringkasan

- **Google Drive** digunakan untuk menyimpan data project secara permanen.
- **Mount Drive** menghubungkan Google Drive ke notebook Colab.
- Pastikan file diunggah ke **folder di Drive**, bukan ke penyimpanan runtime.
- **Tunggu unggahan selesai** sebelum menggunakan file.
- File `.zip` perlu diekstrak sebelum datanya diproses.

## Referensi

- [Colaboratory FAQ](https://research.google.com/colaboratory/faq.html)
- [Notebook contoh: memuat data eksternal](https://colab.research.google.com/notebooks/io.ipynb)
- [Google Drive](https://drive.google.com/)
- Rangkuman ini disusun dari catatan belajar kursus *Complete A.I. & Machine Learning, Data Science Bootcamp* (Udemy).
