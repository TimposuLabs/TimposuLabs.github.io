---
sidebar_position: 1
title: 'Pengenalan Mocking'
---

## 🤔 Masalahnya

Aplikasi umumnya tersusun berlapis:

```
Service  ->  DAO / Repository  ->  Database
```

Kita ingin menguji **Service**, tetapi Service bergantung pada DAO yang berhubungan dengan database. Jika memakai DAO asli, test membutuhkan database yang menyala, konfigurasi koneksi, tabel, dan data. Test menjadi lambat dan rapuh, dan sudah termasuk **integration test**.

## 🎭 Test Double

Solusinya adalah mengganti dependensi asli dengan **test double**, yaitu objek pengganti. Perannya mirip pemeran pengganti saat latihan teater: ia memberikan jawaban sesuai naskah yang kita tentukan.

```
Service  ->  DAO tiruan (mock)
```

Kita cukup mengatur: *"jika method ini dipanggil, kembalikan nilai ini."* Teknik ini disebut **mocking**.

## 👍 Manfaat Mocking

* Menguji sebuah class **secara terpisah** (*isolation*).
* Menguji **interaksi** class tersebut dengan dependensinya: method apa yang dipanggil, dengan argumen apa, dan berapa kali.
* Tidak membutuhkan database, REST API, atau layanan luar yang sulit disiapkan.
* Mudah mensimulasikan **kondisi gagal**, misalnya koneksi terputus.

:::warning
Mock hanya menjawab sesuai yang kita tulis. Test dengan mock **tidak membuktikan** bahwa query database atau komunikasi dengan API sudah benar. Bagian tersebut tetap perlu diuji dengan integration test.
:::

## 🧰 Mockito

Di Java tersedia beberapa library mocking, misalnya **Mockito**, EasyMock, dan JMock. Kita memakai **Mockito**, yang sudah termasuk dalam `spring-boot-starter-test`.

## 📌 Struktur Test dengan Mock

| Tahap | Yang dilakukan |
| --- | --- |
| **Setup** | Menentukan jawaban mock (*stubbing*) |
| **Execute** | Memanggil method yang diuji |
| **Assert** | Memeriksa hasilnya |
| **Verify** | (Opsional) Memeriksa pemanggilan method pada mock |
