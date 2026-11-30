---
sidebar_position: 31
title: "Mengevaluasi Performa dengan TensorBoard"
---

Selamat, **model pertama kita sudah dilatih**. Langkah berikutnya adalah **mengevaluasi performanya**.

## Hasil dari Output Training

Dari output training di video:

| Data | Accuracy |
| --- | --- |
| **Training** | **100%** |
| **Validasi** | hanya sekitar **63%** |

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
Dog Vision/
└── logs/
    ├── <tanggal-waktu eksperimen 1>/
    └── <tanggal-waktu eksperimen 2>/
```

Di video terdapat dua log: satu dari **training kemarin**, dan satu dari training yang baru saja dilakukan.

## Menampilkan TensorBoard

Tambahkan heading di notebook:

```markdown
## Memeriksa Log TensorBoard

Magic function %tensorboard membaca direktori log yang sudah kita buat,
lalu memvisualisasikan isinya.
```

Jalankan magic command berikut:

```python
%tensorboard --logdir drive/MyDrive/Dog\ Vision/logs
```

:::note
Pastikan ekstensi sudah dimuat dengan `%load_ext tensorboard`. Sesuaikan `MyDrive` dengan nama folder di Drive Anda.
:::

### Menulis Path yang Mengandung Spasi

Argumen magic command ini ditulis **seperti perintah di terminal**. Spasi dianggap sebagai pemisah argumen, sehingga spasi di dalam nama folder harus **di-escape** dengan **backslash** (`\`):

| Penulisan | Hasil |
| --- | --- |
| `Dog Vision` | Dibaca sebagai **dua** argumen |
| `Dog\ Vision` | Dibaca sebagai **satu** nama folder |

Cara lain adalah mengapit seluruh path dengan **tanda kutip**:

```python
%tensorboard --logdir "drive/MyDrive/Dog Vision/logs"
```

:::tip
Biasakan **mengetik path sendiri** untuk berlatih, walaupun bisa juga disalin dari panel **Files**.
:::

Saat pertama kali dibuka, TensorBoard bisa memerlukan **waktu untuk dimuat**, karena antarmukanya berbentuk grafis.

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

```text
accuracy
100% |           ●●●●●●●●  training
     |       ●●●
     |    ●●
 60% |   ●      ○○○○○○○○○  validation
     |  ●   ○○○
     | ● ○○
     +------------------------- epoch
        (ilustrasi, bukan data asli)
```

Salah satu cara yang **mungkin** membantu adalah **menggunakan lebih banyak data**. Kita akan mencobanya nanti.

## Membandingkan Eksperimen

Aktifkan kedua run, lalu bandingkan misalnya **loss training**-nya. Di video, kedua eksperimen mengikuti **pola yang hampir sama**: loss terus turun, yang menunjukkan model memang mempelajari sesuatu.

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
- Rangkuman ini disusun dari catatan belajar kursus *Complete A.I. & Machine Learning, Data Science Bootcamp* (Udemy).
