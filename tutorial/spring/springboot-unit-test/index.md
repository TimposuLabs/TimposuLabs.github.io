---
sidebar_position: 4
---

# Spring Boot Unit Test

## 🤔 Mengapa Belajar Testing?

Setiap kali kode diubah, muncul pertanyaan yang sama: **apakah fitur lain masih berjalan?** Memeriksanya satu per satu secara manual memakan waktu dan mudah terlewat. Dengan **automated testing**, pemeriksaan tersebut ditulis sekali sebagai kode, lalu bisa dijalankan berulang kali.

## ✍️ Materi

Seri ini dimulai dari dasar **JUnit** menggunakan Java biasa (tanpa Spring), supaya konsep testing dipahami lebih dulu:

1. Pengenalan unit testing dan integration testing.
2. Membuat project dan test pertama.
3. Assertions: nilai, `null`, boolean, referensi objek, koleksi, exception, dan timeout.
4. Lifecycle, nama tampilan, dan urutan test.
5. Code coverage dan laporan test.
6. Conditional test.
7. Test Driven Development (TDD) dan parameterized test.
8. Dukungan testing di Spring Boot dengan `@SpringBootTest`.
9. Mocking dengan Mockito dan `@MockitoBean`.
10. Mengakses field dan method `private` dengan `ReflectionTestUtils`.
11. Integration testing database dengan H2.
12. Menguji MVC controller dengan MockMvc.
13. Studi kasus TDD: fitur transaksi anggota.
14. Mengelola SQL data uji dengan file properties dan `@Sql`.
15. Halaman detail anggota, pengamanan konfigurasi test, dan koneksi MySQL.
16. Menguji REST API dengan MockMvc dan JsonPath.

## 💻 Prasyarat

* JDK 21 atau yang lebih baru.
* Maven 3.9.
* IDE (contoh di seri ini menggunakan IntelliJ IDEA).
