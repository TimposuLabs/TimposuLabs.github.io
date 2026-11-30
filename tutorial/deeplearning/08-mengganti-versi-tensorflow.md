---
sidebar_position: 9
title: "Opsional: Masalah Versi Default TensorFlow"
---

:::tip Materi ini opsional
Jika `tf.__version__` sudah menunjukkan **2.x**, **lewati materi ini** dan lanjut ke materi berikutnya.
:::

Project ini membutuhkan **TensorFlow 2.0 ke atas**. Materi ini menjelaskan masalah yang muncul **saat kursus direkam**, ketika Google Colab masih menggunakan **TensorFlow 1.x** secara bawaan.

:::caution Catatan versi
Trik `%tensorflow_version` di bawah ini adalah **cara lama**. Colab saat ini sudah menggunakan TensorFlow 2.x, dan perintah tersebut **tidak lagi didukung untuk mengganti versi**. Bagian ini berguna untuk memahami kode yang masih Anda temui di tutorial atau notebook lama.
:::

## Memeriksa Versi

```python
import tensorflow as tf

print("Versi TensorFlow:", tf.__version__)
```

Pada saat video direkam, hasilnya adalah `1.15.0`, disertai pesan bahwa versi bawaan Colab akan beralih ke TensorFlow 2.x.

```mermaid
flowchart TD
    A[Periksa tf.__version__] --> B{Diawali angka 2?}
    B -->|Ya| C[Lanjut ke materi berikutnya]
    B -->|Tidak| D[Gunakan environment<br/>dengan TensorFlow 2.x]
```

## Cara Lama: Magic Command `%tensorflow_version`

Cara yang digunakan di kursus:

```python
try:
  # %tensorflow_version hanya ada di Colab (versi lama)
  %tensorflow_version 2.x
except Exception:
  pass
```

### Apa Itu Magic Command?

**Magic command** adalah perintah khusus di notebook yang diawali tanda persen **`%`**. Perintah ini bukan bagian dari sintaks Python biasa.

:::note
`%tensorflow_version` adalah magic command **khusus Colab**. Perintah ini tidak dapat digunakan di **Jupyter Notebook** biasa. Di Jupyter, versi TensorFlow harus diatur sendiri dengan menginstalnya.
:::

### Pesan "Please Restart Runtime"

Jika TensorFlow versi lama sudah telanjur di-import, akan muncul pesan:

```text
TensorFlow is already loaded. Please restart the runtime to change versions.
```

Python sudah memuat versi lama ke memori, sehingga versinya tidak bisa langsung diganti. Langkahnya:

1. Buka menu **Runtime**.
2. Pilih **Restart session** (pada tampilan lama bernama **Restart runtime**).
3. Jalankan cell `%tensorflow_version` **terlebih dahulu**, sebelum meng-import TensorFlow.
4. Import TensorFlow kembali.

:::caution
Jika cell import yang lama dijalankan **sebelum** cell `%tensorflow_version`, versi lama akan termuat lagi.
:::

## Import Ulang Setelah Restart

Restart runtime **menghapus variabel dan import** yang ada di memori. Konsepnya sama seperti *restart kernel* di Jupyter.

Jika Anda memeriksa versi tanpa meng-import ulang, akan muncul error:

```text
NameError: name 'tf' is not defined
```

Jalankan kembali import-nya:

```python
import tensorflow as tf

print("Versi TensorFlow:", tf.__version__)
```

Pada saat video direkam, hasilnya menjadi `2.1.0`. Versi di Colab Anda sekarang kemungkinan jauh lebih baru.

Perhatikan juga penulisan `__version__`: gunakan **tepat dua garis bawah** di depan dan di belakang.

## Setelah Versinya Sesuai

Jika versi sudah **2.x**, trik di atas tidak diperlukan. **Hapus** cell tersebut, atau jadikan komentar agar tidak sengaja dijalankan:

```python
# try:
#   %tensorflow_version 2.x
# except Exception:
#   pass
```

## Jika Memakai Jupyter Lokal

Instal TensorFlow di environment project, lalu mulai ulang kernel:

```bash
pip install tensorflow
```

Periksa [panduan instalasi resmi](https://www.tensorflow.org/install) untuk mengetahui versi Python dan sistem operasi yang didukung.

:::info
Karena versi TensorFlow terus berubah, kode dari kursus bisa saja tidak berjalan persis sama. Jika muncul error, **periksa versi** terlebih dahulu. Perhatikan juga catatan **Keras 3** pada materi sebelumnya.
:::

## Ringkasan

- Project ini membutuhkan **TensorFlow 2.x**.
- Jika versi Anda sudah 2.x, materi ini bisa **dilewati**.
- `%tensorflow_version` adalah **cara lama** yang khusus untuk Colab.
- Setelah **restart runtime**, library harus di-import ulang.
- Di Jupyter lokal, TensorFlow dipasang sendiri.

## Referensi

- [Instalasi TensorFlow](https://www.tensorflow.org/install)
- [Dokumentasi TensorFlow](https://www.tensorflow.org/)
- Rangkuman ini disusun dari catatan belajar kursus *Complete A.I. & Machine Learning, Data Science Bootcamp* (Udemy).
