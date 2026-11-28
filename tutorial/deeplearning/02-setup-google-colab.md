---
sidebar_position: 3
title: "Setup Google Colab"
---

Pada materi sebelumnya kita sudah mengenal TensorFlow dan Deep Learning. Sekarang kita mulai menyiapkan **workspace** untuk project klasifikasi ras anjing menggunakan **Transfer Learning** dan **TensorFlow 2**.

Project ini bernama **Dog Vision**, yaitu project **multiclass classification** secara *end-to-end*.

:::tip
Cara terbaik untuk belajar adalah dengan **praktik langsung**. Anda tidak perlu menghafal semua kode. Yang lebih penting adalah memahami **prinsip** di balik setiap langkahnya.
:::

## Mengingat Kembali Prinsip Memilih Model

Saat memulai sebuah project, pertanyaan pertama yang perlu dijawab adalah: **data apa yang kita miliki?**

```mermaid
flowchart TD
    A{Jenis data?} -->|Terstruktur| B[Model untuk data terstruktur<br/>contoh: Random Forest]
    A -->|Tidak terstruktur| C[Deep Learning atau<br/>Transfer Learning]
    B --> D[Data diubah menjadi angka]
    C --> E[Data diubah menjadi tensor]
```

Prinsipnya:

- Model Machine Learning **tidak bisa memproses gambar secara langsung**. Gambar harus diubah menjadi angka terlebih dahulu.
- Hal ini tetap berlaku saat menggunakan **Transfer Learning**.
- Di TensorFlow, angka tersebut disimpan dalam bentuk **tensor**.

Karena data project ini berupa gambar (**tidak terstruktur**), kita akan menggunakan **TensorFlow** dan model dari **TensorFlow Hub**.

## Workspace: Lokal vs Google Colab

Pada project-project sebelumnya, kita menyiapkan lingkungan kerja di komputer sendiri:

```mermaid
flowchart LR
    A[Komputer] --> B[Install<br/>Miniconda]
    B --> C[Folder project<br/>dan data]
    C --> D[Environment<br/>dan library]
    D --> E[Jupyter<br/>Notebook]
```

Dengan **Google Colab**, sebagian besar langkah tersebut sudah disiapkan.

**Google Colab** adalah layanan notebook yang tampilan dan cara pakainya mirip **Jupyter Notebook**, tetapi berjalan di **server Google** dan diakses melalui browser.

| Aspek | Jupyter Notebook Lokal | Google Colab |
| --- | --- | --- |
| **Lokasi eksekusi** | Komputer sendiri | Server Google |
| **Instalasi** | Disiapkan sendiri | Langsung dipakai dari browser |
| **Library populer** | Diinstal sendiri | Banyak yang sudah tersedia |
| **GPU** | Tergantung hardware komputer | Tersedia GPU gratis dengan batasan |
| **Akun** | Tidak diperlukan | Perlu akun Google |

### Mengapa Tidak Menggunakan Colab Sejak Awal?

Colab sangat cocok untuk project seperti yang akan kita kerjakan. Namun, **tidak semua project bisa menggunakan Colab**. Karena itu, kemampuan menyiapkan environment sendiri tetap penting.

Alasan utama kita memakai Colab sekarang adalah akses ke **GPU (Graphics Processing Unit)**, yang sangat membantu mempercepat komputasi Deep Learning.

:::info
Membuat notebook baru **tidak otomatis mengaktifkan GPU**. GPU perlu dipilih melalui pengaturan runtime, yang akan dibahas pada materi selanjutnya. Ketersediaan GPU gratis juga bergantung pada batas pemakaian dari Google.
:::

## Mengenal Data Project

Data diambil dari kompetisi Kaggle [**Dog Breed Identification**](https://www.kaggle.com/c/dog-breed-identification). Tujuannya adalah menentukan **ras anjing** dari sebuah gambar.

Data dapat dilihat di halaman [Data](https://www.kaggle.com/c/dog-breed-identification/data). Isinya antara lain:

| Data | Fungsi |
| --- | --- |
| `train/` | Gambar untuk melatih model |
| `test/` | Gambar untuk diprediksi oleh model |
| `labels.csv` | Daftar ras anjing untuk setiap gambar di data training |
| `sample_submission.csv` | Contoh format file untuk dikirim ke Kaggle |

### Mengunduh Data

1. **Login** ke akun Kaggle.
2. Buka halaman kompetisi, lalu setujui aturan kompetisi jika diminta.
3. Buka tab **Data**.
4. Klik **Download All**.
5. Tunggu sampai file `.zip` selesai diunduh. Lamanya tergantung kecepatan internet.

:::note
Data juga bisa diunduh langsung dari Colab menggunakan **Kaggle API**. Pada materi ini kita memilih unduh manual, karena alur yang sama dapat dipakai untuk **dataset milik sendiri** yang tidak tersedia di Kaggle.
:::

:::caution
Jika menggunakan Kaggle API, simpan token API dengan aman. Jangan menaruhnya di notebook yang akan dibagikan atau di repository Git.
:::

## Memuat Data Eksternal ke Colab

Machine Learning selalu membutuhkan data yang siap diolah. Jadi, kita perlu tahu cara membawa data ke dalam Colab.

Google menyediakan notebook contoh [**External data: Local Files, Drive, Sheets, and Cloud Storage**](https://colab.research.google.com/notebooks/io.ipynb), yang menjelaskan cara memuat data dari:

- file di komputer (*local files*),
- Google Drive,
- Google Sheets,
- Google Cloud Storage.

Cara yang digunakan untuk project ini akan dipraktikkan pada materi berikutnya.

## Membuat Notebook Baru

1. Buka [colab.research.google.com](https://colab.research.google.com/).
2. Login menggunakan **akun Google**.
3. Pilih menu **File**, lalu **New notebook**.
4. Ubah nama notebook, misalnya menjadi `dog-vision.ipynb`.

### Mencoba Code Cell

Tulis kode berikut, lalu tekan `Shift + Enter` untuk menjalankannya:

```python
import pandas as pd
```

Lakukan hal yang sama untuk NumPy:

```python
import numpy as np
```

### Mencoba Text Cell

Klik tombol **+ Text** untuk menambahkan cell berisi **Markdown**, misalnya:

```markdown
# Dog Vision
Ini adalah notebook Google Colab pertama saya.
```

Tekan `Shift + Enter` untuk menampilkan hasilnya.

Konsep dasarnya sama dengan Jupyter Notebook. Namun, ada beberapa **perbedaan kecil** yang akan dibahas pada materi berikutnya.

## Latihan

- [ ] Unduh data **Dog Breed Identification** dari Kaggle.
- [ ] Buat notebook baru di Google Colab.
- [ ] Jalankan import `pandas` dan `numpy`.
- [ ] Tambahkan satu text cell berisi judul project.

## Ringkasan

- Pilih model berdasarkan **jenis data**. Untuk gambar, kita menggunakan **Deep Learning** atau **Transfer Learning**.
- Data harus diubah menjadi angka, atau **tensor** di TensorFlow.
- **Google Colab** adalah notebook mirip Jupyter yang berjalan di server Google.
- Colab menyediakan akses ke **GPU**, tetapi perlu diaktifkan terlebih dahulu.
- Data project berasal dari kompetisi Kaggle **Dog Breed Identification**.

## Referensi

- [Google Colab](https://colab.research.google.com/)
- [Notebook contoh: memuat data eksternal](https://colab.research.google.com/notebooks/io.ipynb)
- [Kaggle: Dog Breed Identification](https://www.kaggle.com/c/dog-breed-identification)
- [Dokumentasi Kaggle API](https://www.kaggle.com/docs/api)
- Rangkuman ini disusun dari catatan belajar kursus *Complete A.I. & Machine Learning, Data Science Bootcamp* (Udemy).
