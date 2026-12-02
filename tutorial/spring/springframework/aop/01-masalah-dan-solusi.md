---
sidebar_position: 1
title: 'Masalah yang Diselesaikan AOP'
---

## 😓 Permintaan yang Terus Bertambah

Bayangkan Anda punya method DAO untuk menyimpan akun:

```java title="Ilustrasi"
public void tambahAkun(Akun akun, String idPengguna) {
    // simpan ke database
}
```

Lalu datang permintaan pertama: *"Tambahkan logging sebelum method DAO berjalan."*

```java title="Ilustrasi"
public void tambahAkun(Akun akun, String idPengguna) {
    // logging
    // simpan ke database
}
```

Permintaan kedua: *"Pastikan pengguna berwenang sebelum method DAO berjalan."*

```java title="Ilustrasi"
public void tambahAkun(Akun akun, String idPengguna) {
    // logging
    // periksa keamanan: apakah idPengguna berwenang?
    // simpan ke database
}
```

Permintaan ketiga: *"Pasang juga di controller dan service."* Anda menyalin kode itu ke semua lapisan. Lalu: *"Terapkan di seluruh sistem, 100 class."*

## 🧶 Dua Masalah

| Masalah | Arti |
| --- | --- |
| **Code tangling** | Kode logging dan keamanan **bercampur** dengan logika bisnis dalam satu method |
| **Code scattering** | Kode yang sama **tersebar** di banyak class. Mengubahnya berarti membuka semua file |

Dengan 3 class masih terasa ringan. Dengan 100 atau 1000 class, ini menyakitkan.

## 🚫 Solusi yang Tidak Cukup

| Usulan | Kekurangan |
| --- | --- |
| **Pewarisan**: buat class induk berisi logging dan keamanan | Semua class harus diubah agar mewarisinya. Java tidak mendukung pewarisan ganda, sehingga tidak berlaku untuk class yang sudah punya induk |
| **Delegasi**: panggil `LoggingManager` dan `SecurityManager` | Setiap class tetap harus diubah. Fitur baru seperti audit tetap menuntut perubahan di semua class. Masalahnya hanya berpindah tempat |

## 💡 Solusi: Aspect

**Aspect** adalah class yang membungkus logika lintas bidang (*cross-cutting concern*): fungsi infrastruktur yang dibutuhkan banyak bagian aplikasi, seperti logging dan keamanan.

Alurnya:

1. Tulis logika itu **sekali**, di satu class aspect.
2. Terapkan ke class atau method tertentu lewat **konfigurasi**.
3. Kode bisnis tidak berubah.

```
                ┌────────────────────────┐
  Pemanggil ──► │  Proxy                 │ ──► Target
                │  (logging, keamanan,   │     (kode bisnis
                │   audit ...)           │      saja)
                └────────────────────────┘
```

Pemanggil tidak tahu ada aspect. Seperti menelepon teman yang percakapannya dipantau diam-diam, hanya saja pemantau ini membantu: mencatat log, memeriksa keamanan, dan mengaudit.

## ✅ Manfaat

* Kode aspect berada di **satu class**, mudah diubah.
* Kode bisnis **lebih bersih**: `tambahAkun` cukup menyimpan ke database.
* **Dapat dikonfigurasi**: aspect bisa dipasang atau dilepas tanpa menyentuh kode bisnis.

## 🧰 Kegunaan Umum

| Kegunaan | Contoh |
| --- | --- |
| Logging | Mencatat setiap pemanggilan method |
| Keamanan | Memeriksa wewenang sebelum method berjalan |
| Transaksi | `@Transactional` pada Spring memakai AOP |
| Audit | Siapa, apa, kapan, dan di mana sebuah method dipanggil |
| Penanganan exception | Mencatat exception lalu memberi tahu tim lewat SMS atau email |
| Manajemen API | Berapa kali method dipanggil, jam sibuk, pengguna teratas |

## ⚖️ Kekurangan

* Terlalu banyak aspect membuat **alur aplikasi sulit diikuti**. Kode utama tidak lagi menunjukkan semua yang terjadi, sehingga Anda harus membuka aspect dan konfigurasinya. Dalam tim besar, perlu aturan siapa yang membuat dan memasang aspect.
* Ada **biaya kinerja kecil** karena aspect dijalankan saat program berjalan. Dengan aspect yang sedikit dan ringan, biasanya tidak terasa. Aspect yang berat dan banyak akan terasa.

Gunakan AOP secukupnya, dan timbang untung-ruginya. AOP dipakai pada banyak proyek besar, dan terbukti andal.
