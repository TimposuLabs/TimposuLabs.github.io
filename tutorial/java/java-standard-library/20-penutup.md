---
sidebar_position: 21
title: 'Penutup Java Standard Library'
---

## 📌 Ringkasan Konsep

| Kebutuhan | Pilihan utama |
| --- | --- |
| Menangani `null` dan validasi | `Objects` |
| Konversi teks dan angka | Wrapper class |
| Menyusun teks | `StringBuilder`, `StringJoiner` |
| Mencari pola teks | `Pattern`, `Matcher` |
| Angka besar dan desimal presisi | `BigInteger`, `BigDecimal` |
| Menampilkan angka | `NumberFormat`, `DecimalFormat`, `Locale` |
| Tanggal dan waktu | `java.time` |
| Angka acak dan ID | `Random`, `SecureRandom`, `UUID` |
| File dan folder | `Path`, `Files` |
| Membaca data bertahap | `Reader`, `InputStream` |
| Konfigurasi | `Properties` |
| Encoding dan digest | `Base64`, `MessageDigest` |
| Lingkungan program | `System`, `Runtime` |
| Catatan kejadian | `Logger` |
| Komunikasi HTTP | `HttpClient` |

## ✅ Cek Pemahaman

Coba jawab tanpa melihat materi:

1. Mengapa `BigDecimal` sebaiknya dibuat dari `String`?
2. Apa perbedaan `Period` dan `Duration`?
3. Kapan harus memakai `SecureRandom`?
4. Mengapa hasil `Files.list` perlu ditutup?
5. Apakah Base64 dapat merahasiakan data?
6. Apakah `HttpClient` melempar exception saat menerima status 404?

## 🧭 Topik Lanjutan

Standard Library masih sangat luas. Beberapa topik yang layak dipelajari berikutnya:

* **Concurrency**: thread, `ExecutorService`, `CompletableFuture`, dan virtual thread;
* **JDBC** untuk akses database;
* **Socket** untuk pemrograman jaringan;
* **Reflection** dan **annotation**.

## ➡️ Belajar Apa Selanjutnya?

| Materi | Manfaat |
| --- | --- |
| [Java Generic](/java/java-generic) | Memahami tipe pada API seperti `HttpResponse<T>` |
| [Java Collection](/java/java-collection) | Menyimpan dan mengolah kumpulan data |
| [Java Lambda](/java/java-lambda) | Memahami `Supplier` dan lambda yang dipakai banyak API |
| [Java Stream](/java/java-stream) | Memproses data secara deklaratif |
| [Apache Maven](/java/maven) | Mengelola project dan dependency |
| [Java Unit Test](/java/java-unit-test) | Memastikan kode bekerja sesuai harapan |

## 🎯 Penutup

Anda tidak perlu menghafal seluruh API. Yang lebih penting adalah mengetahui **apa yang sudah tersedia**, lalu membuka dokumentasinya saat dibutuhkan.
