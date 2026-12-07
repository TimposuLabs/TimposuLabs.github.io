---
sidebar_position: 31
title: "Mengevaluasi Performa dengan TensorBoard"
---

Selamat, **model pertama kita sudah dilatih**. Langkah berikutnya adalah **mengevaluasi performanya**.

## Hasil dari Output Training

Hasil pada epoch terakhir (epoch ke-10) dari salah satu training dengan 1.000 gambar:

| Data | Accuracy | Loss |
| --- | --- | --- |
| **Training** | **100%** (`1.0000`) | `0.0408` |
| **Validasi** | **63,5%** (`0.6350`) | `1.3073` |

Model mengalami **overfitting**. Untuk percobaan awal, ini tetap pertanda baik: model **mampu mempelajari sesuatu**.

## Mengapa Tidak Cukup Melihat Output Cell?

Teks yang muncul saat training disebut **output verbose**. Jika melatih model kedua, kita bisa membandingkan output dua cell:

```python
model_2 = train_model()
```

Namun, cara tersebut **tidak praktis untuk jangka panjang**, apalagi jika eksperimennya banyak. Di sinilah **callback TensorBoard** berguna. Setiap kali model baru dilatih, performanya **otomatis dicatat**.

## Memeriksa Folder Logs

Buka folder **Dog Vision**, lalu **logs**. Setiap eksperimen memiliki foldernya sendiri, dengan nama berdasarkan **tanggal dan waktu**:

```text
logs/
├── 20261207-115956/
├── 20261207-120043/
└── 20261207-121427/
```

Contoh di atas berisi tiga folder. Dua folder terakhir memiliki data **train** dan **validation** yang lengkap. Folder `20261207-115956` hanya memiliki bagian `train` dan tidak punya nilai per epoch, sehingga tidak muncul sebagai garis pada grafik.

## Menampilkan TensorBoard

Tambahkan heading di notebook:

```markdown
## Memeriksa Log TensorBoard

Magic function %tensorboard membaca direktori log yang sudah kita buat,
lalu memvisualisasikan isinya.
```

Jalankan magic command berikut:

```python
%load_ext tensorboard
%tensorboard --logdir drive/MyDrive/Dog\ Vision/logs
```

| Perintah | Fungsi |
| --- | --- |
| `%load_ext tensorboard` | **Memuat ekstensi** TensorBoard ke notebook |
| `%tensorboard --logdir ...` | **Menampilkan** TensorBoard dari folder log |

:::note
Jika muncul pesan `The tensorboard extension is already loaded`, ekstensinya memang sudah dimuat sebelumnya. Pesan ini bukan error. Sesuaikan `MyDrive` dengan nama folder di Drive Anda. Jika menjalankan notebook di komputer sendiri, gunakan lokasi folder `logs` Anda.
:::

### Menulis Path yang Mengandung Spasi

Argumen magic command ini ditulis **seperti perintah di terminal**. Spasi dianggap sebagai pemisah argumen, sehingga spasi di dalam nama folder harus **di-escape** dengan **backslash** (`\`):

| Penulisan | Hasil |
| --- | --- |
| `Dog Vision` | Dibaca sebagai **dua** argumen |
| `Dog\ Vision` | Dibaca sebagai **satu** nama folder |

Cara lain adalah mengapit seluruh path dengan **tanda kutip**:

```python
%load_ext tensorboard
%tensorboard --logdir "drive/MyDrive/Dog Vision/logs"
```

:::tip
Biasakan **mengetik path sendiri** untuk berlatih, walaupun bisa juga disalin dari panel **Files**.
:::

Saat pertama kali dibuka, TensorBoard bisa memerlukan **waktu untuk dimuat**, karena antarmukanya berbentuk grafis.

## Hasil Tampilan TensorBoard

Berikut tampilan tab **Scalars** setelah model dilatih:

![TensorBoard tab Scalars berisi grafik epoch_accuracy dan epoch_loss dari dua training](/img/deeplearning/tensorboard-scalars.png)

Cara membacanya:

| Garis | Run | Data |
| --- | --- | --- |
| **Biru tua** | `20261207-120043` | Training |
| **Merah tua** | `20261207-120043` | Validasi |
| **Biru muda** | `20261207-121427` | Training |
| **Merah muda** | `20261207-121427` | Validasi |

- Sumbu horizontal dimulai dari **0**. Jadi, angka `0` adalah **epoch ke-1**, dan angka `9` adalah **epoch ke-10**.
- Ada garis **pekat** dan garis **samar**. Garis samar adalah **nilai asli**, sedangkan garis pekat sudah **dihaluskan** karena **Smoothing** bernilai `0.6`.
- Untuk melihat nilai asli saja, geser **Smoothing** ke `0`.

:::caution
Karena dihaluskan, ujung garis pekat bisa berbeda dari angka di output training. Gunakan garis samar atau smoothing `0` saat membandingkan angka.
:::

## Mengenal Tampilan TensorBoard

| Bagian | Fungsi |
| --- | --- |
| **Daftar run** (di sisi kiri) | Menampilkan eksperimen. Bisa **diaktifkan atau dimatikan** untuk dibandingkan |
| **Grafik `epoch_loss`** | Loss pada setiap epoch |
| **Grafik `epoch_accuracy`** | Accuracy pada setiap epoch |
| **Tombol muat ulang** | Memperbarui data, misalnya saat model sedang dilatih |

Setiap eksperimen memiliki dua garis: **train** dan **validation**. **Sumbu horizontal** menunjukkan **epoch**, sedangkan sumbu vertikal menunjukkan **nilai metrik**.

:::note
Tata letak dan **warna garis** bisa berbeda antarversi. Perhatikan nama run pada daftarnya, jangan hanya mengandalkan warna.
:::

## Membaca Grafik

| Grafik | Yang Diharapkan |
| --- | --- |
| **Loss** | **Turun** |
| **Accuracy** | **Naik** |

### Mengenali Overfitting

Pada grafik **accuracy**, garis **training** naik jauh lebih tinggi daripada garis **validation**. Selisih yang besar itu menunjukkan model **mempelajari data training terlalu baik**, tetapi belum bisa menggeneralisasi dengan baik.

Nilai asli pada epoch terakhir setiap run:

| Run | Berhenti di | Accuracy Training | Accuracy Validasi | Loss Training | Loss Validasi |
| --- | --- | --- | --- | --- | --- |
| `20261207-120043` | Epoch 7 | 100% | 66% | 0,0766 | 1,3398 |
| `20261207-121427` | Epoch 10 | 100% | 63,5% | 0,0408 | 1,3073 |

Selisih accuracy training dan validasi mencapai sekitar **34 sampai 36 poin persen**.

Salah satu cara yang **mungkin** membantu adalah **menggunakan lebih banyak data**. Kita akan mencobanya nanti.

## Membandingkan Eksperimen

Aktifkan kedua run, lalu bandingkan. Pada grafik di atas, keduanya mengikuti **pola yang hampir sama**: loss terus turun, yang menunjukkan model memang mempelajari sesuatu.

Perbedaannya ada pada **kapan training berhenti**:

| Run | `val_accuracy` Terbaik | Berhenti di |
| --- | --- | --- |
| `20261207-120043` | 66,5% pada epoch 4 | Epoch 7 |
| `20261207-121427` | 64,5% pada epoch 7 | Epoch 10 |

Keduanya berhenti **3 epoch setelah nilai terbaik**, sesuai dengan `patience=3` pada early stopping.

### Mengapa Hasilnya Mirip?

Kedua eksperimen memakai **model, pengaturan, dan data yang sama**. Saat membagi data, kita menetapkan **`random_state=42`**, sehingga pembagian training dan validasinya **sama**.

:::note
Hasilnya mirip, tetapi tidak harus **identik**. `random_state` hanya mengatur **pembagian data**. Urutan data training saat diacak dan bobot awal layer `Dense` tetap bisa berbeda di setiap training.
:::

## Mengapa Pelacakan Eksperimen Berguna?

Misalnya, Anda mengubah pengaturan di `create_model()`, lalu melatihnya lagi. Di TensorBoard, Anda bisa melihat **bagaimana perubahan tersebut memengaruhi hasil**. Jika satu pengaturan **jauh lebih baik**, hal itu akan terlihat.

Semakin banyak eksperimen yang dilakukan, **semakin besar manfaat** pelacakan ini.

:::tip
Nama folder log hanya berisi tanggal dan waktu. **Catat sendiri** perubahan apa yang dibuat pada setiap eksperimen, atau tambahkan keterangan singkat pada nama foldernya.
:::

TensorBoard bisa dipanggil kembali **kapan saja** di notebook setelah eksperimen dijalankan.

## Jika TensorBoard Tidak Menampilkan Data

| Kemungkinan Penyebab | Yang Dilakukan |
| --- | --- |
| Path salah | Periksa nama folder, termasuk spasi |
| Drive belum ter-mount | Mount Google Drive |
| Belum ada log | Latih model dengan callback TensorBoard |
| Log belum terbaca | Tunggu sebentar, lalu muat ulang |
| TensorBoard tidak tampil di browser | Periksa pengaturan **cookie pihak ketiga**, lihat Colaboratory FAQ |

## Langkah Selanjutnya

Kita sudah bisa **melacak eksperimen**. Berikutnya, kita menggunakan model yang sudah dilatih untuk **membuat prediksi**.

```mermaid
flowchart LR
    A[Latih model ✅] --> B[Evaluasi dengan<br/>TensorBoard ✅]
    B --> C[Buat prediksi]
```

## Checklist

- [ ] Folder `logs` sudah berisi hasil eksperimen.
- [ ] TensorBoard sudah tampil di notebook.
- [ ] Grafik **loss** dan **accuracy** sudah diamati.
- [ ] Sudah membandingkan garis **training** dan **validation**.

## Ringkasan

- **TensorBoard** memvisualisasikan log training.
- Spasi pada path perlu **di-escape** atau path-nya diberi **tanda kutip**.
- Akurasi training yang jauh di atas validasi menandakan **overfitting**.
- TensorBoard memudahkan **membandingkan eksperimen**.

## Referensi

- [TensorBoard di notebook](https://www.tensorflow.org/tensorboard/tensorboard_in_notebooks)
- [TensorBoard: Scalars](https://www.tensorflow.org/tensorboard/scalars_and_keras)
- [Colaboratory FAQ](https://research.google.com/colaboratory/faq.html)
