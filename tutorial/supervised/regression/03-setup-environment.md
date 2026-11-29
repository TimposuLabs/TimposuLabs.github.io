---
sidebar_position: 3
title: "Setup Environment"
---

Setelah datanya siap, kita menyiapkan environment Conda dan Jupyter Notebook. Penjelasan tentang Miniconda ada pada materi [Setup Environment](/supervised/classification/setup-environment) di project Classification.

## 1. Membuat Folder Project

Buat folder project, misalnya `belajar-regression(data-series)`, lalu letakkan folder `data` di dalamnya.

## 2. Membuat Environment

Buka terminal di folder project, lalu buat environment di dalam folder `env`:

```bash
conda create --prefix ./env pandas numpy matplotlib scikit-learn jupyter
```

Tekan `y` saat diminta konfirmasi, lalu aktifkan environment:

```bash
conda activate ./env
```

Anda juga boleh memakai environment yang sudah ada, selama berisi package di atas.

## 3. Menjalankan Jupyter Notebook

```bash
jupyter notebook
```

Buat notebook baru, misalnya `demo-regression-data-series.ipynb`.

## 4. Menguji Import

```python
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import sklearn
```

Jika sel berjalan tanpa error, environment sudah siap. Import pertama pada environment baru bisa terasa agak lama.

## Versi yang Digunakan

Notebook sumber output dijalankan dengan Python 3.14.7. Versi library di environment `ml` saat materi ditulis:

| Library | Versi |
|---|---|
| pandas | 3.0.5 |
| NumPy | 2.5.2 |
| Scikit-Learn | 1.9.0 |
| Matplotlib | 3.11.0 |

:::note
Versi yang berbeda dapat menghasilkan tampilan atau angka yang berbeda. Contohnya, pandas 3 menampilkan tipe teks sebagai `str`, sedangkan versi lama menampilkannya sebagai `object`.
:::
