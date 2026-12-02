---
sidebar_position: 1
title: 'Apa itu REST Web Service?'
---

## 🌦️ Masalah yang Ingin Diselesaikan

Anda membuat aplikasi yang menampilkan **laporan cuaca** sebuah kota. Aplikasi Anda tidak punya data cuaca sendiri, karena data itu berubah setiap saat. Data harus diambil dari **layanan eksternal** milik pihak lain.

| Bagian | Peran |
| --- | --- |
| **Aplikasi cuaca** (milik Anda) | *Client*. Mengirim nama kota |
| **Weather service** (milik pihak ketiga) | *Server*. Membalas dengan laporan cuaca |

Dari situ muncul tiga pertanyaan:

| Pertanyaan | Jawaban |
| --- | --- |
| Bagaimana terhubung ke layanannya? | Lewat panggilan **REST API** melalui **HTTP** |
| Bahasa pemrograman apa yang dipakai? | **Bebas**. REST tidak bergantung pada bahasa |
| Format datanya? | Apa saja, umumnya **XML** atau **JSON**. JSON paling populer |

**REST** singkatan dari *Representational State Transfer*: pendekatan ringan untuk komunikasi antar aplikasi.

## 🔑 Bebas Bahasa

Karena REST tidak bergantung pada bahasa, penyedia layanan cukup menyediakan data. Siapa pun boleh membuat klien dengan bahasa apa pun:

* aplikasi web Spring MVC (Java),
* aplikasi C#,
* aplikasi iPhone dengan Swift.

Ini memberi fleksibilitas di sisi klien maupun di sisi server.

## 🌍 Contoh Nyata: OpenWeatherMap

Kursus memakai layanan cuaca gratis **OpenWeatherMap**. Anda mengirim nama kota (boleh ditambah kode negara, bila nama kotanya pasaran), dan layanan membalas dengan **JSON**. Isinya kurang lebih seperti ini (disederhanakan, hanya sebagai ilustrasi):

```json
{
  "name": "London",
  "main": {
    "temp": 12.4,
    "temp_min": 10.1,
    "temp_max": 14.0,
    "humidity": 81
  }
}
```

JSON adalah kumpulan pasangan nama dan nilai. Aplikasi Anda mem-*parse* teks itu lalu memakainya.

## 🧩 Skenario Lain

| Aplikasi klien | Layanan | Permintaan | Respons |
| --- | --- | --- | --- |
| Konverter mata uang | Currency service | Konversi sejumlah dolar AS ke rupee | Nilai hasil konversi |
| Tiket bioskop | Movie ticket service | Film, lokasi, dan jam | Daftar hasil pencarian |
| **CRM** (Customer Relationship Management) | CRM service | Ambil daftar customer | Daftar customer sebagai JSON |

Skenario terakhir itulah yang akan kita bangun dari nol pada bab 11 sampai 16: **layanan CRM yang mengirim data customer sebagai JSON**. Klien yang memakainya bebas: aplikasi web, aplikasi mobile, atau yang lain.

Kasus ini nyata. Salesforce, platform CRM yang sangat besar, menyediakan REST API untuk data customer.

## 🔎 Mencari REST API Lain

Situs **ProgrammableWeb** mengumpulkan banyak API (film, cuaca, buku, tiket olahraga, dan lainnya), sebagian gratis dan sebagian berbayar. Cocok untuk bahan latihan.

## 🏷️ Istilah yang Sering Tertukar

REST API, RESTful API, REST web service, RESTful web service, REST service, RESTful service: pada praktiknya semuanya **berarti sama**. Anda membuat sebuah layanan dengan *endpoint* tertentu, yang memberi data berdasarkan permintaan. Jangan terjebak membedakan istilahnya.

## ✅ Ringkasan

* REST adalah cara ringan untuk aplikasi saling berkomunikasi lewat **HTTP**.
* Tidak bergantung pada bahasa pemrograman klien maupun server.
* Format data umumnya **JSON**.
* Seri ini membangun sisi **server**-nya dengan Spring.

Bab berikutnya membahas JSON dan Jackson, pustaka yang dipakai Spring untuk mengubah data Java menjadi JSON dan sebaliknya.
