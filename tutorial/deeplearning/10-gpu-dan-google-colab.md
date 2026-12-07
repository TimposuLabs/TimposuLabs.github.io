---
sidebar_position: 11
title: "Opsional: GPU dan Google Colab"
---

:::tip Materi ini opsional
Jika ingin langsung melanjutkan ke **persiapan data**, materi ini bisa dilewati. Di sini kita melihat seberapa besar **percepatan** yang bisa diberikan GPU.
:::

Pada materi sebelumnya, kita sudah memastikan runtime notebook di server Google menggunakan **GPU**.

Kelebihan lain Google Colab adalah notebook-nya **mudah dibagikan** dan bisa **langsung dijalankan** setelah terhubung ke runtime.

## Notebook Contoh dari Google Colab

Buka [colab.research.google.com](https://colab.research.google.com/). Halaman sambutan Colab ternyata juga berupa **notebook**. Anda bisa:

- **menyalinnya** ke Google Drive,
- **menghubungkannya** ke runtime,
- langsung **menjalankan kodenya**.

:::info Belajar tambahan
Jelajahi notebook sambutan tersebut agar lebih mengenal Google Colab.
:::

Di sana terdapat panduan tentang penggunaan **TensorFlow dengan GPU**. Anda juga bisa membukanya langsung: [**TensorFlow with GPU**](https://colab.research.google.com/notebooks/gpu.ipynb).

## Mengaktifkan GPU di Notebook Baru

Pengaturan runtime berlaku **untuk setiap notebook**. GPU yang aktif di `dog-vision.ipynb` tidak otomatis aktif di notebook lain.

Jika muncul pesan bahwa GPU tidak ditemukan:

1. Buka menu **Runtime**, lalu **Change runtime type**.
2. Pilih **GPU** pada **Hardware accelerator**.
3. Klik **Save**, lalu jalankan ulang cell-nya.

:::note
Colab gratis membatasi pemakaian GPU, termasuk saat beberapa sesi berjalan bersamaan. Jika GPU tidak tersedia, coba hentikan sesi lain yang tidak dipakai melalui menu **Runtime**, lalu **Manage sessions**.
:::

Jika berhasil, TensorFlow akan mendeteksi GPU dengan nama perangkat seperti ini:

```text
/device:GPU:0
```

## Membandingkan Kecepatan CPU dan GPU

Idenya sederhana: jalankan **operasi yang sama** di CPU dan GPU, lalu bandingkan waktunya.

Operasi yang diuji adalah **konvolusi**, yaitu menggeser sejumlah **filter** pada gambar. Operasi ini banyak digunakan dalam Deep Learning untuk **pemrosesan gambar**, sehingga relevan dengan project kita.

Di TensorFlow, perangkat bisa dipilih dengan `tf.device()`:

```python
import timeit
import tensorflow as tf

# Gambar acak sebagai data uji
gambar = tf.random.normal((100, 100, 100, 3))
konvolusi = tf.keras.layers.Conv2D(32, 7)

def jalankan(perangkat):
    with tf.device(perangkat):
        hasil = konvolusi(gambar)
        return tf.reduce_sum(hasil).numpy()  # tunggu sampai perhitungan selesai

# Pemanasan: eksekusi pertama biasanya lebih lambat
jalankan("/cpu:0")
jalankan("/device:GPU:0")

# Ukur waktu untuk 10 kali eksekusi
waktu_cpu = timeit.timeit(lambda: jalankan("/cpu:0"), number=10)
waktu_gpu = timeit.timeit(lambda: jalankan("/device:GPU:0"), number=10)

print(f"CPU       : {waktu_cpu:.2f} detik")
print(f"GPU       : {waktu_gpu:.2f} detik")
print(f"Percepatan: {waktu_cpu / waktu_gpu:.1f}x")
```

Contoh output:

```text
CPU       : 3.40 detik
GPU       : 0.11 detik
Percepatan: 30.9x
```

:::caution
Jalankan kode ini hanya jika **GPU sudah aktif**.
:::

| Bagian Kode | Fungsi |
| --- | --- |
| `tf.random.normal((100, 100, 100, 3))` | Membuat 100 gambar acak berukuran 100 x 100 dengan 3 channel |
| `Conv2D(32, 7)` | Layer konvolusi dengan **32 filter** berukuran 7 x 7. Angka 32 di sini **bukan batch size** |
| `tf.device("/cpu:0")` | Menjalankan operasi di CPU |
| `tf.device("/device:GPU:0")` | Menjalankan operasi di GPU pertama |
| `timeit.timeit(..., number=10)` | Mengukur total waktu untuk 10 kali eksekusi |

## Contoh Hasil

Sebagai contoh, hasilnya kira-kira:

| Perangkat | Waktu |
| --- | --- |
| **CPU** | sekitar 3,4 detik |
| **GPU** | sekitar 0,1 detik |
| **Percepatan** | sekitar **30 kali** lebih cepat |

:::note
Angka Anda **bisa berbeda**. Hasilnya tergantung jenis GPU dan CPU yang diberikan, versi TensorFlow, serta ukuran dan jenis operasinya. Percepatan 30 kali **tidak berlaku untuk semua program**.
:::

## Jika Ragu, Jalankan Kodenya

Saat menemukan notebook tutorial di Colab, jangan hanya dibaca. **Hubungkan ke runtime, jalankan kodenya**, lalu amati hasilnya.

> **Mencoba langsung adalah cara terbaik untuk memahami kode.**

Setelah melihat kemampuan GPU, kita kembali ke notebook **Dog Vision** dan menggunakannya di project.

## Latihan

- [ ] Buka notebook [TensorFlow with GPU](https://colab.research.google.com/notebooks/gpu.ipynb).
- [ ] Aktifkan GPU pada notebook tersebut.
- [ ] Jalankan perbandingan CPU dan GPU, lalu catat percepatannya.

## Ringkasan

- Notebook Colab **mudah dibagikan** dan dicoba.
- GPU perlu diaktifkan pada **setiap notebook** yang membutuhkannya.
- `tf.device()` digunakan untuk memilih perangkat komputasi.
- Pada contoh tadi, GPU sekitar **30 kali lebih cepat** daripada CPU.
- Besarnya percepatan **bergantung pada perangkat dan operasinya**.

## Referensi

- [Colab: TensorFlow with GPU](https://colab.research.google.com/notebooks/gpu.ipynb)
- [TensorFlow: Menggunakan GPU](https://www.tensorflow.org/guide/gpu)
