---
sidebar_position: 7
title: 'Mengubah Karyawan'
---

## 🎯 Sasaran

Pada daftar karyawan, setiap baris punya kolom **Action** dengan tombol **Update**. Menekannya membuka formulir yang **sudah terisi** data karyawan itu. Setelah diubah dan disimpan, perubahan tampil di daftar.

## 🗺️ Langkah

1. Tambahkan tombol **Update** pada tiap baris.
2. Isi formulir dengan data karyawan (*pre-populate*).
3. Proses dan simpan perubahan.

## 1️⃣ Tombol Update

Tambahkan kolom **Action** pada kepala tabel, dan tombol pada tiap baris:

```html title="templates/employees/list-employees.html (perubahan)"
<thead class="table-dark">
	<tr>
		<th>First name</th>
		<th>Last name</th>
		<th>Email</th>
		<th>Action</th>
	</tr>
</thead>

<tbody>
	<tr th:each="tempEmployee : ${employees}">
		<td th:text="${tempEmployee.firstName}" />
		<td th:text="${tempEmployee.lastName}" />
		<td th:text="${tempEmployee.email}" />

		<td>
			<!-- tombol Update: membawa employeeId -->
			<a th:href="@{/employees/showFormForUpdate(employeeId=${tempEmployee.id})}"
				class="btn btn-info btn-sm">Update</a>
		</td>
	</tr>
</tbody>
```

Bagian pentingnya:

```html
th:href="@{/employees/showFormForUpdate(employeeId=${tempEmployee.id})}"
```

Ekspresi link dengan **parameter** di dalam kurung: `(employeeId=${tempEmployee.id})`. Thymeleaf menambahkannya sebagai *query string*. Setiap baris membawa ID karyawannya sendiri:

```bash
curl -s http://localhost:8080/employees/list | grep showFormForUpdate
```

```text title="Output"
<a href="/employees/showFormForUpdate?employeeId=1"
```

Untuk karyawan dengan ID 1, tautannya `...showFormForUpdate?employeeId=1`, dan seterusnya untuk baris lain.

## 2️⃣ Mengisi Formulir

```java title="controller/EmployeeController.java (tambahan)"
@GetMapping("/showFormForUpdate")
public String showFormForUpdate(@RequestParam("employeeId") int theId, Model theModel) {

	// ambil karyawan dari service
	Employee theEmployee = employeeService.findById(theId);

	// jadikan model attribute agar formulir terisi
	theModel.addAttribute("employee", theEmployee);

	return "employees/employee-form";
}
```

| Bagian | Penjelasan |
| --- | --- |
| `@RequestParam("employeeId")` | Membaca parameter `employeeId` dari tautan tadi |
| `employeeService.findById(theId)` | Mengambil karyawan dari database |
| `addAttribute("employee", ...)` | Menaruh karyawan itu pada model, dengan nama yang sama seperti pada formulir **Add** |

Formulirnya **sama** dengan formulir tambah: `employees/employee-form`. Bedanya, objek `employee` kini sudah berisi data. Seperti dijelaskan pada bab sebelumnya, saat formulir ditampilkan, Spring memanggil **getter**, jadi isian terisi otomatis.

### Field Tersembunyi `id`

Pada formulir ada:

```html
<input type="hidden" th:field="*{id}" />
```

Field ini **wajib** untuk update. Ia membawa `id` ke server ketika formulir dikirim, sehingga aplikasi tahu **karyawan mana** yang diubah. Tanpa `id`, data dikirim sebagai karyawan baru.

Dibuka untuk karyawan ID 5:

```bash
curl -s "http://localhost:8080/employees/showFormForUpdate?employeeId=5"
```

```html title="Output (bagian formulir)"
<form action="/employees/save" method="POST">
<input type="hidden" id="id" name="id" value="5" />
<input type="text" class="form-control mb-4 w-25" placeholder="First name" id="firstName" name="firstName" value="Trupti">
<input type="text" class="form-control mb-4 w-25" placeholder="Last name" id="lastName" name="lastName" value="Bose">
<input type="text" class="form-control mb-4 w-25" placeholder="Email" id="email" name="email" value="trupti@timposulabs.com">
```

Isiannya sudah terisi data Trupti Bose, dan `id` tersembunyi bernilai `5`.

## 3️⃣ Menyimpan Perubahan

**Tidak ada kode baru.** Formulir yang sama mengirim ke `POST /employees/save`, dan method `saveEmployee` yang sama dipakai:

```java
employeeService.save(theEmployee);
```

`save()` pada Spring Data JPA sudah punya logikanya sendiri: jika `id` **0** (karyawan baru), lakukan **insert**. Jika `id` sudah ada, lakukan **update**. Itu sebabnya field tersembunyi `id` begitu penting.

```bash
curl -s -o /dev/null -w "%{http_code} -> %{redirect_url}\n" \
  -d "id=5&firstName=Trupti&lastName=Sampath&email=trupti.sampath@timposulabs.com" \
  http://localhost:8080/employees/save
```

```text title="Output"
302 -> http://localhost:8080/employees/list
```

Di database:

```sql
select * from employee order by id;
```

```text title="Output"
id  first_name  last_name   email
1   Leslie      Andrews     leslie@timposulabs.com
2   Emma        Baumgarten  emma@timposulabs.com
3   Avani       Gupta       avani@timposulabs.com
4   Yuri        Petrov      yuri@timposulabs.com
5   Trupti      Sampath     trupti.sampath@timposulabs.com
6   Michael     Zeno        michael@timposulabs.com
```

Baris dengan `id` 5 **berubah** (nama belakang dan email), dan **tidak ada baris baru**. Pada daftar, Trupti Sampath kini berada di antara Petrov dan Zeno, karena daftar diurutkan menurut nama belakang.

## 🧯 Kasus Tepi

| Percobaan | Hasil |
| --- | --- |
| Membuka formulir ubah dengan ID yang **tidak ada** (`employeeId=999`) | **500**. `findById` melempar `RuntimeException("Did not find employee id - 999")` |
| Membuka tanpa parameter `employeeId` | **400** |

Pada aplikasi sungguhan, kasus pertama seharusnya menampilkan halaman galat yang ramah. Penanganan galat pada aplikasi web dengan Thymeleaf tidak dibahas pada seri ini.

## ✅ Ringkasan

| Langkah | Kode |
| --- | --- |
| Tombol | `th:href="@{/url(employeeId=${tempEmployee.id})}"` |
| Baca parameter | `@RequestParam("employeeId") int theId` |
| Isi formulir | Taruh objek dari database sebagai model attribute `employee` |
| Penentu karyawan | `<input type="hidden" th:field="*{id}" />` |
| Simpan | `employeeService.save(...)`: insert jika id 0, update jika id ada |
