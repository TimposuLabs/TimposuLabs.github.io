---
sidebar_position: 3
---

# Regression (Time Series)

## 1. Pengantar Regression

Setelah mempelajari klasifikasi (*Classification*), kita akan melanjutkan ke jenis permasalahan Machine Learning lainnya, yaitu **Regression**.

Jika klasifikasi digunakan untuk memprediksi kategori atau kelas, regression digunakan untuk memprediksi nilai numerik yang bersifat kontinu.

Contoh penerapan regression dalam kehidupan sehari-hari:

- Memprediksi harga rumah berdasarkan lokasi, luas bangunan, dan jumlah kamar.
- Memperkirakan harga kendaraan berdasarkan tahun produksi dan kondisi kendaraan.
- Memprediksi pendapatan berdasarkan berbagai karakteristik bisnis.
- Memperkirakan kebutuhan penjualan berdasarkan data historis.

Perbedaan utamanya adalah classification menghasilkan prediksi berupa kelas, sedangkan regression menghasilkan prediksi berupa angka.

## 2. Pengantar Time Series

Salah satu penerapan regression yang menarik adalah **Time Series Forecasting**, yaitu proses menganalisis data berdasarkan urutan waktu untuk memperkirakan nilai pada masa mendatang.

Data time series dikumpulkan berdasarkan interval waktu tertentu, misalnya setiap jam, hari, minggu, bulan, atau tahun.

Contoh penerapannya:

- Memprediksi harga saham pada periode berikutnya.
- Memperkirakan penjualan produk bulan depan.
- Memprediksi jumlah pengunjung website setiap hari.
- Memperkirakan kebutuhan listrik berdasarkan pola penggunaan.
- Menganalisis perubahan suhu dan kondisi cuaca.

![Time Series](https://www.researchgate.net/publication/394556056/figure/fig2/AS:11431281596612740@1755595180455/Future-Prediction-The-figure-above-presents-a-visualization-of-quantity-predictions-based.png)

Dalam time series, pola historis menjadi informasi penting untuk memahami perubahan data dari waktu ke waktu. Pola tersebut dapat mencakup tren, musiman (*seasonality*), dan fluktuasi.

## 3. Perbedaan Regression dan Time Series

| Aspek | Regression | Time Series |
|---|---|---|
| Fokus | Memprediksi nilai numerik | Memprediksi nilai berdasarkan urutan waktu |
| Data | Fitur dan target | Data yang memiliki dimensi waktu |
| Contoh | Prediksi harga rumah | Prediksi harga rumah dari waktu ke waktu |
| Tujuan | Memperkirakan suatu nilai | Memperkirakan nilai pada periode mendatang |

Regression dapat menggunakan berbagai fitur untuk memprediksi nilai. Sementara itu, time series secara khusus memperhatikan urutan waktu dan pola historis.

:::warning
**Hal penting**: Time Series Forecasting dapat menggunakan pendekatan regression, tetapi tidak semua regression merupakan Time Series.
:::

## 4. Kesimpulan

Regression dan Time Series merupakan bagian penting dalam Machine Learning yang digunakan untuk memprediksi nilai numerik.

Melalui materi berikutnya, kita akan mempelajari bagaimana data numerik dapat digunakan untuk membangun model prediksi, memahami pola perubahan data, dan membuat perkiraan berdasarkan informasi historis.

Dengan demikian, kita akan memperluas pemahaman Machine Learning dari sekadar memprediksi kategori menjadi memprediksi nilai dan perubahan di masa mendatang.
