---
sidebar_position: 41
title: "Memprediksi Gambar Milik Sendiri"
---

Inilah bagian yang paling seru, sekaligus **alasan awal** membangun **Dog Vision**: memotret seekor anjing, misalnya saat di kafe, lalu mencari tahu **rasnya**.

```markdown
## Membuat Prediksi pada Gambar Sendiri
```

Prosesnya mengulang pola yang sama: **memproses input**, memberikannya ke model, lalu **memverifikasi output**. Saat baru belajar, fokuskan perhatian pada:

- **Apa inputnya?**
- **Apa outputnya?**
- Bagaimana memakai **algoritma yang sudah ada** untuk menghubungkan keduanya?

## Rencana

:::info Coba pikirkan dulu
Apa hal **terpenting** saat menyiapkan input untuk model?
:::

Gambar harus diubah menjadi **angka**, dengan **format yang sama** seperti data saat model dilatih.

```mermaid
flowchart TD
    A[1. Ambil path foto] --> B[2. Buat batch<br/>test_data=True]
    B --> C[3. predict]
    C --> D[4. Ubah probabilitas<br/>menjadi label]
    D --> E[5. Tampilkan foto<br/>dengan prediksinya]
```

Foto kita **tidak punya label**, karena label itulah yang ingin dicari. Maka dipakai `test_data=True`.

## Langkah 1: Menyiapkan Foto

1. Buat folder **`my-dog-photos`** di dalam folder **Dog Vision**.
2. Unggah beberapa foto anjing ke folder tersebut. Pada contoh ini dipakai **empat foto**.

:::caution Format foto
Fungsi `process_image()` kita memakai `decode_jpeg`, jadi gunakan foto berformat **JPG/JPEG**. Mengganti nama ekstensi saja **tidak mengubah format** file. Format seperti **HEIC** atau **PNG** perlu dikonversi dahulu.

Foto dari ponsel juga bisa tampil **terputar**, karena informasi orientasinya tidak diterapkan saat decode. Jika perlu, putar dan simpan ulang fotonya.
:::

```python
# Folder foto sendiri
custom_path = "drive/MyDrive/Dog Vision/my-dog-photos/"

# Daftar path foto
custom_image_paths = [custom_path + fname
                      for fname in sorted(os.listdir(custom_path))]

custom_image_paths
```

Contoh output:

```text
['drive/MyDrive/Dog Vision/my-dog-photos/dog-1.jpeg',
 'drive/MyDrive/Dog Vision/my-dog-photos/dog-2.jpeg',
 'drive/MyDrive/Dog Vision/my-dog-photos/dog-3.jpg',
 'drive/MyDrive/Dog Vision/my-dog-photos/dog-4.jpg']
```

### Jika Hasilnya List Kosong

Penyebab yang paling sederhana: **foto belum diunggah** ke folder tersebut. 😄

| Periksa | Keterangan |
| --- | --- |
| Foto sudah diunggah? | Pastikan unggahannya selesai |
| Path benar? | Perhatikan nama folder, huruf besar-kecil, dan spasi |
| Drive ter-mount? | Mount ulang jika perlu |

## Langkah 2: Membuat Batch

```python
# Mengubah foto menjadi batch dataset
custom_data = create_data_batches(custom_image_paths, test_data=True)
custom_data
```

Hasilnya batch dataset **tanpa label**, dengan shape gambar `(None, 224, 224, 3)` bertipe `float32`. Fungsi yang dibuat di awal kembali terpakai.

## Langkah 3: Membuat Prediksi

```python
# Prediksi pada foto sendiri
custom_preds = loaded_full_model.predict(custom_data)
custom_preds.shape
```

Contoh output:

```text
(4, 120)
```

:::info Tebak dulu
Berapa shape hasilnya untuk empat foto?
:::

Hasilnya **`(4, 120)`**: empat foto, masing-masing dengan **120 probabilitas**.

## Langkah 4: Mengubah Menjadi Label

```python
# Mendapatkan label prediksi untuk setiap foto
custom_pred_labels = [get_pred_label(custom_preds[i])
                      for i in range(len(custom_preds))]

custom_pred_labels
```

Contoh output:

```text
['vizsla', 'german_shepherd', 'miniature_poodle', 'beagle']
```

## Langkah 5: Mengambil Gambar dari Batch

`unbatchify()` **tidak bisa dipakai** di sini, karena fungsi tersebut mengharapkan pasangan **(gambar, label)**, sedangkan data ini **tidak punya label**. Jadi, kita lakukan unbatch langsung:

```python
# Mengambil gambar satu per satu dari batch
custom_images = []

for image in custom_data.unbatch().as_numpy_iterator():
    custom_images.append(image)
```

## Menampilkan Hasilnya

`plot_pred()` juga tidak bisa dipakai, karena membutuhkan **label asli**. Kita buat plot sederhana:

```python
# Menampilkan foto beserta label prediksinya
plt.figure(figsize=(10, 10))

for i, image in enumerate(custom_images):
    plt.subplot(1, 4, i + 1)     # 1 baris, 4 kolom
    plt.xticks([])
    plt.yticks([])
    plt.title(custom_pred_labels[i])
    plt.imshow(image)
```

| Kode | Fungsi |
| --- | --- |
| `enumerate(...)` | Menghasilkan **nomor urut** `i` sekaligus **isinya** |
| `plt.subplot(1, 4, i + 1)` | Posisi ke-`i + 1` pada grid 1 x 4 |
| `plt.title(...)` | Menampilkan **label prediksi** |

:::note
Susunan `1, 4` hanya cukup untuk **empat foto**. Jika fotonya lebih banyak, sesuaikan jumlah barisnya:

```python
jumlah_kolom = 4
jumlah_baris = int(np.ceil(len(custom_images) / jumlah_kolom))
plt.subplot(jumlah_baris, jumlah_kolom, i + 1)
```
:::

## Contoh Hasil

Contoh hasil dengan empat foto anjing:

![Empat foto anjing beserta label prediksi: vizsla, german_shepherd, miniature_poodle, dan beagle](/img/deeplearning/hasil-prediksi-gambar-sendiri.png)

| Foto | Prediksi Model | Catatan |
| --- | --- | --- |
| Foto 1 | **Vizsla** | Anjing berbulu cokelat kemerahan, sesuai ciri ras ini |
| Foto 2 | **German Shepherd** | Sesuai dengan tampilan fotonya |
| Foto 3 | **Miniature Poodle** | Bulu keriting berwarna krem, sesuai dengan tampilan fotonya |
| Foto 4 | **Beagle** | Bulu berwarna putih, cokelat, dan hitam, sesuai dengan tampilan fotonya |

**Dog Vision** pun benar-benar hidup. 🐶🎉

## Memahami Batasan Model

:::caution
- Model **hanya mengenal 120 ras** dari dataset. Anjing dengan ras di luar daftar, anjing campuran, bahkan foto **yang bukan anjing**, tetap akan diberi salah satu dari 120 label.
- **Softmax** selalu menghasilkan nilai berjumlah 1, sehingga confidence tinggi **bukan bukti** bahwa prediksinya masuk akal.
- Foto sendiri bisa sangat berbeda dari data training, misalnya pencahayaan, sudut, atau ada objek lain.
:::

Untuk melihat seberapa yakin model, tampilkan **3 prediksi teratas**:

```python
for path, pred in zip(custom_image_paths, custom_preds):
    top3 = pred.argsort()[-3:][::-1]
    hasil = ", ".join(f"{unique_breeds[i]} {pred[i]:.0%}" for i in top3)
    print(f"{os.path.basename(path)}: {hasil}")
```

Contoh output:

```text
dog-1.jpeg: vizsla ...%, <ras> ...%, <ras> ...%
dog-2.jpeg: german_shepherd ...%, <ras> ...%, <ras> ...%
dog-3.jpg: miniature_poodle ...%, <ras> ...%, <ras> ...%
dog-4.jpg: beagle ...%, <ras> ...%, <ras> ...%
```

:::tip Bagikan hasilnya
Coba bagikan hasil prediksi anjing Anda ke komunitas belajar, beserta apakah tebakannya benar. Jika foto memuat **orang lain** atau informasi pribadi, minta izin atau potong fotonya terlebih dahulu.
:::

## Tantangan

:::info Coba sendiri
1. Perbarui `unbatchify()` agar bisa menangani data **tanpa label**.
2. Perbarui fungsi plot agar bisa dipakai **tanpa label asli**.
3. Jika Anda tahu ras anjingnya, tambahkan **label asli** agar prediksinya bisa dibandingkan.
:::

<details>
<summary>Lihat salah satu jawaban untuk nomor 2 dan 3</summary>

```python
def plot_custom(images, preds, true_labels=None, jumlah_kolom=3):
    jumlah_baris = int(np.ceil(len(images) / jumlah_kolom))
    plt.figure(figsize=(5 * jumlah_kolom, 5 * jumlah_baris))

    for i, image in enumerate(images):
        plt.subplot(jumlah_baris, jumlah_kolom, i + 1)
        plt.imshow(image)
        plt.axis("off")

        label = get_pred_label(preds[i])
        judul = f"{label} {np.max(preds[i]):.0%}"
        warna = "black"

        if true_labels is not None:
            judul += f" ({true_labels[i]})"
            warna = "green" if label == true_labels[i] else "red"

        plt.title(judul, color=warna)

    plt.tight_layout()

plot_custom(custom_images, custom_preds)
```

Jika mengisi `true_labels`, tulis nama rasnya **persis** seperti di `unique_breeds`, dengan urutan yang sama dengan `custom_image_paths`.

</details>

## Perjalanan Kita

| Langkah | Yang Sudah Dikerjakan |
| --- | --- |
| **Problem** | Mengenali ras anjing dari foto |
| **Data** | Dataset Kaggle Dog Breed Identification |
| **Evaluation** | Multiclass Log Loss, accuracy, dan evaluasi visual |
| **Features** | Gambar (tidak terstruktur) dengan 120 kelas |
| **Workspace** | Google Colab, TensorFlow, dan GPU |
| **Persiapan data** | Preprocessing, tensor, dan batch |
| **Modelling** | Transfer Learning dengan MobileNet V2 |
| **Experimentation** | Uji pada subset kecil sebelum data penuh |
| **Hasil** | Evaluasi, simpan dan muat model, submission, dan prediksi foto sendiri |

```mermaid
flowchart LR
    A[Siapkan data] --> B[Pilih model]
    B --> C[Latih]
    C --> D[Prediksi]
    D --> E[Evaluasi]
    E --> F[Eksperimen]
    F --> G[Simpan dan pakai]
```

## Selamat! 🎉

Jika Anda sampai di sini, Anda sudah menyelesaikan project Deep Learning **end-to-end**. Tidak masalah jika belum semuanya dipahami pada percobaan pertama. Yang penting, project ini adalah **pembangun momentum**.

Prinsip-prinsipnya bisa **diterapkan pada masalah lain**. Anda mungkin belum tahu persis cara menyelesaikannya, tetapi Anda sudah punya **bukti** bisa menjalani sebuah masalah baru dari awal sampai akhir.

Masih ada **banyak peningkatan** yang bisa dilakukan, dan pengembangan lanjutan merupakan topik berikutnya.

## Checklist

- [ ] Foto sudah diunggah ke folder `my-dog-photos`.
- [ ] `custom_preds` berukuran **(jumlah foto, 120)**.
- [ ] Foto beserta prediksinya sudah ditampilkan.
- [ ] Sudah memahami **batasan** model.

## Ringkasan

- Foto sendiri diproses dengan **pipeline yang sama** seperti data test.
- Data tanpa label memakai **`test_data=True`**.
- `get_pred_label()` mengubah probabilitas menjadi **nama ras**.
- Model **tidak selalu benar**, dan hanya mengenal **120 ras**.

## Referensi

- [TensorFlow: Transfer learning](https://www.tensorflow.org/tutorials/images/transfer_learning)
- [TensorFlow: Load and preprocess images](https://www.tensorflow.org/tutorials/load_data/images)
