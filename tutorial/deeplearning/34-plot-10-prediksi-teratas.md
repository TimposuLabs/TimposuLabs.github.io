---
sidebar_position: 35
title: "Memplot 10 Prediksi Teratas"
---

**Dog Vision** mulai terbentuk. Kita sudah punya satu fungsi, `plot_pred()`, untuk **memvisualisasikan prediksi teratas** model. Sekarang kita ingin tahu: **ras apa lagi** yang dipertimbangkan model?

```markdown
Kita sudah punya satu fungsi untuk memvisualisasikan prediksi teratas model.
Sekarang kita buat satu lagi untuk melihat 10 prediksi teratasnya.
```

## Rencana Fungsi

Dalam **supervised learning**, evaluasi model banyak dilakukan dengan **membandingkan prediksi dengan label asli**. Karena itu, fungsi ini membutuhkan input yang mirip dengan `plot_pred()`:

- array **probabilitas prediksi**,
- array **label asli**,
- sebuah **angka indeks**.

Langkahnya:

```mermaid
flowchart TD
    A[Ambil prediksi dan label asli<br/>sampel ke-n] --> B[Dapatkan label prediksi]
    B --> C[Cari indeks<br/>10 probabilitas tertinggi]
    C --> D[Ambil nilainya]
    C --> E[Ambil nama rasnya]
    D --> F[Buat bar plot]
    E --> F
    F --> G[Label asli diberi<br/>warna hijau]
```

## Mencoba Langkahnya Dulu

Jika bingung, **tulis dan jalankan** satu per satu sebelum dijadikan fungsi.

### `argsort()`

`argsort()` **tidak** mengurutkan nilainya. Hasilnya adalah **indeks** yang, jika dipakai secara berurutan, akan **mengurutkan array** dari **terkecil ke terbesar**.

```python
predictions[0].argsort()
```

Contoh output:

```text
array([..., ..., ..., 17])
```

Karena urutannya naik, **10 indeks terakhir** adalah indeks dari **10 nilai tertinggi**:

```python
predictions[0].argsort()[-10:]
```

Contoh output:

```text
array([..., ..., ..., ..., ..., ..., ..., ..., ..., 17])
```

### Membalik Urutannya

Kita ingin urutan dari **terbesar ke terkecil**. Gunakan `[::-1]`:

```python
predictions[0].argsort()[-10:][::-1]
```

Contoh output:

```text
array([17, ..., ..., ..., ..., ..., ..., ..., ..., ...])
```

| Irisan | Arti |
| --- | --- |
| `[-10:]` | Ambil **10 elemen terakhir** |
| `[::-1]` | **Balik** urutannya |

:::caution Hati-hati saat melakukan slicing
Perhatikan **titik dua**:

- `[-10:]` menghasilkan **10 elemen**.
- `[-10]` hanya menghasilkan **satu angka**.

Jika titik duanya terlewat lalu hasilnya diiris lagi, akan muncul error **`invalid index to scalar variable`**.
:::

### Mengambil Nilainya

```python
top_indexes = predictions[0].argsort()[-10:][::-1]

predictions[0][top_indexes]  # 10 nilai tertinggi
```

Contoh output:

```text
array([0.216..., ..., ..., ..., ..., ..., ..., ..., ..., ...], dtype=float32)
```

Nilai pertama sama dengan `predictions[0].max()`.

### Mengambil Nama Rasnya

Indeks yang sama bisa dipakai pada `unique_breeds`:

```python
unique_breeds[top_indexes]  # 10 nama ras
```

Contoh output:

```text
array(['border_terrier', ..., ...], dtype=object)
```

:::tip
**NumPy** memungkinkan kita memakai **array berisi indeks** untuk mengambil banyak elemen sekaligus.
:::

## Membuat `plot_pred_conf()`

```python
def plot_pred_conf(prediction_probabilities, labels, n=1):
    """
    Memplot 10 prediksi dengan confidence tertinggi
    beserta label asli untuk sampel ke-n.
    """
    pred_prob, true_label = prediction_probabilities[n], labels[n]

    # Indeks 10 probabilitas tertinggi, dari terbesar ke terkecil
    top_10_pred_indexes = pred_prob.argsort()[-10:][::-1]

    # 10 nilai confidence tertinggi
    top_10_pred_values = pred_prob[top_10_pred_indexes]

    # 10 label prediksi teratas
    top_10_pred_labels = unique_breeds[top_10_pred_indexes]

    # Membuat bar plot
    positions = np.arange(len(top_10_pred_labels))
    top_plot = plt.bar(positions, top_10_pred_values, color="grey")
    plt.xticks(positions, labels=top_10_pred_labels, rotation="vertical")

    # Jika label asli masuk 10 besar, beri warna hijau
    if np.isin(true_label, top_10_pred_labels):
        top_plot[np.argmax(top_10_pred_labels == true_label)].set_color("green")
```

:::note
`labels` di sini adalah `val_labels` yang sudah berisi **nama ras**, hasil `unbatchify()` versi terbaru.
:::

## Memahami Kodenya

| Kode | Fungsi |
| --- | --- |
| `np.arange(len(...))` | Membuat **posisi** untuk 10 batang |
| `plt.bar(...)` | Membuat **bar plot** berwarna abu-abu |
| `plt.xticks(..., rotation="vertical")` | Memberi **nama ras** pada sumbu x, ditulis **vertikal** agar tidak bertumpuk |
| `np.isin(a, b)` | Memeriksa apakah nilai `a` **ada di dalam** `b` |
| `np.argmax(b == a)` | Mencari **posisi** label asli di 10 besar |
| `.set_color("green")` | Mengubah warna **satu batang** |

Jika label asli **tidak termasuk** 10 besar, semua batang tetap **abu-abu**.

:::caution
Perhatikan ejaan `unique_breeds` dan `"vertical"`. Keduanya rawan salah ketik. Nilai `rotation` yang salah eja akan menimbulkan error.
:::

## Mencoba Fungsi

```python
plot_pred_conf(prediction_probabilities=predictions,
               labels=val_labels,
               n=9)
```

## Membaca Hasilnya

| Elemen | Arti |
| --- | --- |
| **Batang paling kiri** | **Prediksi** model, karena nilainya tertinggi |
| **Batang berikutnya** | Pilihan lain, dengan nilai yang **semakin kecil** |
| **Batang hijau** | **Label asli**, jika masuk 10 besar |

Jika batang **paling kiri berwarna hijau**, prediksinya **benar**.

### Contoh Hasil

Pada contoh `n=9`, model memprediksi **Collie**, padahal label aslinya (batang hijau) adalah **Border Collie**. Kedua nama ini terdengar mirip, tetapi di dataset merupakan **dua kelas yang berbeda**.

Ada juga ras lain di 10 besar, yaitu **Malamute**, yang jika dicari gambarnya terlihat memiliki pola **hitam putih** yang mirip. Dari sini kita mulai memahami **apa yang membingungkan model**.

:::info
Penjelasan tentang kemiripan warna hanyalah **dugaan** berdasarkan pengamatan. Kita tidak bisa memastikan ciri yang digunakan model hanya dari hal tersebut.
:::

:::note
Hasil Anda **bisa berbeda** dari contoh ini.
:::

## Top-1 dan Top-5 Accuracy

Dalam klasifikasi, sering ditemui istilah **top-k accuracy**:

| Metrik | Prediksi Dianggap Benar Jika |
| --- | --- |
| **Top-1 accuracy** | Label asli adalah **prediksi tertinggi** |
| **Top-5 accuracy** | Label asli termasuk **5 prediksi tertinggi** |
| **Top-10 accuracy** | Label asli termasuk **10 prediksi tertinggi** |

Nilai top-5 **tidak pernah lebih rendah** daripada top-1, dan biasanya **lebih tinggi**.

:::note
**Plot** 10 prediksi teratas hanya menampilkan **satu sampel**. **Top-k accuracy** adalah persentase yang dihitung dari **seluruh sampel**.
:::

Untuk menghitungnya pada data validasi:

```python
def top_k_accuracy(prediction_probabilities, labels, k=5):
    benar = 0
    for pred_prob, true_label in zip(prediction_probabilities, labels):
        top_k = unique_breeds[pred_prob.argsort()[-k:]]
        benar += true_label in top_k
    return benar / len(labels)

for k in [1, 5, 10]:
    print(f"Top-{k} accuracy: {top_k_accuracy(predictions, val_labels, k):.1%}")
```

Contoh output:

```text
Top-1 accuracy: ...%
Top-5 accuracy: ...%
Top-10 accuracy: ...%
```

## Langkah Selanjutnya

Sekarang kita punya **dua fungsi visualisasi**. Pada materi berikutnya, keduanya akan **digabungkan**: **gambar** di sisi kiri dan **10 prediksi teratas** di sisi kanan, untuk beberapa gambar sekaligus.

```mermaid
flowchart LR
    A[plot_pred ✅] --> C[Gabungan untuk<br/>banyak gambar]
    B[plot_pred_conf ✅] --> C
```

## Checklist

- [ ] Sudah mencoba `argsort()` dan slicing satu per satu.
- [ ] Fungsi `plot_pred_conf()` sudah dibuat.
- [ ] Sudah mencoba beberapa nilai `n`.
- [ ] Sudah mengamati ras yang tertukar.

## Ringkasan

- `argsort()` menghasilkan **indeks** untuk mengurutkan array.
- `[-10:][::-1]` mengambil **10 indeks tertinggi** secara menurun.
- `plt.bar()` menampilkan **confidence** setiap ras.
- **Batang hijau** menandai label asli.
- **Top-k accuracy** menilai apakah label asli masuk **k prediksi teratas**.

## Referensi

- [Dokumentasi NumPy: argsort](https://numpy.org/doc/stable/reference/generated/numpy.argsort.html)
- [Dokumentasi NumPy: isin](https://numpy.org/doc/stable/reference/generated/numpy.isin.html)
- [Dokumentasi Matplotlib: bar](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.bar.html)
