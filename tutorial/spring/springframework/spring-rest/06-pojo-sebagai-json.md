---
sidebar_position: 6
title: 'Mengembalikan POJO sebagai JSON'
---

## 🎯 Sasaran

Membuat layanan yang mengembalikan **daftar student** sebagai JSON:

| Klien | Layanan |
| --- | --- |
| `GET /api/students` | Mengembalikan daftar `Student` dalam bentuk array JSON |

## ⚙️ Cara Kerjanya

Method REST controller mengembalikan **objek Java biasa** (di sini `List<Student>`). Spring lalu memanggil Jackson, yang memanggil **getter** pada setiap objek dan menghasilkan array JSON. Anda tidak menyentuh JSON sama sekali.

```
Klien ──GET /api/students──► REST controller ──► List Student
                                    │
                          Jackson: POJO → JSON
                                    │
Klien ◄────── array JSON ───────────┘
```

Kodenya hanya dua langkah:

1. Buat class POJO `Student`.
2. Buat REST controller yang mengembalikan `List<Student>`.

## 1️⃣ POJO Student

Buat package `com.timposulabs.restdemo.entity`:

```java title="entity/Student.java"
package com.timposulabs.restdemo.entity;

public class Student {

    private String firstName;
    private String lastName;

    public Student() {
    }

    public Student(String firstName, String lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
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
}
```

Sekadar class Java biasa: field, constructor, getter, dan setter. Konstruktor tanpa argumen disertakan karena Jackson membutuhkannya saat nanti membuat objek dari JSON.

## 2️⃣ REST Controller

```java title="rest/StudentRestController.java"
package com.timposulabs.restdemo.rest;

import com.timposulabs.restdemo.entity.Student;
import java.util.ArrayList;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class StudentRestController {

    // endpoint "/students": mengembalikan daftar student
    @GetMapping("/students")
    public List<Student> getStudents() {

        List<Student> theStudents = new ArrayList<>();

        theStudents.add(new Student("Poornima", "Patel"));
        theStudents.add(new Student("Mario", "Rossi"));
        theStudents.add(new Student("Mary", "Smith"));

        return theStudents;
    }
}
```

Datanya sengaja ditulis langsung di kode (*hard-coded*) agar cepat jalan. Database baru dipakai pada proyek CRM, mulai bab 11. Untuk `List`, pilih `java.util.List` saat mengimpor.

Alamat lengkapnya `/api` ditambah `/students`, jadi `/api/students`.

## ▶️ Menjalankan

```bash
curl -i http://localhost:8080/api/students
```

```text title="Output"
HTTP/1.1 200 OK
Content-Type: application/json

[{"firstName":"Poornima","lastName":"Patel"},{"firstName":"Mario","lastName":"Rossi"},{"firstName":"Mary","lastName":"Smith"}]
```

Tiga hal yang bisa diperiksa dari hasil di atas:

* Isinya **array JSON** dengan tiga objek, sesuai tiga `Student`.
* `Content-Type` kali ini **`application/json`**. Spring mengatur header ini otomatis begitu Jackson yang mengonversi. Sebelumnya, pada `String`, tipenya `text/plain`.
* Kode status `200`.

Di browser, hasilnya sama. Di Postman, tampilan *Pretty* memperlihatkan JSON yang rapi, dan tab *Raw* memperlihatkan teks aslinya. Tab *Headers* memperlihatkan `Content-Type: application/json`.

Untuk kemudahan, tambahkan tautan pada `index.jsp`:

```html
<a href="${pageContext.request.contextPath}/api/students">Get all students</a>
```

(Tautan ini sudah ada pada `index.jsp` di bab sebelumnya.)

:::tip Urutan properti
Jackson 3 mengurutkan properti JSON **menurut abjad** (`firstName`, lalu `lastName`). Pada contoh ini kebetulan sama dengan urutan field, tetapi pada class dengan banyak properti urutannya bisa berbeda dari urutan di class. Itu tidak masalah: JSON tidak mementingkan urutan.
:::

## ⚠️ Catatan

Kode ini membuat ulang daftar student pada **setiap** request. Itu boros. Bab berikutnya memperbaikinya, sambil menambah endpoint untuk satu student.

## ✅ Ringkasan

* Method REST controller bisa mengembalikan **POJO atau `List`**.
* Jackson mengonversinya menjadi JSON, memakai getter.
* Spring mengatur `Content-Type: application/json` secara otomatis.
