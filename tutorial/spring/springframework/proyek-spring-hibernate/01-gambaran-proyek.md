---
sidebar_position: 1
title: 'Gambaran Proyek dan Data Contoh'
---

## 🎯 Yang Akan Dibangun

Satu halaman daftar peserta dengan fitur:

| Fitur | Cara kerja |
| --- | --- |
| Daftar | Menampilkan semua peserta dalam tabel |
| Tambah | Formulir kosong, lalu menyimpan peserta baru |
| Ubah | Formulir terisi data lama, lalu menyimpan perubahan |
| Hapus | Menghapus peserta |
| Cari dan urutkan | Menyaring berdasarkan nama dan mengurutkan kolom |

## 🧱 Arsitektur Berlapis

```
Browser
   │  HTTP
   ▼
Controller      menerima request, memilih view
   │
   ▼
Service         satu unit kerja, tempat transaksi dimulai
   │
   ▼
DAO             berbicara dengan Hibernate
   │
   ▼
Database MySQL
```

| Lapisan | Anotasi | Tugas |
| --- | --- | --- |
| Controller | `@Controller` | Menangani request web |
| Service | `@Service` | Logika dan batas transaksi |
| DAO | `@Repository` | Query ke database lewat Hibernate |

Setiap lapisan hanya mengenal lapisan di bawahnya. Alasan memisahkannya dibahas di [bab Service](/spring/springframework/proyek-spring-hibernate/service-dan-transaksi).

## 🗄️ Data Contoh

Jika Anda sudah mengerjakan seri [Hibernate CRUD](/spring/springframework/hibernate-crud), database `pelatihan` dan tabel `peserta` sudah ada. Lewati bagian pembuatan, lalu pastikan tabelnya berisi beberapa baris.

Jika belum, jalankan sebagai administrator MySQL. **Ganti `GANTI_PASSWORD`** dengan password pilihan Anda.

```sql title="setup.sql"
CREATE DATABASE pelatihan CHARACTER SET utf8mb4;

CREATE USER 'latihan'@'localhost' IDENTIFIED BY 'GANTI_PASSWORD';
GRANT ALL PRIVILEGES ON pelatihan.* TO 'latihan'@'localhost';

USE pelatihan;

CREATE TABLE peserta (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_depan VARCHAR(50),
    nama_belakang VARCHAR(50),
    email VARCHAR(100)
);

INSERT INTO peserta (nama_depan, nama_belakang, email) VALUES
('Budi', 'Santoso', 'budi@example.com'),
('Ani', 'Wijaya', 'ani@example.com'),
('Citra', 'Lestari', 'citra@example.com'),
('Dewi', 'Anggraini', 'dewi@example.com'),
('Eko', 'Prasetyo', 'eko@example.com');
```

## 🔐 Password lewat Environment Variable

Seperti pada seri Hibernate, password **tidak ditulis di kode**. Setel `DB_PASSWORD` di terminal yang akan menjalankan aplikasi.

PowerShell:

```powershell
$env:DB_PASSWORD = "GANTI_PASSWORD"
```

Git Bash, macOS, atau Linux:

```bash
export DB_PASSWORD='GANTI_PASSWORD'
```

## 🧪 Uji Koneksi Dulu

Kursus lama menyediakan satu servlet khusus untuk menguji koneksi database. Di sini cukup uji dengan klien MySQL:

```bash
mysql -u latihan -p pelatihan -e "select count(*) from peserta"
```

Jika angka muncul, database dan user siap. Jika gagal, perbaiki dulu sebelum melanjutkan, karena masalahnya belum menyangkut Spring maupun Hibernate.
