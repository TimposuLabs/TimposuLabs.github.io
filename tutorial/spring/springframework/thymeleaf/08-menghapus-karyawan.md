---
sidebar_position: 8
title: 'Menghapus Karyawan'
---

## 🎯 Sasaran

Setiap baris punya tombol **Delete** berwarna merah di samping **Update**. Saat ditekan, muncul konfirmasi *"Are you sure you want to delete this employee?"*:

* **Cancel**: tidak terjadi apa-apa.
* **OK**: karyawan dihapus dari database, dan daftar diperbarui.

## 🗺️ Langkah

1. Tambahkan tombol **Delete** dengan konfirmasi JavaScript.
2. Tambahkan kode controller untuk menghapus.

## 1️⃣ Tombol Delete

Tambahkan di sebelah tombol Update, di dalam sel yang sama:

```html title="templates/employees/list-employees.html (tambahan)"
<!-- tombol Delete: membawa employeeId, dengan konfirmasi -->
<a th:href="@{/employees/delete(employeeId=${tempEmployee.id})}"
	class="btn btn-danger btn-sm"
	onclick="if (!(confirm('Are you sure you want to delete this employee?'))) return false">Delete</a>
```

| Bagian | Fungsi |
| --- | --- |
| `th:href="@{/employees/delete(employeeId=...)}"` | Sama seperti tombol Update, membawa `employeeId` |
| `btn btn-danger` | Kelas Bootstrap untuk tombol **merah** |
| `onclick="if (!(confirm(...))) return false"` | JavaScript kecil. `confirm` memunculkan kotak dialog. Jika pengguna menekan **Cancel**, `return false` membatalkan klik pada tautan, sehingga tidak pernah dikirim ke server |

Konfirmasi ini hanya kebaikan hati kepada pengguna, agar bisa membatalkan. Ia berjalan **di browser**, bukan di server.

Hasil pada halaman daftar:

```bash
curl -s http://localhost:8080/employees/list | grep -E "delete\?|onclick" | head -2
```

```text title="Output"
<a href="/employees/delete?employeeId=1"
onclick="if (!(confirm('Are you sure you want to delete this employee?'))) return false">Delete</a>
```

## 2️⃣ Controller

```java title="controller/EmployeeController.java (tambahan)"
@GetMapping("/delete")
public String delete(@RequestParam("employeeId") int theId) {

	// hapus karyawan
	employeeService.deleteById(theId);

	// kembali ke daftar
	return "redirect:/employees/list";
}
```

Hanya tiga hal: baca `employeeId`, panggil `employeeService.deleteById`, lalu **redirect** ke daftar.

## ▶️ Hasil Percobaan

```bash
curl -s -o /dev/null -w "%{http_code} -> %{redirect_url}\n" \
  "http://localhost:8080/employees/delete?employeeId=4"
```

```text title="Output"
302 -> http://localhost:8080/employees/list
```

Karyawan dengan ID 4 (Yuri Petrov) hilang dari daftar. Daftar menjadi:

```text title="Daftar sesudah dihapus"
Leslie Andrews
Emma Baumgarten
Avani Gupta
Trupti Sampath
Michael Zeno
```

### Kasus Tepi

| Percobaan | Hasil |
| --- | --- |
| Menghapus ID yang **tidak ada** (`employeeId=999`) | **302** ke daftar, tanpa galat. Tidak ada yang terhapus |
| Memanggil `/employees/delete` **tanpa** parameter | **400** |

## ⚠️ Catatan Keamanan: Jangan Menghapus Lewat GET

Kursus menghapus lewat **`GET`**, dan begitu pula bab ini. Itu menyederhanakan contoh, tetapi **bukan praktik yang baik** untuk aplikasi sungguhan:

* `GET` seharusnya hanya **membaca**. Mesin pencari, *prefetch* browser, dan ekstensi bisa memanggil tautan `GET` tanpa sepengetahuan pengguna.
* Tanpa perlindungan, halaman lain bisa menyisipkan tautan atau gambar yang mengarah ke `/employees/delete?employeeId=3` dan menghapus data pengguna (serangan **CSRF**).

Untuk aplikasi sungguhan, hapus lewat **`POST`** dari sebuah formulir, dan lindungi dengan token CSRF dari Spring Security. Pendekatan tersebut dibahas pada [seri Spring Security](/spring/springframework/spring-security/csrf), tetapi **tidak diterapkan** pada contoh ini.

## 🎉 CRUD Selesai

| Operasi | Alamat | Method |
| --- | --- | --- |
| Daftar | `/employees/list` | `GET` |
| Formulir tambah | `/employees/showFormForAdd` | `GET` |
| Formulir ubah | `/employees/showFormForUpdate?employeeId=...` | `GET` |
| Simpan (tambah dan ubah) | `/employees/save` | `POST` |
| Hapus | `/employees/delete?employeeId=...` | `GET` |

## ✅ Ringkasan

| Langkah | Kode |
| --- | --- |
| Tombol merah | `class="btn btn-danger btn-sm"` |
| Konfirmasi | `onclick="if (!(confirm('...'))) return false"` |
| Controller | `@GetMapping("/delete")` dan `employeeService.deleteById(...)` |
| Setelah hapus | `redirect:/employees/list` |
