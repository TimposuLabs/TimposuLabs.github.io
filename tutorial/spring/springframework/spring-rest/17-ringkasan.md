---
sidebar_position: 17
title: 'Ringkasan dan Troubleshooting'
---

## 🗺️ Peta Konsep

| Konsep | Penjelasan |
| --- | --- |
| **REST** | Komunikasi antar aplikasi lewat HTTP, bebas bahasa, datanya umumnya JSON |
| **Resource** | Entitas utama pada alamat, bentuk jamak: `/api/customers` |
| **HTTP method** | Aksi: `POST` create, `GET` read, `PUT` update, `DELETE` delete |
| **JSON dan Jackson** | Jackson mengubah JSON dan POJO, lewat getter dan setter. Spring memanggilnya otomatis |
| **`@RestController`** | Controller yang hasilnya ditulis ke body respons |
| **`@PathVariable`** | Nilai pada alamat, misalnya `/customers/{customerId}` |
| **`@RequestBody`** | Body request (JSON) menjadi POJO |
| **`ResponseEntity`** | Pembungkus respons: body, header, dan kode status |
| **`@ExceptionHandler`** | Penangan exception |
| **`@ControllerAdvice`** | Penangan exception global untuk semua controller |

## 📍 Endpoint pada Proyek CRM

| Method | Alamat | Body request | Hasil |
| --- | --- | --- | --- |
| `GET` | `/api/customers` | Tidak ada | Daftar customer |
| `GET` | `/api/customers/{customerId}` | Tidak ada | Satu customer, atau 404 |
| `POST` | `/api/customers` | JSON tanpa `id` | Customer dengan ID baru |
| `PUT` | `/api/customers` | JSON dengan `id` | Customer yang diperbarui |
| `DELETE` | `/api/customers/{customerId}` | Tidak ada | Pesan konfirmasi, atau 404 |

## 🆚 Perbedaan dengan Kursus

| Kursus | Seri ini |
| --- | --- |
| Jackson 2: `com.fasterxml.jackson.databind.ObjectMapper` | Jackson 3: `tools.jackson.databind.ObjectMapper` |
| `mapper.enable(SerializationFeature.INDENT_OUTPUT)` | `JsonMapper.builder().enable(...).build()`: mapper tak bisa diubah |
| Properti JSON tak dikenal menyebabkan galat | Diabaikan secara bawaan. `FAIL_ON_UNKNOWN_PROPERTIES` bisa dinyalakan |
| Properti JSON mengikuti urutan field | Properti JSON diurutkan menurut abjad |
| `session.saveOrUpdate()`, ID nol berarti baru | Dihapus di Hibernate 7. `persist` jika `id` `null`, `merge` jika ada |
| `setId(0)` pada `POST` | `setId(null)` |
| c3p0 | HikariCP |
| `@PostConstruct` dari JDK | `jakarta.annotation-api` |
| Tomcat, welcome file otomatis | Jetty: `/` perlu diarahkan ke `index.jsp` lewat `addViewControllers` |
| Postman | `curl` (langkah Postman tetap dijelaskan) |

## 💥 Troubleshooting

| Gejala | Periksa |
| --- | --- |
| `http://localhost:8080/` menjawab 404 | Tidak ada endpoint untuk `/`. Tambahkan `addViewControllers` dan `index.jsp`, atau buka endpoint langsung |
| Respons objek berupa teks aneh atau galat konversi | `jackson-databind` belum ada pada `pom.xml` |
| `POST` atau `PUT` menjawab 400 dengan `Content-Type ... is not supported` | Klien tidak mengirim `Content-Type: application/json` |
| `400` dengan `JSON parse error` | JSON pada body tidak valid |
| `POST /api/customers/1` menjawab 400 dengan `Request method 'POST' is not supported` | Method tidak cocok dengan alamat. Aslinya 405, tertimpa oleh catch-all |
| Alamat yang tidak ada menjawab 400, bukan 404 | Catch-all `Exception` menelan galat itu. Tambahkan handler yang lebih spesifik |
| Data customer yang tidak ada menjawab `200` kosong | Controller belum memeriksa `null` dan melempar `CustomerNotFoundException` |
| Jackson gagal membaca JSON (`UnrecognizedPropertyException`) | Properti tak dikenal pada mode ketat. Lihat [bab demo Jackson](/spring/springframework/spring-rest/demo-jackson) |
| Aplikasi tidak mulai, 503 | `DB_PASSWORD` belum disetel di terminal yang menjalankan `mvn jetty:run`, atau konfigurasi database salah. Lihat konsol |
| `PUT` dengan `id` yang tidak ada menjawab 400 `Row was already updated or deleted` | `id` tidak ada di database. Tambahkan pemeriksaan pada controller |
| Setelah mencoba hapus dan ubah, data tidak sesuai contoh | Jalankan ulang `customer-tracker.sql` |

## ✅ Praktik yang Baik

* Pakai **nama jamak** untuk resource, dan **HTTP method** untuk aksi, bukan kata kerja pada alamat.
* Kembalikan **kode status yang tepat**: 200 sukses, 404 tidak ditemukan, 400 data buruk.
* Kirim galat sebagai **JSON**, jangan biarkan halaman HTML dan jejak galat internal sampai ke klien.
* Taruh penanganan exception di **`@ControllerAdvice`**.
* Hati-hati dengan catch-all `Exception`: ia menyamaratakan kode status.
* Jangan percaya `id` dari klien pada `POST`.
* Simpan rahasia (password database) di environment variable.

## 🏋️ Latihan

1. Tambahkan field `phone` pada `Customer` (dan kolom di tabel), lalu uji dengan `POST` dan `PUT`.
2. Buat `PUT` mengembalikan 404 bila `id` tidak ada, dan menolak `id` kosong.
3. Tambahkan handler khusus untuk exception dari alamat yang tidak ada, supaya menjawab 404, bukan 400.
4. Buat endpoint `GET /api/customers/search?nama=...` yang mencari berdasarkan nama belakang, dengan `@RequestParam`.
5. Buat CRUD REST untuk entitas lain, misalnya `Peserta` pada [proyek pelatihan](/spring/springframework/proyek-spring-hibernate).

## 🔐 Mengamankan REST API

Kursus menyertakan dua FAQ tambahan pada bagian ini: *membuat REST client dengan Spring* dan *mengamankan endpoint REST API*. Keduanya **tidak memiliki caption**, sehingga isinya tidak diikuti di seri ini.

Untuk topik keamanan, lihat [bab JWT pada seri Spring Security](/spring/springframework/spring-security/jwt). Bab itu menunjukkan cara melindungi endpoint API dengan token. Bab itu berdiri sendiri, dan **tidak diterapkan** pada proyek CRM ini.

## ➡️ Selanjutnya

Materi berikutnya pada kursus adalah **Spring Boot**: cara jauh lebih ringkas untuk membuat aplikasi Spring, termasuk REST CRUD dan Spring Data REST. Sebagian materinya sudah ada di seri [Spring Boot](/spring/springboot).
