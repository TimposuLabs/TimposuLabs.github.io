---
sidebar_position: 11
title: 'Ringkasan dan Troubleshooting'
---

## 🗺️ Peta Proyek

| File | Lapisan | Tugas |
| --- | --- | --- |
| `WebAppInitializer` | Konfigurasi | Mendaftarkan `DispatcherServlet` dan dua konteks |
| `DatabaseConfig` | Konfigurasi | Pool koneksi, `SessionFactory`, transaksi |
| `WebConfig` | Konfigurasi | View resolver, resource statis, alamat awal |
| `Peserta` | Entity | Pemetaan ke tabel |
| `PesertaDaoImpl` | DAO | Query Hibernate |
| `PesertaServiceImpl` | Service | Batas transaksi |
| `PesertaController` | Controller | Request dan pemilihan view |
| `*.jsp` | View | Tampilan |

## 🔀 Alamat yang Tersedia

| Metode | Alamat | Fungsi |
| --- | --- | --- |
| `GET` | `/` | Dialihkan ke daftar |
| `GET` | `/peserta/daftar` | Daftar, boleh dengan `kata` dan `urut` |
| `GET` | `/peserta/tambah` | Formulir kosong |
| `GET` | `/peserta/ubah?id=` | Formulir terisi |
| `POST` | `/peserta/simpan` | Menyimpan baru atau perubahan |
| `POST` | `/peserta/hapus` | Menghapus |

## 🆚 Perbedaan dengan Kursus Lama

| Kursus | Seri ini | Alasan |
| --- | --- | --- |
| XML dan `web.xml` | Konfigurasi Java | Lebih ringkas dan diperiksa compiler |
| c3p0 | HikariCP | Pool yang umum dipakai sekarang |
| `saveOrUpdate` | `merge` | `saveOrUpdate` sudah dihapus dari Hibernate 7 |
| Hapus lewat `GET` | Hapus lewat `POST` | `GET` seharusnya tidak mengubah data |
| Password di XML | Environment variable | Password tidak ikut tersimpan di repositori |
| Tomcat | Plugin Jetty | Tanpa memasang server terpisah |
| `orm.hibernate5` | `orm.jpa.hibernate` | Lokasi class di Spring 7 |

## 💥 Troubleshooting

| Gejala atau pesan | Periksa |
| --- | --- |
| Halaman `503` dan aplikasi tidak mulai | Lihat log di terminal. Pada percobaan tanpa `DB_PASSWORD`, aplikasi gagal dimulai. Pastikan variabelnya disetel di terminal yang sama dengan `mvn jetty:run` |
| `Access denied for user` | Password salah, atau user belum diberi hak pada database |
| `Could not obtain transaction-synchronized Session` | Method service belum bertanda `@Transactional`, atau `@EnableTransactionManagement` belum ada |
| Import `LocalSessionFactoryBean` merah | Paketnya `org.springframework.orm.jpa.hibernate`, dan `spring-orm` harus ada di `pom.xml` |
| `Unknown entity` atau `... is not mapped` | Entity berada di luar paket yang dipindai `setPackagesToScan` |
| Halaman `404` | Alamat salah, atau controller berada di luar paket yang dipindai `WebConfig` |
| CSS tidak termuat | Periksa `addResourceHandlers` dan lokasi file di `webapp/resources/css` |
| `NullPointerException` pada pencarian | Pemeriksaan `urut != null` sebelum `Set.contains` |
| Data dobel setelah refresh | Controller menampilkan halaman langsung dari `POST`, bukan `redirect:` |
| Kolom lain jadi kosong setelah diubah | `merge` menimpa dengan nilai kosong. Salin hanya field yang boleh diubah |
| Banyak peringatan `scanned from multiple locations` | Dua JAR JSTL berisi class yang sama. Pada percobaan tidak mengganggu |
| Perubahan kode tidak terlihat | Hentikan Jetty dengan `Ctrl + C`, lalu jalankan ulang |

## ✅ Praktik yang Baik

* Pisahkan lapisan, dan mulai transaksi di **service**.
* Gunakan `POST` untuk setiap perubahan data, dengan pola Post-Redirect-Get.
* Gunakan parameter pada query, dan daftar putih untuk nama kolom.
* Escape semua data yang ditampilkan di halaman.
* Jangan menyimpan password di kode. Untuk produksi, tambahkan validasi, login, dan perlindungan CSRF.
* Jangan memakai `hibernate.hbm2ddl.auto` di database yang penting.

## 🏋️ Latihan

1. Tambahkan validasi pada formulir: nama depan wajib diisi, dan email harus berformat benar. Lihat [validasi form](/spring/springframework/spring-mvc/validasi).
2. Tambahkan kolom pencarian berdasarkan email.
3. Tambahkan pengurutan menurun saat judul kolom diklik dua kali.
4. Tampilkan pesan "Data tersimpan" setelah menyimpan, dengan `RedirectAttributes`.

## ➡️ Selanjutnya

Materi berikutnya pada kursus ini adalah **AOP** (*Aspect-Oriented Programming*), yaitu cara menambahkan perilaku seperti pencatatan log pada banyak method tanpa mengubah kodenya.
