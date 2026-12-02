---
sidebar_position: 9
title: 'Ringkasan dan Troubleshooting'
---

## 🗺️ Peta Konsep

| Konsep | Penjelasan |
| --- | --- |
| **Template** | HTML biasa dengan ekspresi `th:`, di `src/main/resources/templates` |
| **Model** | Wadah data dari controller ke template (`model.addAttribute`) |
| **`th:text`** | Menampilkan nilai ekspresi `${...}` |
| **`th:each`** | Perulangan |
| **`@{...}`** | Ekspresi link, menambahkan context path |
| **`th:object` dan `th:field="*{...}"`** | Mengikat formulir ke objek Java |
| **Static resources** | CSS, gambar, dan JS di `src/main/resources/static` |
| **Post/Redirect/Get** | Setelah `POST`, redirect ke `GET` agar tidak terkirim ganda |

## 🧩 Struktur Project Akhir

```text
src/main/
├── java/com/timposulabs/thymeleafdemo/
│   ├── ThymeleafDemoApplication.java
│   ├── controller/EmployeeController.java
│   ├── dao/EmployeeRepository.java
│   ├── entity/Employee.java
│   └── service/EmployeeService.java, EmployeeServiceImpl.java
└── resources/
    ├── application.properties
    ├── static/
    │   ├── index.html
    │   └── css/demo.css
    └── templates/
        └── employees/
            ├── list-employees.html
            └── employee-form.html
```

(`DemoController` dan `helloworld.html` dari bab 1 dan 2 boleh dibiarkan atau dihapus.)

## 🌐 Alamat pada Aplikasi

| Alamat | Method | Fungsi |
| --- | --- | --- |
| `/` | `GET` | Dialihkan ke `/employees/list` |
| `/employees/list` | `GET` | Daftar karyawan, terurut menurut nama belakang |
| `/employees/showFormForAdd` | `GET` | Formulir kosong |
| `/employees/showFormForUpdate` | `GET` | Formulir terisi, parameter `employeeId` |
| `/employees/save` | `POST` | Simpan (insert atau update) |
| `/employees/delete` | `GET` | Hapus, parameter `employeeId` |

## 💥 Troubleshooting

| Gejala | Periksa |
| --- | --- |
| Template tidak ditemukan, galat `TemplateInputException` | Nama yang dikembalikan controller tidak cocok dengan berkas di `templates` (termasuk subfolder) |
| Ekspresi `th:` tampil apa adanya, tidak diproses | Namespace `xmlns:th="http://www.thymeleaf.org"` belum ada |
| `th:text` menampilkan kosong | Nama atribut model berbeda dengan yang dipakai pada `${...}`, atau getter tidak ada |
| CSS tidak dimuat | Berkas tidak di bawah `static`, atau tautan tidak memakai `th:href="@{/css/...}"` |
| Tampilan Bootstrap tidak berubah | Tidak ada koneksi internet (CDN), atau nama kelas dari versi Bootstrap berbeda |
| Formulir **Add** menyimpan data kosong | Nama field pada `th:field` tidak cocok dengan properti `Employee`, atau setter tidak ada |
| **Update** malah membuat karyawan baru | Field `<input type="hidden" th:field="*{id}" />` tidak ada pada formulir |
| `400` pada `/employees/delete` | Parameter `employeeId` tidak ikut pada tautan |
| `500` pada formulir ubah | ID yang tidak ada. `findById` melempar `RuntimeException` |
| Halaman `/` menjawab 404 | Belum ada `static/index.html` |
| Aplikasi tidak mulai, `Could not resolve placeholder 'DB_PASSWORD'` | Variabel `DB_PASSWORD` belum disetel pada terminal yang menjalankan aplikasi |

Yang direproduksi pada percobaan: kode status `500` dan `400` pada kasus tepi, `302` setelah simpan dan hapus, dan HTML hasil Thymeleaf. Baris lain adalah penyebab umum yang tidak dicoba satu per satu.

## ⚠️ Yang Tidak Diuji

* **Tampilan visual di browser**, termasuk kelas Bootstrap dan kotak konfirmasi JavaScript. Yang diperiksa adalah HTML yang dihasilkan.
* **Validasi formulir** (`@Valid`), yang dibahas pada [seri Spring Boot MVC](/spring/springboot/springboot-mvc/validation).
* **Layout dan fragment** Thymeleaf.
* **Penghapusan lewat POST** dan perlindungan CSRF.

## 🏋️ Latihan

1. Tambahkan field `jabatan` pada `Employee`, tabel, formulir, dan daftar.
2. Ubah penghapusan agar memakai `POST` lewat formulir kecil pada setiap baris.
3. Tambahkan validasi: nama depan dan email wajib diisi, dengan pesan galat pada formulir.
4. Buat halaman galat yang ramah saat karyawan tidak ditemukan.
5. Tambahkan kolom pencarian berdasarkan nama belakang.

## ➡️ Selanjutnya

Bagian kursus ini berakhir di sini. Materi lanjutan ada pada seri Spring Boot di blog: [Spring Boot MVC](/spring/springboot/springboot-mvc) untuk Thymeleaf lebih dalam, dan [Spring Boot Security](/spring/springboot/springboot-mvc-security) untuk mengamankan aplikasi web.
