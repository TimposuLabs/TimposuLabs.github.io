---
sidebar_position: 36
title: "Menggabungkan Visualisasi Prediksi"
---

Kita sudah punya dua fungsi visualisasi: `plot_pred()` dan `plot_pred_conf()`. Sekarang keduanya **digabungkan** untuk memeriksa **beberapa prediksi sekaligus**.

```markdown
Sekarang kita punya beberapa fungsi untuk memvisualisasikan prediksi
dan mengevaluasi model. Mari periksa beberapa hasilnya.
```

## Akurasi Saja Tidak Cukup

Membuat model yang menghasilkan **angka akurasi** bisa dilakukan dengan sedikit kode. Yang juga sangat penting adalah:

- bagaimana model tersebut akan **diintegrasikan dan digunakan**,
- bagaimana kita **mengomunikasikan** apa yang dilakukannya kepada orang lain.

:::tip
Selalu kembali ke **tujuan project**: apa yang ingin kita capai dengan **Dog Vision**?
:::

## Susunan Plot yang Diinginkan

Setiap sampel ditampilkan sebagai **sepasang plot**:

| Sisi Kiri | Sisi Kanan |
| --- | --- |
| **Gambar** dengan label prediksi, probabilitas, dan label asli | **10 prediksi teratas** |

Kita memakai **3 baris** dan **2 pasang** per baris, sehingga ada **6 sampel**.

```text
┌────────┬────────┬────────┬────────┐
│ gambar0│ top-10 │ gambar1│ top-10 │
├────────┼────────┼────────┼────────┤
│ gambar2│ top-10 │ gambar3│ top-10 │
├────────┼────────┼────────┼────────┤
│ gambar4│ top-10 │ gambar5│ top-10 │
└────────┴────────┴────────┴────────┘
```

Karena setiap sampel memakai **dua kolom**, jumlah kolom subplot menjadi `2 * num_cols`.

## Kode Lengkap

```python
# Menampilkan beberapa prediksi beserta 10 prediksi teratasnya
i_multiplier = 0
num_rows = 3
num_cols = 2
num_images = num_rows * num_cols

plt.figure(figsize=(10 * num_cols, 5 * num_rows))

for i in range(num_images):
    # Sisi kiri: gambar dan label
    plt.subplot(num_rows, 2 * num_cols, 2 * i + 1)
    plot_pred(prediction_probabilities=predictions,
              labels=val_labels,
              images=val_images,
              n=i + i_multiplier)

    # Sisi kanan: 10 prediksi teratas
    plt.subplot(num_rows, 2 * num_cols, 2 * i + 2)
    plot_pred_conf(prediction_probabilities=predictions,
                   labels=val_labels,
                   n=i + i_multiplier)

plt.tight_layout(h_pad=1.0)
plt.show()
```

:::note
Ukuran figure bisa disesuaikan dengan layar atau notebook Anda.
:::

## Memahami Kodenya

### Posisi Subplot

Argumen `plt.subplot()` adalah **(jumlah baris, jumlah kolom, indeks)**. Indeks dimulai dari **1**.

| `i` | Indeks Gambar (`2*i + 1`) | Indeks Top-10 (`2*i + 2`) |
| --- | --- | --- |
| 0 | 1 | 2 |
| 1 | 3 | 4 |
| 2 | 5 | 6 |
| 5 | 11 | 12 |

### Peran `i_multiplier`

Sampel yang ditampilkan adalah `n = i + i_multiplier`. Jadi, `i_multiplier` berfungsi **menggeser** sampel yang dilihat.

| `i_multiplier` | Sampel yang Ditampilkan |
| --- | --- |
| `0` | 0 sampai 5 |
| `6` | 6 sampai 11 |
| `20` | 20 sampai 25 |

:::note
Walaupun namanya *multiplier*, nilainya **ditambahkan**, bukan dikalikan. Data validasi berisi **200** sampel, jadi indeks terbesarnya **199**.
:::

## Memperbaiki Tampilan

Percobaan pertama biasanya terlihat **berantakan**. Kita memperbaikinya lewat coba-coba.

| Masalah | Penyebab atau Solusi |
| --- | --- |
| Setiap plot muncul **terpisah** | `plt.show()` berada **di dalam loop**. Letakkan **setelah loop** |
| Subplot **tidak rapi** atau label **terpotong** | Gunakan `plt.tight_layout()` |
| Jarak antarbaris **terlalu rapat** | Tambah nilai `h_pad` |

:::note
Jangan tertukar: `h_pad` bukan jarak **horizontal**. Menurut dokumentasi Matplotlib, `h_pad` (*height padding*) mengatur jarak **vertikal**, yaitu **antarbaris**. Jarak antarkolom diatur dengan `w_pad`.
:::

> **Jika ragu, jalankan kodenya.** Coba, amati, perbaiki, lalu coba lagi.

Plot sebanyak ini bisa memerlukan **beberapa saat** untuk tampil.

## Menganalisis Hasil

Hasilnya seperti berikut:

![Enam sampel validasi: setiap baris berisi dua gambar dengan judul merah, masing-masing diikuti plot 10 prediksi teratas](/img/deeplearning/hasil-visualisasi-prediksi.png)

| Prediksi Model | Label Asli | Catatan |
| --- | --- | --- |
| Dandie Dinmont (sekitar 11%) | **Cairn** | Salah. Label asli tidak masuk 10 besar |
| Bluetick (sekitar 8%) | **Scotch Terrier** | Salah. Label asli tidak masuk 10 besar |
| Cocker Spaniel (sekitar 16%) | **Basset** | Salah. Label asli tidak masuk 10 besar |
| Giant Schnauzer (sekitar 9%) | **Bluetick** | Salah. Gambarnya ramai, ada banyak perabot |
| Collie (sekitar 13%) | **Airedale** | Salah. Label asli berada di **urutan ke-7** (batang hijau) |
| Mexican Hairless (sekitar 6%) | **Bedlington Terrier** | Salah. Label asli tidak masuk 10 besar |

Pada contoh ini, keenam prediksi **salah** dan keyakinannya **rendah**, antara **6% sampai 16%**. Judul yang merah menandakan prediksi salah.

:::note
Nama kelas di dataset ditulis dengan **garis bawah**, misalnya `scotch_terrier`. Hasil Anda bisa berbeda dari contoh ini.
:::

## Mengapa Model Bisa Keliru?

| Kemungkinan Penyebab | Contoh |
| --- | --- |
| **Gambar ramai** | Ada orang, anjing lain, atau hewan lain di dalam gambar |
| **Ras sangat mirip** | Beberapa jenis **pudel** atau **retriever** |
| **Data latih sedikit** | Model baru dilatih dengan subset kecil |

:::info
Ini adalah **dugaan** dari pengamatan. Untuk membuktikannya, diperlukan pemeriksaan lebih banyak contoh atau eksperimen.
:::

### Beri Model Sedikit Kelonggaran

Orang yang tidak terlalu mengenal ras anjing mungkin akan menyebut semuanya **"pudel"**, padahal ada **beberapa jenis pudel**. Jika **manusia** saja bisa bingung, wajar model juga **sesekali bingung**.

Meski begitu, kekeliruan tetap perlu dicatat. Dari sinilah kita mengetahui **kelemahan model**.

### Konteks: Data Latih Masih Kecil

Model ini baru bekerja dengan **subset 1.000 gambar**, yaitu **800 untuk training** dan 200 untuk validasi. Diharapkan ada **peningkatan** setelah dilatih dengan data yang lebih lengkap.

## Visualisasi untuk Komunikasi

Daripada menunjukkan **array probabilitas**, tampilan ini jauh lebih mudah dipakai untuk **menjelaskan hasil** kepada orang lain. Aplikasi **Dog Vision** pun kemungkinan akan menampilkan informasi serupa, tentu dengan desain yang **lebih rapi** daripada plot Matplotlib di notebook.

**Evaluasi visual** adalah bagian **penting** dalam workflow Machine Learning.

## Tantangan

:::info Coba sendiri
Kode di atas masih bisa dirapikan. Jadikan sebuah **fungsi** yang menerima jumlah baris, jumlah kolom, dan **indeks awal**.
:::

<details>
<summary>Lihat salah satu jawaban</summary>

```python
def plot_banyak_prediksi(mulai=0, num_rows=3, num_cols=2):
    num_images = num_rows * num_cols
    plt.figure(figsize=(10 * num_cols, 5 * num_rows))

    for i in range(num_images):
        n = mulai + i

        plt.subplot(num_rows, 2 * num_cols, 2 * i + 1)
        plot_pred(predictions, val_labels, val_images, n=n)

        plt.subplot(num_rows, 2 * num_cols, 2 * i + 2)
        plot_pred_conf(predictions, val_labels, n=n)

    plt.tight_layout(h_pad=1.0)
    plt.show()

plot_banyak_prediksi(mulai=20)
```

</details>

## Langkah Selanjutnya

Jika **sesi Colab berakhir** sebelum model disimpan, model akan **hilang** dan harus **dilatih ulang**. Karena itu, pada materi berikutnya kita akan mempelajari cara **menyimpan dan memuat model** yang sudah dilatih.

```mermaid
flowchart LR
    A[Evaluasi visual ✅] --> B[Simpan dan<br/>muat model]
```

## Checklist

- [ ] Plot gabungan sudah tampil dengan rapi.
- [ ] Sudah mencoba beberapa nilai `i_multiplier`.
- [ ] Sudah mencatat beberapa contoh kesalahan model.

## Ringkasan

- `plot_pred()` dan `plot_pred_conf()` digabungkan dengan **subplot**.
- Setiap sampel memakai **dua kolom**.
- `i_multiplier` **menggeser** sampel yang ditampilkan.
- `plt.tight_layout()` merapikan tata letak.
- **Evaluasi visual** membantu menemukan pola kesalahan dan **mengomunikasikan** hasil.

## Referensi

- [Dokumentasi Matplotlib: subplot](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.subplot.html)
- [Dokumentasi Matplotlib: tight_layout](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.tight_layout.html)
