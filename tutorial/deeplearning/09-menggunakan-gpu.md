---
sidebar_position: 10
title: "Menggunakan GPU"
---

Kita masih berada di tahap **menyiapkan workspace**. TensorFlow 2.x sudah bisa digunakan. Sekarang kita akan memastikan **TensorFlow Hub** tersedia dan **GPU** aktif.

```markdown
## Menyiapkan Workspace

* Import TensorFlow 2.x ✅
* Import TensorFlow Hub
* Memastikan GPU tersedia
```

:::tip
Memberi tanda ✅ pada tugas yang sudah selesai membantu kita melacak progres di dalam notebook.
:::

## Mengapa Perlu GPU?

Neural network umumnya membutuhkan **komputasi jauh lebih besar** daripada model Machine Learning tradisional seperti **Random Forest** yang pernah kita gunakan. Apalagi data kita kali ini jauh lebih besar:

| | Project Sebelumnya | Project Dog Vision |
| --- | --- | --- |
| **Jenis data** | Terstruktur | Gambar (tidak terstruktur) |
| **Ukuran data** | Kilobyte hingga beberapa megabyte | Mendekati 1 gigabyte |
| **Jumlah contoh** | Relatif kecil | Lebih dari 10.000 gambar training |

Pada data tidak terstruktur, pola yang harus dipelajari biasanya juga jauh lebih rumit. Dengan GPU, training jauh lebih cepat. Meski begitu, training pada project ini **tetap bisa memakan waktu cukup lama**. Instruktur kursus memperkirakan sekitar setengah jam.

:::info
Akses yang lebih mudah ke **GPU** adalah salah satu pendorong utama pesatnya perkembangan Deep Learning.
:::

## Import TensorFlow Hub

**TensorFlow Hub** adalah tempat kita **memilih model** untuk project ini. TensorFlow sendiri digunakan untuk **membangun pipeline** dan mengubah data menjadi **tensor**.

TensorFlow Hub sudah terpasang di Colab, sehingga kita tinggal meng-import-nya:

```python
# Import tools yang diperlukan
import tensorflow as tf
import tensorflow_hub as hub

print("Versi TensorFlow:", tf.__version__)
print("Versi TensorFlow Hub:", hub.__version__)
```

Tools lain akan di-import saat dibutuhkan. Dua library ini diletakkan di bagian atas karena merupakan **tools utama** project ini.

:::note
Sebagai latihan, cari tahu lebih lanjut: **apa itu TensorFlow Hub?**
:::

## Memeriksa Ketersediaan GPU

TensorFlow memungkinkan kita menulis kode **Python** yang komputasinya dijalankan di **GPU**. Di balik layar, TensorFlow memakai library lain untuk menjalankan operasi numerik tersebut di GPU.

Jalankan kode berikut:

```python
# Periksa ketersediaan GPU
gpu = tf.config.list_physical_devices("GPU")

if gpu:
    print("GPU tersedia ✅")
else:
    print("GPU tidak tersedia 😞")
```

### Penjelasan Kode

| Bagian | Arti |
| --- | --- |
| `tf.config` | Pengaturan konfigurasi TensorFlow |
| `list_physical_devices()` | Menampilkan daftar **perangkat fisik** yang bisa digunakan TensorFlow |
| `"GPU"` | Hanya mencari perangkat jenis GPU |

Jika tidak ada GPU, hasilnya berupa **list kosong** `[]`. Di Python, list kosong dianggap `False`.

Jika runtime Anda belum menggunakan GPU, hasilnya adalah **"GPU tidak tersedia"**. Kita perlu mengaktifkannya terlebih dahulu.

## Mengaktifkan GPU di Colab

1. Buka menu **Runtime**.
2. Pilih **Change runtime type**.
3. Pastikan runtime menggunakan **Python 3**.
4. Pada **Hardware accelerator**, pilih opsi **GPU**. Pada tampilan Colab yang lebih baru, namanya bisa spesifik, misalnya **T4 GPU**.
5. Klik **Save**.

### Pilihan Hardware Accelerator

| Pilihan | Keterangan |
| --- | --- |
| **CPU** | Prosesor biasa, tanpa akselerator |
| **GPU** | Akselerator yang kita gunakan untuk project ini |
| **TPU** | Akselerator buatan Google, tetapi memerlukan penyiapan kode tambahan |

Jenis GPU yang disediakan Colab **bisa berbeda-beda** dan berubah dari waktu ke waktu. Saat video direkam, contohnya adalah GPU **NVIDIA** seperti **T4**, **P4**, dan **P100**.

:::caution
Mengganti jenis runtime akan memberikan **runtime baru**. Variabel di memori, import, dan file di penyimpanan sementara akan **hilang**. File di Google Drive tetap aman, tetapi Drive mungkin perlu **di-mount** kembali.
:::

## Jalankan Ulang Setelah Mengganti Runtime

1. Pastikan Google Drive sudah ter-**mount** kembali.
2. Jalankan lagi cell **import**.
3. Jalankan lagi cell **pemeriksaan GPU**.

Sekarang hasilnya seharusnya:

```text
GPU tersedia ✅
```

:::note
Di video, instruktur juga menjalankan ulang trik `%tensorflow_version` karena versi bawaan Colab saat itu masih 1.x. Jika Colab Anda sudah menggunakan TensorFlow 2.x, langkah tersebut tidak diperlukan.
:::

### Melihat Detail GPU

Untuk mengetahui jenis GPU yang Anda dapatkan, jalankan:

```python
!nvidia-smi
```

## Jika GPU Tidak Tersedia

- Periksa kembali pilihan di **Change runtime type**, dan pastikan sudah disimpan.
- Jalankan ulang cell import dan pemeriksaan GPU.
- Colab gratis memiliki **batas pemakaian**, sehingga GPU tidak selalu tersedia. Coba lagi beberapa waktu kemudian.

:::tip
GPU gratis memiliki batas. Jika sedang tidak membutuhkannya, **putuskan runtime** setelah selesai bekerja.
:::

## Kembali ke Workflow

Workspace sudah siap. Anggap persiapan ini sebagai **langkah 0** dari workflow TensorFlow.

```mermaid
flowchart LR
    A[0. Siapkan<br/>workspace ✅] --> B[1. Siapkan data<br/>ubah menjadi tensor]
    B --> C[2. Pilih model]
    C --> D[Latih, prediksi,<br/>dan evaluasi]
```

Tahap berikutnya adalah mulai **menyiapkan data** hingga bisa diubah menjadi **tensor**.

## Checklist

- [ ] TensorFlow versi 2.x sudah di-import.
- [ ] TensorFlow Hub sudah di-import.
- [ ] Hardware accelerator sudah diatur ke **GPU**.
- [ ] Pemeriksaan menunjukkan **GPU tersedia**.

## Ringkasan

- Training neural network membutuhkan komputasi besar, sehingga **GPU** sangat membantu.
- **TensorFlow Hub** digunakan untuk memilih model.
- `tf.config.list_physical_devices("GPU")` memeriksa ketersediaan GPU.
- GPU diaktifkan melalui **Runtime**, lalu **Change runtime type**.
- Setelah runtime diganti, jalankan kembali cell yang diperlukan.

## Referensi

- [TensorFlow: Menggunakan GPU](https://www.tensorflow.org/guide/gpu)
- [TensorFlow Hub](https://www.tensorflow.org/hub)
- [Colaboratory FAQ](https://research.google.com/colaboratory/faq.html)
- Rangkuman ini disusun dari catatan belajar kursus *Complete A.I. & Machine Learning, Data Science Bootcamp* (Udemy).
