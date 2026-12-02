---
sidebar_position: 3
title: 'Tabel dengan Thymeleaf'
---

## 🎯 Sasaran

Membuat halaman **Employee Directory**: tabel berisi nama depan, nama belakang, dan email karyawan. Tabelnya polos dulu. Bootstrap datang di bab berikutnya.

Alurnya:

```
Browser ──GET /employees/list──► EmployeeController
                                      │ menaruh daftar karyawan ke Model
                                      ▼
                            Template list-employees ──► tabel HTML ──► Browser
```

## 🗺️ Langkah

1. Buat class `Employee`.
2. Buat `EmployeeController`.
3. Buat template Thymeleaf.

Datanya sementara berada **di memori**. Database baru dipakai pada bab 5.

## 1️⃣ Class Employee

Class Java biasa: field, konstruktor, getter, setter, dan `toString` untuk membantu debugging. Letakkan di package `com.timposulabs.thymeleafdemo.model`:

```java title="model/Employee.java"
package com.timposulabs.thymeleafdemo.model;

public class Employee {

	private int id;
	private String firstName;
	private String lastName;
	private String email;

	public Employee() {
	}

	public Employee(int id, String firstName, String lastName, String email) {
		this.id = id;
		this.firstName = firstName;
		this.lastName = lastName;
		this.email = email;
	}

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public String getFirstName() {
		return firstName;
	}

	public void setFirstName(String firstName) {
		this.firstName = firstName;
	}

	public String getLastName() {
		return lastName;
	}

	public void setLastName(String lastName) {
		this.lastName = lastName;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	@Override
	public String toString() {
		return "Employee [id=" + id + ", firstName=" + firstName + ", lastName=" + lastName + ", email=" + email + "]";
	}
}
```

Keempat field punya getter dan setter. Konstruktor dengan `id` dibuat agar mudah membuat contoh data.

## 2️⃣ Controller

```java title="controller/EmployeeController.java"
package com.timposulabs.thymeleafdemo.controller;

import com.timposulabs.thymeleafdemo.model.Employee;
import jakarta.annotation.PostConstruct;
import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/employees")
public class EmployeeController {

	// data sementara di memori
	private List<Employee> theEmployees;

	@PostConstruct
	private void loadData() {
		Employee emp1 = new Employee(1, "Leslie", "Andrews", "leslie@timposulabs.com");
		Employee emp2 = new Employee(2, "Emma", "Baumgarten", "emma@timposulabs.com");
		Employee emp3 = new Employee(3, "Avani", "Gupta", "avani@timposulabs.com");

		theEmployees = new ArrayList<>();
		theEmployees.add(emp1);
		theEmployees.add(emp2);
		theEmployees.add(emp3);
	}

	// mapping untuk "/list"
	@GetMapping("/list")
	public String listEmployees(Model theModel) {
		theModel.addAttribute("employees", theEmployees);
		return "list-employees";
	}
}
```

| Bagian | Penjelasan |
| --- | --- |
| `@RequestMapping("/employees")` | Awalan semua alamat di controller ini |
| `@PostConstruct` | Mengisi data **sekali**, saat bean dibuat, bukan pada setiap request |
| `theModel.addAttribute("employees", theEmployees)` | Menaruh daftar ke model dengan nama `employees`. **Nama inilah** yang dipakai template |
| `return "list-employees"` | Template yang dipakai: `templates/list-employees.html` |

## 3️⃣ Template

```html title="src/main/resources/templates/list-employees.html"
<!DOCTYPE HTML>
<html xmlns:th="http://www.thymeleaf.org">

<head>
	<title>Employee Directory</title>
</head>

<body>
	<h3>Employee Directory</h3>
	<hr>

	<table border="1">
		<thead>
			<tr>
				<th>First name</th>
				<th>Last name</th>
				<th>Email</th>
			</tr>
		</thead>

		<tbody>
			<tr th:each="tempEmployee : ${employees}">
				<td th:text="${tempEmployee.firstName}" />
				<td th:text="${tempEmployee.lastName}" />
				<td th:text="${tempEmployee.email}" />
			</tr>
		</tbody>
	</table>
</body>

</html>
```

Intinya ada pada baris `<tr th:each=...>`:

| Bagian | Penjelasan |
| --- | --- |
| `th:each="tempEmployee : ${employees}"` | **Perulangan.** Untuk setiap isi `employees` (dari model), ulangi tag `<tr>` ini, dan beri nama `tempEmployee` untuk elemen saat ini |
| `th:text="${tempEmployee.firstName}"` | Menampilkan `getFirstName()` milik karyawan saat ini |

Satu baris `<tr>` pada template menghasilkan **satu baris tabel per karyawan**.

## ▶️ Hasil

```bash
curl -s http://localhost:8080/employees/list
```

Isi `<tbody>` pada HTML hasil:

```html
<tbody>
<tr>
<td >Leslie</td>
<td >Andrews</td>
<td >leslie@timposulabs.com</td>
</tr>
<tr>
<td >Emma</td>
<td >Baumgarten</td>
<td >emma@timposulabs.com</td>
</tr>
<tr>
<td >Avani</td>
<td >Gupta</td>
<td >avani@timposulabs.com</td>
</tr>
</tbody>
```

Tiga karyawan menghasilkan tiga baris. Di browser, alamat `http://localhost:8080/employees/list` menampilkan tabel dengan garis tepi sederhana.

## ✅ Ringkasan

| Hal | Cara |
| --- | --- |
| Menaruh data untuk template | `model.addAttribute("nama", data)` |
| Perulangan | `th:each="item : ${daftar}"` |
| Menampilkan properti | `th:text="${item.namaProperti}"` |
| Data sementara | `@PostConstruct` |
