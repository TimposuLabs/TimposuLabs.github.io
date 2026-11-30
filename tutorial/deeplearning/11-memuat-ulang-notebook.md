---
sidebar_position: 12
title: "Opsional: Memuat Ulang Notebook Colab"
---

:::tip Materi ini opsional
Materi ini memberi **gambaran ke depan**: apa yang dilakukan jika runtime terputus saat project **sudah berjalan jauh**. Beberapa istilah di sini, seperti *data batch*, *early stopping*, dan menyimpan model, baru akan dipelajari pada materi selanjutnya. Tidak masalah jika belum dipahami sekarang.
:::

## Pesan "Runtime Disconnected"

Setelah notebook lama ditinggalkan, misalnya saat beristirahat, bisa muncul pesan seperti ini:

```text
Runtime disconnected
The connection to the runtime has timed out.
```

Klik **Reconnect** untuk terhubung kembali, lalu tunggu sampai prosesnya selesai.

:::info
Beristirahat saat belajar itu **penting**. Runtime yang terputus bukan alasan untuk tidak beristirahat. Yang penting adalah tahu cara memulihkan pekerjaannya.
:::

## Kode Ada, tetapi Variabelnya Hilang

Jika kita terhubung ke **runtime baru**, kode di notebook masih terlihat, bahkan output lamanya pun bisa masih tampil. Namun, **isi memorinya sudah kosong**.

Misalnya, pada tahap lanjut project ini:

| Variabel | Isinya |
| --- | --- |
| `X` | Daftar **nama file** (path) gambar training |
| `y` | **Label** untuk setiap gambar |

Jika cell yang memakai variabel tersebut langsung dijalankan, akan muncul error:

```text
NameError: name 'X' is not defined
```

Output lama yang masih terlihat **bukan berarti** variabelnya masih tersedia.

## Menjalankan Ulang dari Atas

Kembali ke **bagian paling atas** notebook, lalu jalankan cell secara berurutan. Tidak semua cell harus dijalankan.

```mermaid
flowchart TD
    A[Reconnect] --> B[Mount Google Drive]
    B --> C[Import TensorFlow<br/>dan TensorFlow Hub]
    C --> D[Periksa GPU]
    D --> E[Muat labels.csv dan<br/>buat ulang variabel]
    E --> F[Definisikan ulang<br/>fungsi yang diperlukan]
    F --> G[Muat model yang tersimpan]
```

:::note
Setiap kali menggunakan runtime baru, mengakses Google Drive bisa terasa **lebih lama** pada awalnya.
:::

### Apa yang Perlu dan Tidak Perlu Dijalankan?

| Perlu Dijalankan | Bisa Dilewati (jika tidak dibutuhkan) |
| --- | --- |
| Import library | Menampilkan contoh gambar |
| Pemeriksaan GPU | Visualisasi *data batch* |
| Memuat `labels.csv` | Training ulang model yang sudah disimpan |
| Membuat variabel seperti nama file, `X`, dan `y` | TensorBoard |
| **Fungsi-fungsi** yang akan dipakai | Prediksi dan grafik lama |
| Fungsi menyimpan dan memuat model | |

Cell yang ingin dilewati bisa dijadikan **komentar**.

:::caution
Cell sering **saling bergantung**. Jika sebuah cell dilewati lalu muncul `NameError`, cari cell yang membuat variabel atau fungsi tersebut, lalu jalankan.
:::

## Pilihan "Run All"

Semua cell bisa dijalankan sekaligus lewat menu **Runtime**, lalu **Run all**. Namun, hati-hati: semua cell akan ikut dijalankan, **termasuk training** yang bisa memakan waktu lama.

Menjalankan cell satu per satu juga membantu kita memahami **apa yang sebenarnya dibutuhkan**.

Jika muncul **warning**, baca isinya. Peringatan tidak selalu menghentikan program, tetapi jangan langsung diabaikan.

## Memuat Model yang Sudah Disimpan

Karena model sudah **disimpan ke Google Drive** (di contoh video, di folder `models` di dalam **Dog Vision**), kita **tidak perlu melatihnya lagi**. Cukup muat kembali modelnya.

Setelah dimuat, **evaluasi** model pada data validasi untuk memastikan hasilnya **sama** dengan hasil sebelum disimpan. Pada contoh video, model yang dilatih dengan 1.000 gambar menunjukkan akurasi sekitar **63%**, baik untuk model asli maupun model yang dimuat ulang.

:::caution
Model yang **belum disimpan** ke tempat permanen akan **hilang** bersama runtime. Karena itu, simpan model setelah training selesai. Muat hanya file model yang **Anda percaya**.
:::

## Tips: Gabungkan Langkah Persiapan dalam Fungsi

Seiring bertambahnya pengalaman, langkah yang sering diulang bisa dijadikan **fungsi** atau dikumpulkan dalam satu cell, sehingga pemulihan lebih cepat.

Contoh untuk langkah yang sudah kita pelajari:

```python
def siapkan_workspace():
    """Mount Google Drive dan periksa versi library serta GPU."""
    from google.colab import drive
    drive.mount("/content/drive")

    print("Versi TensorFlow    :", tf.__version__)
    print("Versi TensorFlow Hub:", hub.__version__)
    print("GPU tersedia        :", bool(tf.config.list_physical_devices("GPU")))

import tensorflow as tf
import tensorflow_hub as hub

siapkan_workspace()
```

## Checklist Pemulihan

- [ ] Klik **Reconnect**.
- [ ] Mount Google Drive.
- [ ] Jalankan cell import.
- [ ] Pastikan **GPU** tersedia.
- [ ] Buat ulang data dan variabel yang diperlukan.
- [ ] Jalankan ulang definisi fungsi.
- [ ] Muat model yang tersimpan, jika sudah ada.

## Ringkasan

- Pada runtime baru, **variabel dan fungsi di memori hilang**, walaupun kodenya masih ada.
- Jalankan ulang cell yang diperlukan **secara berurutan**.
- Model yang **sudah disimpan** bisa dimuat kembali tanpa training ulang.
- Mengumpulkan langkah persiapan dalam **fungsi** mempercepat pemulihan.

## Referensi

- [Colaboratory FAQ](https://research.google.com/colaboratory/faq.html)
- Rangkuman ini disusun dari catatan belajar kursus *Complete A.I. & Machine Learning, Data Science Bootcamp* (Udemy).
