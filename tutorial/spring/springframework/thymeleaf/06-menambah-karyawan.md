---
sidebar_position: 6
title: 'Menambah Karyawan'
---

## 🎯 Sasaran

Alur aplikasinya:

1. Pada halaman daftar, tekan tombol **Add Employee**.
2. Formulir tampil. Isi nama depan, nama belakang, dan email.
3. Tekan **Save**. Halaman kembali ke daftar, dan karyawan baru ada di sana.

## 🗺️ Langkah

1. Tambahkan tombol **Add Employee** pada halaman daftar.
2. Buat formulir HTML untuk karyawan baru.
3. Proses data formulir dan simpan ke database.

## 1️⃣ Tombol Add Employee

Tambahkan tepat di atas tabel pada `employees/list-employees.html`:

```html title="templates/employees/list-employees.html (tambahan)"
<!-- tombol Add Employee -->
<a th:href="@{/employees/showFormForAdd}" class="btn btn-primary btn-sm mb-3">Add Employee</a>
```

| Bagian | Arti |
| --- | --- |
| `th:href="@{/employees/showFormForAdd}"` | Tautan ke alamat itu, dengan context path otomatis |
| `btn btn-primary btn-sm` | Gaya tombol Bootstrap: tombol biru kecil |
| `mb-3` | Margin bawah, memberi jarak dengan tabel |

Tautannya sekarang mengarah ke alamat yang **belum ada**. Controller-nya menyusul.

## 2️⃣ Menampilkan Formulir

Sebelum formulir ditampilkan, controller menyiapkan **model attribute**: objek kosong yang menampung data formulir.

```java title="controller/EmployeeController.java (tambahan)"
@GetMapping("/showFormForAdd")
public String showFormForAdd(Model theModel) {

	// model attribute untuk mengikat data formulir
	Employee theEmployee = new Employee();

	theModel.addAttribute("employee", theEmployee);

	return "employees/employee-form";
}
```

Template `employee-form` bisa mengakses objek bernama `employee` untuk mengikat (*binding*) data formulir.

## 3️⃣ Template Formulir

```html title="templates/employees/employee-form.html"
<!DOCTYPE HTML>
<html xmlns:th="http://www.thymeleaf.org">

<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>Save Employee</title>

	<link rel="stylesheet"
		href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
</head>

<body>

	<div class="container">

		<h3>Employee Directory</h3>
		<hr>

		<p class="h4 mb-4">Save Employee</p>

		<form action="#" th:action="@{/employees/save}" th:object="${employee}" method="POST">

			<!-- kolom tersembunyi untuk update -->
			<input type="hidden" th:field="*{id}" />

			<input type="text" th:field="*{firstName}" class="form-control mb-4 w-25" placeholder="First name">

			<input type="text" th:field="*{lastName}" class="form-control mb-4 w-25" placeholder="Last name">

			<input type="text" th:field="*{email}" class="form-control mb-4 w-25" placeholder="Email">

			<button type="submit" class="btn btn-info">Save</button>

		</form>

		<hr>
		<a th:href="@{/employees/list}">Back to Employees List</a>

	</div>

</body>

</html>
```

Bagian Thymeleaf-nya:

| Ekspresi | Fungsi |
| --- | --- |
| `th:action="@{/employees/save}"` | Alamat tujuan formulir. `action="#"` hanya penampung agar HTML tetap valid saat dibuka langsung |
| `th:object="${employee}"` | Objek yang diikat ke formulir, yaitu model attribute `employee` dari controller |
| `th:field="*{firstName}"` | Mengikat input ke properti `firstName` pada objek tadi. Tanda `*{...}` berarti "properti dari objek `th:object`" |
| `<input type="hidden" th:field="*{id}" />` | Menyimpan `id`. Penting untuk **update**, dibahas di bab berikutnya |

### Cara Data Binding Bekerja

| Saat | Yang terjadi |
| --- | --- |
| Formulir **ditampilkan** | Spring memanggil **getter** (`getFirstName()`, `getLastName()`, dan seterusnya) untuk mengisi nilai awal |
| Formulir **dikirim** | Spring memanggil **setter** (`setFirstName(...)`, `setLastName(...)`, dan seterusnya) dengan nilai dari formulir |

Karena itu getter dan setter pada `Employee` wajib ada.

Kelas Bootstrap pada formulir: `form-control` (gaya input), `mb-4` (margin bawah), `w-25` (lebar seperempat). Tombol memakai `btn btn-info`. Tautan **Back to Employees List** di bawah menyediakan navigasi kembali ke daftar.

:::info Beda dari kursus
Kursus memakai `col-4` pada input untuk lebar empat kolom, yang berlaku pada Bootstrap 4. Pada Bootstrap 5, lebar input diatur dengan kelas seperti **`w-25`**.
:::

### HTML yang Dihasilkan

```bash
curl -s http://localhost:8080/employees/showFormForAdd
```

```html title="Output (bagian formulir)"
<form action="/employees/save" method="POST">
<input type="hidden" id="id" name="id" value="0" />
<input type="text" class="form-control mb-4 w-25" placeholder="First name" id="firstName" name="firstName" value="">
<input type="text" class="form-control mb-4 w-25" placeholder="Last name" id="lastName" name="lastName" value="">
<input type="text" class="form-control mb-4 w-25" placeholder="Email" id="email" name="email" value="">
<button type="submit" class="btn btn-info">Save</button>
```

Perhatikan bahwa `th:field` menghasilkan atribut `id`, `name`, dan `value` sekaligus. Nilai `id` adalah `0`, karena `Employee` baru memiliki `id` bawaan `int`, yaitu 0.

## 4️⃣ Menyimpan Karyawan

Sekarang controller yang memproses formulir:

```java title="controller/EmployeeController.java (tambahan)"
@PostMapping("/save")
public String saveEmployee(@ModelAttribute("employee") Employee theEmployee) {

	// simpan karyawan
	employeeService.save(theEmployee);

	// redirect agar tidak terjadi pengiriman ganda (pola post/redirect/get)
	return "redirect:/employees/list";
}
```

Impor `PostMapping` dan `ModelAttribute` dari `org.springframework.web.bind.annotation`.

| Bagian | Penjelasan |
| --- | --- |
| `@PostMapping("/save")` | Menerima kiriman formulir (`method="POST"`) |
| `@ModelAttribute("employee")` | Mengisi objek `Employee` dari data formulir, lewat **setter** |
| `employeeService.save(...)` | Controller memanggil service, lalu repository, lalu database |
| `redirect:/employees/list` | Mengalihkan browser ke daftar |

### Mengapa Redirect?

Jika controller langsung menampilkan halaman daftar setelah `POST`, lalu pengguna menekan **reload**, browser akan **mengirim ulang** formulir, dan karyawan bisa tersimpan dua kali. Dengan **redirect**, hasil `POST` adalah pengalihan ke `GET /employees/list`, sehingga reload hanya memuat ulang daftar. Pola ini dikenal sebagai ***Post/Redirect/Get***.

## ▶️ Hasil Percobaan

```bash
curl -s -o /dev/null -w "%{http_code} -> %{redirect_url}\n" \
  -d "id=0&firstName=Michael&lastName=Zeno&email=michael@timposulabs.com" \
  http://localhost:8080/employees/save
```

```text title="Output"
302 -> http://localhost:8080/employees/list
```

Setelah `POST`, respons adalah **302** ke daftar, dan karyawan tersimpan. Baris baru muncul di daftar, dan berstatus `Michael Zeno`.

Mengirim `POST` yang sama **dua kali secara langsung** (seperti `curl` ulang, bukan reload halaman) menghasilkan **dua baris**. Itu wajar: redirect melindungi dari *reload* halaman, bukan dari permintaan `POST` yang memang dikirim dua kali.

## 🔤 Mengurutkan Berdasarkan Nama Belakang

Daftar tampil menurut urutan penyimpanan, dan karyawan baru muncul di bawah. Kita ingin urut menurut **nama belakang**. Cukup tambah **satu method** pada repository:

```java title="dao/EmployeeRepository.java"
package com.timposulabs.thymeleafdemo.dao;

import com.timposulabs.thymeleafdemo.entity.Employee;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository<Employee, Integer> {

	// Spring Data JPA membuat query-nya dari nama method: ... order by lastName asc
	List<Employee> findAllByOrderByLastNameAsc();
}
```

Spring Data JPA **membaca nama method** dan membuat query-nya sendiri: `findAllBy` (ambil semua) dan `OrderByLastNameAsc` (urutkan menurut `lastName`, naik). Tanpa SQL, tanpa implementasi. Pola nama method yang didukung ada pada dokumentasi Spring Data JPA tentang *query methods*.

Lalu service memanggil method itu:

```java title="service/EmployeeServiceImpl.java"
@Override
public List<Employee> findAll() {
	return employeeRepository.findAllByOrderByLastNameAsc();
}
```

Hasilnya, urutan daftar kini:

```text title="Urutan daftar"
Leslie Andrews
Emma Baumgarten
Trupti Bose
Avani Gupta
Yuri Petrov
Michael Zeno
```

Karyawan baru (`Zeno`) kini muncul sesuai urutan abjad, tidak lagi selalu paling bawah karena baru ditambahkan.

## ✅ Ringkasan

| Langkah | Kode |
| --- | --- |
| Tombol | `th:href="@{/employees/showFormForAdd}"` |
| Siapkan objek formulir | `model.addAttribute("employee", new Employee())` |
| Ikat formulir | `th:object` dan `th:field="*{...}"` |
| Proses kiriman | `@PostMapping("/save")` dan `@ModelAttribute` |
| Setelah simpan | `redirect:/employees/list` |
| Urut nama belakang | `findAllByOrderByLastNameAsc()` pada repository |
