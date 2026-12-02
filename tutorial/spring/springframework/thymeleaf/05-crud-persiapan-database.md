---
sidebar_position: 5
title: 'CRUD: Persiapan dan Integrasi Database'
---

## 📋 Kebutuhan dari Atasan

> Buat tampilan web untuk direktori karyawan. Pengguna bisa **melihat daftar** karyawan, **menambah**, **mengubah**, dan **menghapus**. Gunakan **Thymeleaf** dan **Spring Boot**.

Tampilan akhirnya: daftar karyawan di kiri atas, tombol **Add Employee** di atasnya, dan tombol **Update** serta **Delete** di setiap baris.

## 🏗️ Arsitektur

```
Browser ──► EmployeeController ──► EmployeeService ──► EmployeeRepository ──► MySQL
                │
                ▼ data ke Model
          Template Thymeleaf ──► HTML ──► Browser
```

Pada kursus, lapisan service, repository, dan entity **disalin dari project sebelumnya** ("Spring Data JPA CRUD demo"). Seri ini tidak punya project itu, jadi kita menuliskannya di bab ini. Setelah ini kita fokus pada **controller** dan **template Thymeleaf**.

## 🗺️ Tahapan Pengembangan

1. Mengambil daftar karyawan.
2. **Menambah** karyawan baru.
3. **Mengubah** karyawan.
4. **Menghapus** karyawan.

Bab ini mengerjakan tahap 1 dengan data dari database.

## 1️⃣ Dependency Database

Tambahkan Spring Data JPA dan driver MySQL pada `pom.xml`:

```xml title="pom.xml (tambahan)"
<dependency>
	<groupId>org.springframework.boot</groupId>
	<artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>
<dependency>
	<groupId>com.mysql</groupId>
	<artifactId>mysql-connector-j</artifactId>
	<scope>runtime</scope>
</dependency>
```

## 2️⃣ Database

```sql title="sql/employee-directory.sql"
CREATE DATABASE IF NOT EXISTS employee_directory CHARACTER SET utf8mb4;
GRANT ALL PRIVILEGES ON employee_directory.* TO 'latihan'@'localhost';

USE employee_directory;

DROP TABLE IF EXISTS employee;

CREATE TABLE employee (
    id INT NOT NULL AUTO_INCREMENT,
    first_name VARCHAR(45) DEFAULT NULL,
    last_name VARCHAR(45) DEFAULT NULL,
    email VARCHAR(45) DEFAULT NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4;

INSERT INTO employee (first_name, last_name, email) VALUES
('Leslie', 'Andrews', 'leslie@timposulabs.com'),
('Emma', 'Baumgarten', 'emma@timposulabs.com'),
('Avani', 'Gupta', 'avani@timposulabs.com'),
('Yuri', 'Petrov', 'yuri@timposulabs.com'),
('Trupti', 'Bose', 'trupti@timposulabs.com');
```

Lima karyawan contoh. Skrip ini bisa dijalankan ulang untuk **mengembalikan data awal**.

## 3️⃣ Koneksi

```properties title="src/main/resources/application.properties"
spring.application.name=thymeleaf-demo
spring.datasource.url=jdbc:mysql://localhost:3306/employee_directory
spring.datasource.username=latihan
spring.datasource.password=${DB_PASSWORD}
```

Password dibaca dari environment variable `DB_PASSWORD`, supaya tidak tertulis di berkas.

## 4️⃣ Entity

Hapus package `model` dari bab sebelumnya. Kita memakai **entity JPA** pada package `entity`:

```java title="entity/Employee.java"
package com.timposulabs.thymeleafdemo.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "employee")
public class Employee {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
	private int id;

	@Column(name = "first_name")
	private String firstName;

	@Column(name = "last_name")
	private String lastName;

	@Column(name = "email")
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

## 5️⃣ Repository

```java title="dao/EmployeeRepository.java"
package com.timposulabs.thymeleafdemo.dao;

import com.timposulabs.thymeleafdemo.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository<Employee, Integer> {
}
```

`JpaRepository` otomatis menyediakan `findAll`, `findById`, `save`, dan `deleteById`. Tidak ada kode yang perlu ditulis.

## 6️⃣ Service

```java title="service/EmployeeService.java"
package com.timposulabs.thymeleafdemo.service;

import com.timposulabs.thymeleafdemo.entity.Employee;
import java.util.List;

public interface EmployeeService {

	List<Employee> findAll();

	Employee findById(int theId);

	void save(Employee theEmployee);

	void deleteById(int theId);
}
```

```java title="service/EmployeeServiceImpl.java"
package com.timposulabs.thymeleafdemo.service;

import com.timposulabs.thymeleafdemo.dao.EmployeeRepository;
import com.timposulabs.thymeleafdemo.entity.Employee;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public class EmployeeServiceImpl implements EmployeeService {

	private final EmployeeRepository employeeRepository;

	public EmployeeServiceImpl(EmployeeRepository theEmployeeRepository) {
		employeeRepository = theEmployeeRepository;
	}

	@Override
	public List<Employee> findAll() {
		return employeeRepository.findAll();
	}

	@Override
	public Employee findById(int theId) {
		Optional<Employee> result = employeeRepository.findById(theId);

		if (result.isPresent()) {
			return result.get();
		}
		throw new RuntimeException("Did not find employee id - " + theId);
	}

	@Override
	public void save(Employee theEmployee) {
		employeeRepository.save(theEmployee);
	}

	@Override
	public void deleteById(int theId) {
		employeeRepository.deleteById(theId);
	}
}
```

Service hanya meneruskan panggilan ke repository. `findById` melempar exception jika karyawan tidak ditemukan.

## 7️⃣ Controller dari Database

Sekarang `EmployeeController` memakai service, bukan data di memori. Hapus field `theEmployees` dan method `@PostConstruct`:

```java title="controller/EmployeeController.java"
package com.timposulabs.thymeleafdemo.controller;

import com.timposulabs.thymeleafdemo.entity.Employee;
import com.timposulabs.thymeleafdemo.service.EmployeeService;
import java.util.List;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/employees")
public class EmployeeController {

	private final EmployeeService employeeService;

	public EmployeeController(EmployeeService theEmployeeService) {
		employeeService = theEmployeeService;
	}

	// mapping untuk "/list"
	@GetMapping("/list")
	public String listEmployees(Model theModel) {

		// ambil karyawan dari database
		List<Employee> theEmployees = employeeService.findAll();

		// tambahkan ke model Spring
		theModel.addAttribute("employees", theEmployees);

		return "employees/list-employees";
	}
}
```

Service di-*inject* lewat **konstruktor**. Karena hanya ada satu konstruktor, `@Autowired` tidak perlu ditulis.

### Merapikan Lokasi Template

Agar alamat dan folder template konsisten, pindahkan template ke subfolder `employees`:

```text
src/main/resources/templates/
└── employees/
    └── list-employees.html
```

Itu sebabnya controller mengembalikan `"employees/list-employees"`, bukan `"list-employees"`.

## ▶️ Hasil

```bash
export DB_PASSWORD='password-anda'
mvn spring-boot:run
```

```bash
curl -s http://localhost:8080/employees/list
```

Daftar karyawan kini berasal dari **database**, dan lima karyawan tampil:

```text title="Isi tabel pada HTML hasil (urutan baris)"
Leslie Andrews
Emma Baumgarten
Avani Gupta
Yuri Petrov
Trupti Bose
```

Urutannya mengikuti urutan penyimpanan di database (`id`), bukan nama. Pada bab berikutnya, daftar ini diurutkan menurut nama belakang.

## 🏠 Halaman Awal

Membuka `http://localhost:8080/` tanpa alamat lengkap menghasilkan halaman galat 404, dan itu kurang rapi. Perbaiki dengan halaman `index.html` yang mengalihkan ke daftar. Buat di `static`:

```html title="src/main/resources/static/index.html"
<meta http-equiv="refresh" content="0; url=employees/list" />
```

Tag `meta refresh` dengan nilai `0` mengalihkan **segera** ke `employees/list`. `index.html` di folder `static` otomatis dimuat saat tidak ada alamat yang disebut.

```bash
curl -s -w "[%{http_code} %{content_type}]\n" http://localhost:8080/
```

```text title="Output"
<meta http-equiv="refresh" content="0; url=employees/list" />
[200 text/html;charset=UTF-8]
```

Browser yang membuka `/` langsung dialihkan ke `/employees/list`.

## ✅ Ringkasan

| Hal | Cara |
| --- | --- |
| Dependency | `spring-boot-starter-data-jpa` dan `mysql-connector-j` |
| Koneksi | `spring.datasource.*` pada `application.properties` |
| Entity | `@Entity`, `@Table`, `@Id`, `@Column` |
| Repository | `extends JpaRepository<Employee, Integer>` |
| Controller | Memanggil service, menaruh hasilnya ke model |
| Halaman awal | `static/index.html` dengan `meta refresh` |
