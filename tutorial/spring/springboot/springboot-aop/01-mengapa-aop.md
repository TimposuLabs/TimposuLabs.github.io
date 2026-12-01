---
sidebar_position: 1
title: 'Mengapa Perlu AOP?'
---

## 🧩 Permintaan yang Terus Bertambah

Perpustakaan punya method untuk menambah buku:

```java
public void tambah(Buku buku) {
    database.simpan(buku);
}
```

Lalu datang permintaan: catat log, periksa hak akses, dan ukur lama prosesnya.

```java
public void tambah(Buku buku) {
    log.info("Menambah buku");
    pemeriksaAkses.pastikanPustakawan();
    long mulai = System.nanoTime();

    database.simpan(buku);   // satu-satunya urusan bisnis

    log.info("Selesai dalam {} ns", System.nanoTime() - mulai);
}
```

Permintaan berikutnya: **terapkan ke semua method** di service dan repository.

## 😵 Dua Masalah

| Masalah | Artinya |
| --- | --- |
| **Code tangling** | Satu method bercampur antara urusan bisnis dan urusan tambahan |
| **Code scattering** | Kode tambahan yang sama tersebar di banyak class |

Akibatnya, mengubah format log berarti mengubah banyak file, dan method bisnis menjadi sulit dibaca.

Urusan seperti logging, keamanan, dan transaksi disebut **cross-cutting concern**: dibutuhkan lintas banyak bagian aplikasi.

## 🤔 Bagaimana dengan Cara Lain?

| Cara | Kendala |
| --- | --- |
| Class induk berisi logging | Semua class harus diubah, dan Java hanya mengizinkan satu class induk |
| Memanggil class pembantu | Pemanggilannya tetap harus ditulis di setiap method |

Keduanya mengurangi duplikasi, tetapi method bisnis **masih harus disentuh**.

## 💡 Cara AOP

Kode tambahan ditulis dalam sebuah **aspect**, disertai aturan "terapkan ke method mana". Method bisnis kembali bersih:

```java
public void tambah(Buku buku) {
    database.simpan(buku);
}
```

## ✅ Kegunaan Umum

* Logging dan audit (siapa, melakukan apa, kapan).
* Mengukur waktu eksekusi.
* Pemeriksaan keamanan.
* Transaksi database. `@Transactional` di Spring bekerja dengan mekanisme ini.
* Penanganan exception yang seragam.

## ⚖️ Konsekuensinya

AOP membuat sebagian perilaku **tidak terlihat** di kode yang dibaca. Terlalu banyak aspect membuat alur aplikasi sulit diikuti. Gunakan untuk urusan yang memang lintas bagian, **jangan untuk aturan bisnis utama**, dan beri tahu tim tentang aspect yang aktif.

Ada juga sedikit biaya tambahan saat method dipanggil, sehingga advice sebaiknya **singkat dan ringan**.
