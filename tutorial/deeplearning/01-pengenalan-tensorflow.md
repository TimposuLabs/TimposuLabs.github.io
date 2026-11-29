---
sidebar_position: 2
title: "Pengenalan TensorFlow"
---

![Logo TensorFlow](https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/TensorFlow_logo.svg/3840px-TensorFlow_logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail)

Pada bagian ini kita mulai mempelajari **Deep Learning** menggunakan **TensorFlow**.

Alur kerjanya tetap sama dengan project Machine Learning pada umumnya, yaitu **6 langkah pemodelan Machine Learning**:

1. **Problem Definition**: masalah apa yang ingin diselesaikan?
2. **Data**: data apa yang kita miliki?
3. **Evaluation**: bagaimana cara mengukur keberhasilan?
4. **Features**: informasi apa yang ada di dalam data?
5. **Modelling**: model apa yang sebaiknya digunakan?
6. **Experimentation**: apa yang bisa dicoba untuk memperbaiki hasil?

Perbedaan utamanya ada pada **tools** yang digunakan. Selain TensorFlow, kita juga akan memakai **Google Colab** sebagai lingkungan kerja.

:::info
Deep Learning berkembang sangat cepat. Praktik terbaiknya belum semapan library seperti **Scikit-Learn**, yang sudah digunakan lebih dari 10 tahun. Karena itu, banyak eksperimen yang perlu dilakukan. Periksa juga versi TensorFlow yang Anda gunakan, karena API-nya bisa berbeda antarversi.
:::

## Apa Itu TensorFlow?

**TensorFlow** adalah library untuk **komputasi numerik** dan **Deep Learning**.

- Awalnya dikembangkan **Google** untuk kebutuhan internal.
- Sekarang bersifat **open source**, sehingga siapa pun dapat menggunakan dan berkontribusi.
- **TensorFlow 2.0** (dirilis tahun 2019) membawa banyak perbaikan berdasarkan masukan komunitas.

TensorFlow digunakan untuk membangun **neural network** yang mencari pola, terutama pada **data tidak terstruktur**. TensorFlow juga membantu mengevaluasi apakah prediksi model tersebut benar atau salah.

### Data Terstruktur vs Tidak Terstruktur

![Perbandingan data terstruktur berupa tabel dengan data tidak terstruktur berupa foto, audio, dan teks](/img/deeplearning/data-terstruktur-vs-tidak.svg)

| Jenis Data | Bentuk | Contoh | Pilihan Model yang Umum |
| --- | --- | --- | --- |
| **Terstruktur** | Tabel dengan baris dan kolom | Spreadsheet, DataFrame | Random Forest, CatBoost, XGBoost |
| **Tidak terstruktur** | Tidak berbentuk tabel | Foto, audio, teks bahasa alami | Deep Learning, Transfer Learning |

## Mengapa Menggunakan TensorFlow?

- Kita dapat menulis kode Deep Learning yang **cepat** dengan **Python**.
- Kode dapat dijalankan di **CPU** maupun **GPU**.
- Tersedia akses ke banyak **model Deep Learning siap pakai** (*pre-trained model*).
- Mencakup **seluruh alur kerja**: preprocessing data, pemodelan, hingga deployment.
- Awalnya dipakai di internal Google, dan kini dapat digunakan oleh siapa saja.

## Apa Itu GPU?

**GPU (Graphics Processing Unit)** adalah prosesor yang jauh lebih cepat daripada CPU untuk **komputasi numerik** dalam skala besar, seperti pada Deep Learning.

Machine Learning pada dasarnya adalah proses:

1. mengubah data menjadi angka,
2. lalu mencari pola di dalam angka tersebut.

![Gambaran sederhana perbedaan jumlah core pada CPU dan GPU](/img/deeplearning/cpu-vs-gpu.svg)

GPU mempercepat proses pencarian pola itu. Inilah alasan kita menggunakan **Google Colab**, karena Colab menyediakan akses ke GPU. Cara penggunaannya mirip dengan **Jupyter Notebook**.

## Apa Itu Deep Learning dan Neural Network?

**Deep Learning** adalah salah satu bentuk Machine Learning. Algoritma yang umumnya dimaksud saat membahas Deep Learning adalah **Neural Network**.

Sama seperti model Machine Learning lain, alurnya adalah:

```mermaid
flowchart LR
    A[Input<br/>foto anjing] --> B[Ubah menjadi angka]
    B --> C[Neural Network<br/>mempelajari pola]
    C --> D[Output<br/>ras: Labrador]
```

![Struktur neural network dengan input layer, beberapa hidden layer, dan output layer](/img/deeplearning/neural-network.svg)

Neural network terdiri dari banyak **node**. Secara sederhana, setiap node dapat dibayangkan sebagai **model kecil** yang mempelajari sebagian pola, lalu menghubungkannya dengan **label**.

Contohnya saat mengenali ras anjing, sebagian node mungkin mengenali pola kaki dan sebagian lain mengenali pola mata. Gabungan pola tersebut digunakan untuk menentukan rasnya.

:::note
Contoh "node mengenali kaki atau mata" hanyalah penyederhanaan. Pada praktiknya, pola yang dipelajari tiap node ditentukan sendiri oleh model saat training dan tidak selalu mudah ditafsirkan manusia.
:::

### Mengapa Disebut "Deep"?

Kata **deep** merujuk pada penggunaan **banyak layer** (lapisan) di dalam neural network.

Dengan menambah layer, model **berpotensi** mengenali pola yang lebih banyak dan lebih kompleks. Namun, lebih banyak layer **tidak otomatis lebih baik**. Susunan terbaik biasanya ditemukan melalui **eksperimen** (*trial and error*).

## Contoh Masalah Deep Learning

![Ilustrasi classification, sequence to sequence, dan object detection](/img/deeplearning/jenis-masalah-deep-learning.svg)

| Jenis Masalah | Penjelasan | Contoh |
| --- | --- | --- |
| **Classification** | Menentukan kategori dari suatu data | Mengenali ras anjing, mendeteksi email spam |
| **Sequence to Sequence (Seq2Seq)** | Mengubah satu urutan menjadi urutan lain | Terjemahan bahasa, suara menjadi teks atau perintah |
| **Object Detection** | Mengenali objek **sekaligus lokasinya** di dalam gambar | Kamera pada mobil otonom |

Masih banyak jenis masalah lain, tetapi tiga di atas termasuk yang sering dijumpai.

## Apa Itu Transfer Learning?

**Transfer Learning** adalah teknik memanfaatkan **pola yang sudah dipelajari suatu model** untuk menyelesaikan masalah lain yang relevan.

Melatih model pengenal ras anjing **dari nol** bisa membutuhkan **biaya dan waktu** yang besar. Sebagai gantinya, kita dapat menggunakan model yang sudah dilatih mengenali berbagai objek pada gambar, lalu menyesuaikannya dengan masalah kita.

![Transfer learning memakai ulang pola dari model pre-trained untuk klasifikasi ras anjing](/img/deeplearning/transfer-learning.svg)

Pada project ini, model siap pakai akan diambil dari **TensorFlow Hub**.

## Workflow TensorFlow

Workflow TensorFlow mirip dengan workflow Scikit-Learn. Bedanya, kali ini kita menggunakan data tidak terstruktur.

![Perbandingan enam langkah workflow Scikit-Learn dan workflow TensorFlow](/img/deeplearning/workflow-scikitlearn-tensorflow.webp)

Pada gambar, melatih model dan membuat prediksi digabung dalam satu langkah. Pada diagram berikut, keduanya dipisah, sehingga workflow TensorFlow menjadi tujuh langkah:

```mermaid
flowchart TD
    A[1. Siapkan data<br/>ubah menjadi tensor] --> B[2. Pilih model<br/>dari TensorFlow Hub]
    B --> C[3. Latih model<br/>fit ke data]
    C --> D[4. Buat prediksi]
    D --> E[5. Evaluasi model]
    E --> F[6. Tingkatkan hasil<br/>lewat eksperimen]
    F --> G[7. Simpan dan muat ulang model]
```

:::tip
Inti dari tahap persiapan data adalah **mengubah data menjadi tensor**, yaitu susunan angka multidimensi. Dari istilah inilah nama **TensorFlow** berasal.
:::

## Apa yang Akan Dipelajari?

Kita akan mengerjakan project **multiclass classification** secara *end-to-end*:

- melakukan preprocessing data gambar menjadi tensor,
- memilih model Deep Learning,
- melatih model dengan data,
- membuat prediksi,
- mengevaluasi hasil prediksi,
- menyimpan dan memuat kembali model,
- membuat prediksi pada gambar milik sendiri.

## Project: Identifikasi Ras Anjing

Project yang digunakan adalah **Dog Breed Identification** dari **Kaggle**.

**Tujuannya:** menentukan ras anjing dari sebuah gambar.

Project ini termasuk **multiclass classification** karena pilihan kelasnya **lebih dari dua**.

| Tipe Klasifikasi | Jumlah Kelas | Contoh |
| --- | --- | --- |
| **Binary** | 2 | Spam atau bukan spam |
| **Multiclass** | Lebih dari 2 | Banyak ras anjing |

## Tips Saat Belajar

Kita akan mempelajari konsep dan kode sekaligus melalui project. Jika menemui kesulitan:

1. **Ikuti dan tulis kodenya.** Jika ragu, jalankan saja kodenya.
2. **Coba sendiri** dan lakukan eksperimen.
3. **Baca docstring.** Di Google Colab, gunakan `Ctrl + Shift + Space` (Windows/Linux) atau `Cmd + Shift + Space` (macOS).
4. **Cari referensi** di dokumentasi TensorFlow atau Stack Overflow.
5. **Coba lagi** dengan informasi yang sudah ditemukan.
6. **Bertanya** kepada komunitas jika masih buntu.

## Ringkasan

- **TensorFlow** adalah library open source dari Google untuk komputasi numerik dan Deep Learning.
- **Deep Learning** menggunakan neural network dengan banyak layer, dan cocok untuk data tidak terstruktur.
- **GPU** mempercepat komputasi, dan dapat diakses melalui **Google Colab**.
- **Transfer Learning** memanfaatkan pola dari model yang sudah dilatih.
- Data perlu diubah menjadi **tensor** sebelum diproses model.
- Project pertama kita adalah **klasifikasi ras anjing** (multiclass classification).

## Referensi

- [Dokumentasi TensorFlow](https://www.tensorflow.org/)
- [Google Colab](https://colab.research.google.com/)
- [Kaggle: Dog Breed Identification](https://www.kaggle.com/c/dog-breed-identification)
- Rangkuman ini disusun dari catatan belajar kursus *Complete A.I. & Machine Learning, Data Science Bootcamp* (Udemy).
