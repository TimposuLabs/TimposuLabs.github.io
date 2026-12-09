---
sidebar_position: 34
title: "Memvisualisasikan Prediksi Model"
---

Kita sudah memiliki **gambar validasi**, **label asli** (*truth label*), dan cara mendapatkan **label prediksi**. Langkahnya memang cukup banyak, tetapi semuanya penting karena kita selalu memikirkan **tujuan akhirnya**.

## Mengapa Perlu Divisualisasikan?

Kita tidak membangun model **hanya demi membangun model**. Bayangkan aplikasi **Dog Vision** hanya menampilkan deretan angka seperti ini kepada pengguna:

```text
[3.1e-04, 2.2e-04, 6.3e-03, 1.7e-04, ...]
```

Pengguna kemungkinan besar **tidak akan memakainya lagi**, karena angka tersebut sulit dipahami. Hasil prediksi perlu disajikan agar dimengerti oleh orang yang **tidak memahami** Machine Learning.

:::tip Pikirkan di setiap project
- Apa **tujuan akhirnya**?
- Bagaimana cara **mengomunikasikan** hasilnya kepada orang lain?
:::

```markdown
Kita sudah punya cara mendapatkan label prediksi, label asli, dan gambar
validasi. Sekarang kita buat fungsi agar semuanya lebih visual.
```

## Rencana Fungsi `plot_pred()`

Agar tidak bingung, jelaskan dulu dengan bahasa biasa (teknik **rubber duck**). Fungsi ini:

- menerima **array probabilitas prediksi**, **array label asli**, **array gambar**, dan sebuah **angka indeks**,
- mengubah probabilitas menjadi **label prediksi**,
- menampilkan **gambar**, **label prediksi**, **probabilitasnya**, dan **label asli** dalam **satu plot**.

Kita membuatnya untuk **satu gambar** terlebih dahulu.

:::info
Contoh ini memakai gambar, tetapi gagasan **memvisualisasikan sampel beserta prediksinya** berlaku untuk hampir semua jenis data. Alat visualisasinya saja yang bisa berbeda.
:::

## Memperbarui `unbatchify()`

Jika langsung dicoba, **label asli** pada judul plot **tidak tampil dengan benar**. Setelah ditelusuri, penyebabnya adalah `val_labels` masih berupa **array boolean**, belum **nama ras**.

Solusinya, fungsi `unbatchify()` diubah agar label **langsung dikonversi** menjadi nama:

```python
def unbatchify(data):
    """
    Menerima batch dataset berisi pasangan (gambar, label),
    lalu mengembalikan list gambar dan list nama label.
    """
    images = []
    labels = []

    for image, label in data.unbatch().as_numpy_iterator():
        images.append(image)
        labels.append(unique_breeds[np.argmax(label)])  # diubah menjadi nama ras

    return images, labels
```

:::caution Jalankan ulang
Setelah mengubah fungsi, jalankan ulang **definisinya**, lalu **pemanggilannya**:

```python
val_images, val_labels = unbatchify(val_data)
```

Jika hanya definisinya yang dijalankan, `val_labels` masih berisi nilai lama.
:::

### Dampak pada Kode Sebelumnya

Sekarang `val_labels` berisi **teks**. Karena itu, **jangan** lagi memanggil `get_pred_label()` pada `val_labels`. Kode pada materi **Mengubah Prediksi Menjadi Teks** perlu disesuaikan:

| Sebelum Diubah | Sesudah Diubah |
| --- | --- |
| `get_pred_label(val_labels[index])` | `val_labels[index]` |
| `[get_pred_label(l) for l in val_labels]` | `val_labels` |

:::note
Sebenarnya `get_pred_label()` juga bisa dipakai di dalam `unbatchify()`. Namun, fungsi tersebut sengaja disimpan **khusus untuk prediksi**.
:::

:::tip Bagian dari pekerjaan sehari-hari
Menemukan lalu **men-debug** kesalahan sendiri adalah hal yang biasa. Telusuri **nilai apa yang sebenarnya** diterima oleh fungsi.
:::

## Membuat `plot_pred()`

```python
def plot_pred(prediction_probabilities, labels, images, n=1):
    """
    Menampilkan prediksi, label asli, dan gambar untuk sampel ke-n.
    """
    pred_prob = prediction_probabilities[n]
    true_label = labels[n]
    image = images[n]

    # Label prediksi
    pred_label = get_pred_label(pred_prob)

    # Menampilkan gambar tanpa garis skala
    plt.imshow(image)
    plt.xticks([])
    plt.yticks([])

    # Warna judul: hijau jika benar, merah jika salah
    if pred_label == true_label:
        color = "green"
    else:
        color = "red"

    # Judul: label prediksi, probabilitas, label asli
    plt.title("{} {:2.0f}% ({})".format(pred_label,
                                        np.max(pred_prob) * 100,
                                        true_label),
              color=color)
```

Cara ini hanyalah **salah satu** cara menulisnya. Masih ada ruang untuk dioptimalkan, yang penting versinya **berfungsi**.

## Memahami Kodenya

| Kode | Fungsi |
| --- | --- |
| `prediction_probabilities[n]` | Mengambil prediksi untuk sampel ke-`n` |
| `plt.imshow(image)` | Menampilkan array sebagai **gambar** |
| `plt.xticks([])`, `plt.yticks([])` | List kosong berarti **tidak ada garis skala** yang ditampilkan |
| `np.max(pred_prob) * 100` | Mengubah probabilitas tertinggi menjadi **persen** |
| `color=color` | Mengatur **warna judul** |

### Format Judul

```text
{prediksi} {probabilitas}% ({label asli})
```

| Placeholder | Arti |
| --- | --- |
| `{}` | Diisi teks apa adanya |
| `{:2.0f}` | Angka desimal yang ditampilkan dengan **0 angka di belakang koma**. Angka `2` adalah lebar minimum |

Contohnya, probabilitas `0.7557` ditampilkan sebagai **`76%`**.

:::caution
Argumen `color` diberikan kepada **`plt.title()`**, **bukan** kepada `.format()`. Perhatikan posisi **tanda kurung**-nya. Nama parameternya juga memakai ejaan `color`, bukan `colour`.
:::

## Mengapa Perlu Warna?

Tanpa warna, judul seperti **"scotch_terrier 68% (scotch_terrier)"** kurang jelas: mana yang **prediksi** dan mana yang **label asli**?

| Warna | Arti |
| --- | --- |
| 🟢 **Hijau** | Prediksi **benar** |
| 🔴 **Merah** | Prediksi **salah** |

Urutannya selalu **prediksi** di depan, dan **label asli** di dalam tanda kurung.

:::note
Sebagian orang sulit membedakan merah dan hijau. Karena judul juga memuat **kedua label**, benar atau salahnya tetap bisa diketahui dengan membandingkan teksnya.
:::

## Mencoba Fungsi

```python
plot_pred(prediction_probabilities=predictions,
          labels=val_labels,
          images=val_images,
          n=42)
```

Coba juga nilai `n` yang lain, misalnya `1` atau `77`.

## Contoh Hasil

![Gambar anjing dengan judul merah: sealyham_terrier 10% (english_foxhound)](/img/deeplearning/hasil-plot-pred.png)

| Bagian Judul | Arti |
| --- | --- |
| `sealyham_terrier` | **Prediksi** model |
| `10%` | **Probabilitas** prediksi tertinggi |
| `(english_foxhound)` | **Label asli** |

Judulnya **merah**, artinya prediksi **salah**. Model memilih **Sealyham Terrier** dengan keyakinan hanya sekitar **10%**, padahal label aslinya **English Foxhound**.

:::note
Hasil Anda **bisa berbeda**, karena setiap training menghasilkan model yang tidak persis sama.
:::

### Belajar dari Kesalahan Model

Pada gambar ke-42, model **salah** dan **tidak yakin** (hanya sekitar 10%). Ini wajar, karena model baru dilatih dengan **subset 1.000 gambar**. Memeriksa contoh yang salah membantu kita menduga **mengapa model keliru**, misalnya karena ada ras yang **tampak mirip** atau karena datanya masih sedikit.

:::info
Dugaan tersebut berasal dari pengamatan visual. Kita tidak bisa memastikan ciri apa yang sebenarnya dipakai model hanya dari satu gambar.
:::

Pada model yang sudah **sangat yakin**, kesalahan seperti ini tetap bisa terjadi. **Keyakinan tinggi tidak menjamin jawaban benar**.

## Pencapaian Kita

Gambar-gambar tersebut berasal dari **data validasi**, yang **tidak dipakai untuk melatih bobot model**. Artinya, kita sudah membangun model Deep Learning yang bisa menerima **foto anjing** dan **memprediksi rasnya**. 🎉

## Langkah Selanjutnya

Model memberikan probabilitas untuk **semua** ras, bukan hanya yang tertinggi. Menarik untuk melihat **ras lain apa** yang dipertimbangkan model. Pada materi berikutnya, kita akan membuat plot **10 prediksi teratas**.

```mermaid
flowchart LR
    A[plot_pred ✅] --> B[Plot 10 prediksi<br/>teratas]
```

## Checklist

- [ ] `unbatchify()` sudah diperbarui dan dijalankan ulang.
- [ ] Fungsi `plot_pred()` sudah dibuat.
- [ ] Sudah menemukan contoh prediksi yang **benar** dan yang **salah**.
- [ ] Sudah membandingkan ras yang tertukar.

## Ringkasan

- **Visualisasi** membuat hasil model mudah dipahami.
- `unbatchify()` diperbarui agar mengembalikan **nama label**.
- `plot_pred()` menampilkan gambar, **prediksi**, **probabilitas**, dan **label asli**.
- **Hijau** berarti benar, sedangkan **merah** berarti salah.
- Memeriksa **kesalahan model** membantu memahami kelemahannya.

## Referensi

- [Dokumentasi Matplotlib: imshow](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.imshow.html)
- [Dokumentasi Matplotlib: title](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.title.html)
- [Python: Format String Syntax](https://docs.python.org/3/library/string.html#format-string-syntax)
