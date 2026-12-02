---
sidebar_position: 7
title: '@PathVariable'
---

## 🎯 Sasaran

Menambah endpoint untuk mengambil **satu student** berdasarkan ID di alamat:

| Klien | Layanan |
| --- | --- |
| `GET /api/students/{studentId}` | Mengembalikan satu `Student` |

Bagian `{studentId}` pada alamat adalah **path variable**: nilai yang berubah-ubah, dan diisi klien. Misalnya `/api/students/0`, `/api/students/1`, `/api/students/2`.

## 🔧 Merapikan Kode Dulu (Refactor)

Pada bab sebelumnya, daftar student dibuat ulang di setiap request. Perbaikannya: jadikan daftar itu **field**, dan isi **sekali saja** saat bean dibuat, dengan `@PostConstruct`.

```java title="rest/StudentRestController.java"
package com.timposulabs.restdemo.rest;

import com.timposulabs.restdemo.entity.Student;
import jakarta.annotation.PostConstruct;
import java.util.ArrayList;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class StudentRestController {

    private List<Student> theStudents;

    // dijalankan sekali, saat bean dibuat
    @PostConstruct
    public void loadData() {
        theStudents = new ArrayList<>();
        theStudents.add(new Student("Poornima", "Patel"));
        theStudents.add(new Student("Mario", "Rossi"));
        theStudents.add(new Student("Mary", "Smith"));
    }

    // endpoint "/students": mengembalikan daftar student
    @GetMapping("/students")
    public List<Student> getStudents() {
        return theStudents;
    }

    // endpoint "/students/{studentId}": satu student, berdasarkan indeks
    @GetMapping("/students/{studentId}")
    public Student getStudent(@PathVariable int studentId) {
        return theStudents.get(studentId);
    }
}
```

`@PostConstruct` dijalankan **hanya sekali**, tepat setelah bean `StudentRestController` dibuat, sehingga cocok untuk memuat data awal. Method `getStudents` kini cukup mengembalikan daftar yang sudah ada.

:::info Dependency
`@PostConstruct` berada di `jakarta.annotation`. Pada project ini kita menambahkan `jakarta.annotation-api` dengan scope `provided` (sudah ada di `pom.xml` bab sebelumnya). Pada kursus (Spring 5 dan Java 8) anotasi ini sudah bagian dari JDK, sekarang tidak lagi.
:::

## 🏷️ @PathVariable

```java
@GetMapping("/students/{studentId}")
public Student getStudent(@PathVariable int studentId) {
    return theStudents.get(studentId);
}
```

| Bagian | Arti |
| --- | --- |
| `"/students/{studentId}"` | Kurung kurawal menandai **path variable** bernama `studentId` |
| `@PathVariable` | Mengikat nilai dari alamat ke parameter method |
| `int studentId` | Secara bawaan, **nama parameter harus sama** dengan nama di kurung kurawal |

Untuk menjaga contoh tetap sederhana, `studentId` dipakai sebagai **indeks** pada list: `0` untuk student pertama, `1` untuk kedua, dan seterusnya. Pada proyek CRM, ID-nya adalah ID database sungguhan.

:::info Nama parameter
Pencocokan nama parameter dengan nama path variable mengandalkan nama parameter tetap ada setelah kompilasi. Pada `pom.xml` kita, `maven-compiler-plugin` diatur `<parameters>true</parameters>` supaya itu terjamin. Jika berbeda nama, tulis eksplisit: `@PathVariable("studentId") int id`.
:::

## ▶️ Uji

```bash
curl -s http://localhost:8080/api/students/0
curl -s http://localhost:8080/api/students/1
curl -s http://localhost:8080/api/students/2
```

```text title="Output"
{"firstName":"Poornima","lastName":"Patel"}
{"firstName":"Mario","lastName":"Rossi"}
{"firstName":"Mary","lastName":"Smith"}
```

Indeks `0`, `1`, dan `2` mengembalikan student pertama, kedua, dan ketiga. Daftar lengkap di `/api/students` tetap berfungsi seperti sebelumnya.

## 💥 Data Buruk

Bagaimana jika klien mengirim ID yang tidak ada, atau bukan angka?

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8080/api/students/999
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8080/api/students/abc
```

| Alamat | Kode | Isi respons |
| --- | --- | --- |
| `/api/students/999` | **500** | Halaman HTML galat, berisi `IndexOutOfBoundsException: Index 999 out of bounds for length 3` |
| `/api/students/abc` | **400** | Halaman HTML `Bad Request` |

Kedua-duanya menghasilkan **halaman HTML galat**, bukan JSON. Halaman 500 itu memperlihatkan jejak galat internal, yang tidak seharusnya terbuka untuk klien. Untuk API, kita ingin galat dikirim sebagai **JSON yang rapi** dengan kode status yang tepat. Itulah topik bab berikutnya.

## ✅ Ringkasan

| Hal | Cara |
| --- | --- |
| Muat data sekali | `@PostConstruct` pada sebuah method |
| Path variable | `{studentId}` pada alamat |
| Mengikat ke parameter | `@PathVariable int studentId` |
| ID tidak ada atau salah format | Menghasilkan halaman HTML galat. Perlu penanganan exception |
