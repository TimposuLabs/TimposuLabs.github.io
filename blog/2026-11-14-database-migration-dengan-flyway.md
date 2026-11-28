---
slug: database-migration-dengan-flyway-springboot
title: "Database Migration dengan Flyway pada Java Spring Boot"
authors: topekox
tags: [database, springboot, spring, java]
---


![fly bird](https://images.unsplash.com/photo-1781276798473-258ee0e096d8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D)

## 1. Pendahuluan

Dalam pengembangan aplikasi backend, database merupakan salah satu komponen penting yang menyimpan seluruh data aplikasi. Seiring dengan perkembangan aplikasi, struktur database sering mengalami perubahan.

Sebagai contoh, ketika pertama kali membangun aplikasi Student Management, kita mungkin hanya membutuhkan tabel `students` dengan kolom:

- `id`
- `name`
- `email`

Namun, ketika aplikasi berkembang, kebutuhan baru mulai muncul. Misalnya:

- Menambahkan kolom `phone_number`.
- Menambahkan tabel `courses`.
- Menambahkan relasi antara mahasiswa dan program studi.
- Mengubah tipe data suatu kolom.
- Menambahkan index untuk meningkatkan performa query.

Perubahan tersebut dikenal sebagai **database schema evolution**.

<!-- truncate -->

Jika perubahan database dilakukan secara manual melalui database client seperti pgAdmin, DBeaver, atau command-line PostgreSQL, akan muncul beberapa permasalahan:

1. Developer harus mengingat perubahan apa saja yang telah dilakukan.
2. Struktur database antara komputer developer dan server bisa berbeda.
3. Deployment aplikasi berpotensi mengalami kegagalan karena struktur database belum diperbarui.
4. Sulit mengetahui riwayat perubahan database.
5. Tim developer kesulitan menyinkronkan perubahan database.

Untuk mengatasi permasalahan tersebut, kita membutuhkan mekanisme yang dapat mengelola perubahan database secara terstruktur dan otomatis.

Salah satu solusi yang banyak digunakan dalam ekosistem Java adalah **Flyway**.

## 2. Apa Itu Flyway?

Flyway adalah database migration tool yang digunakan untuk mengelola dan melacak perubahan struktur maupun data pada database.

Flyway memungkinkan developer mendefinisikan perubahan database melalui file migration, biasanya menggunakan SQL.

Setiap perubahan disimpan sebagai sebuah file dengan versi tertentu. Flyway kemudian membaca file tersebut, memeriksa perubahan yang sudah diterapkan, dan menjalankan migration yang belum diterapkan.

Dengan demikian, seluruh perubahan database dapat dikelola melalui version control seperti Git.

### 2.1. Fungsi Flyway

Flyway memiliki beberapa fungsi utama:

**1. Database Schema Migration**

Mengelola perubahan struktur database seperti:

- Membuat tabel baru.
- Menambahkan kolom.
- Mengubah tipe data.
- Membuat index.
- Menambahkan foreign key.
- Menghapus tabel atau kolom.

**2. Database Version Control**

Mencatat versi perubahan database sehingga developer dapat mengetahui migration yang sudah diterapkan.

**3. Automatic Migration**

Menjalankan migration secara otomatis ketika aplikasi Spring Boot dijalankan, apabila integrasi dan konfigurasi Flyway diaktifkan.

**4. Migration History**

Menyimpan riwayat migration yang telah dijalankan pada tabel khusus bernama `flyway_schema_history`.

**5. Database Consistency**

Membantu menjaga konsistensi struktur database pada lingkungan development, testing, staging, dan production.

### 2.2. Bagaimana Flyway Bekerja?

Secara sederhana, Flyway bekerja dengan membandingkan file migration yang tersedia pada aplikasi dengan riwayat migration yang tersimpan di database.

Alur kerjanya:

1. Developer membuat file migration.
2. File migration disimpan dalam direktori khusus.
3. Aplikasi Spring Boot dijalankan.
4. Flyway membaca file migration.
5. Flyway memeriksa tabel `flyway_schema_history`.
6. Flyway mengidentifikasi migration yang belum dijalankan.
7. Flyway menjalankan migration sesuai urutan versi.
8. Flyway mencatat hasil migration ke dalam tabel history.

Contoh:

Misalnya aplikasi memiliki tiga file migration:

```text
V1__create_students_table.sql
V2__add_email_column.sql
V3__create_courses_table.sql
```

Ketika aplikasi pertama kali dijalankan, Flyway akan menjalankan seluruh migration secara berurutan.

Jika database sudah berada pada versi 2, Flyway hanya menjalankan migration versi 3.

Dengan demikian, developer tidak perlu menjalankan ulang seluruh perubahan database secara manual.

## 3. Mengenal Konsep Database Migration

Sebelum menggunakan Flyway, kita perlu memahami konsep database migration.

### 3.1. Apa Itu Database Migration?

Database migration adalah proses mengelola perubahan struktur dan data database secara bertahap dan terkontrol.

Contoh perubahan:

Migration pertama:

```sql
CREATE TABLE students (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);
```

Migration kedua:

```sql
ALTER TABLE students
ADD COLUMN email VARCHAR(150);
```

Migration ketiga:

```sql
ALTER TABLE students
ADD COLUMN phone_number VARCHAR(20);
```

Setiap perubahan disimpan dalam file terpisah.

Pendekatan ini lebih baik daripada menyimpan seluruh perubahan database dalam satu file SQL besar karena setiap perubahan memiliki riwayat yang jelas.

### 3.2. Perbedaan Database Migration dan Hibernate DDL Auto

Dalam Spring Boot, developer sering menemukan konfigurasi berikut:

```yaml
spring:
  jpa:
    hibernate:
      ddl-auto: update
```

Konfigurasi tersebut memungkinkan Hibernate melakukan penyesuaian struktur database berdasarkan entity JPA.

Namun, Hibernate DDL Auto dan Flyway memiliki tujuan yang berbeda.

| Aspek | Hibernate DDL Auto | Flyway |
|---|---|---|
| Fungsi | Mengelola schema berdasarkan entity | Mengelola perubahan database melalui migration |
| Mekanisme | Otomatis berdasarkan mapping entity | Menggunakan file migration |
| Version history | Tidak menyediakan riwayat migration seperti Flyway | Menyediakan migration history |
| Kontrol SQL | Terbatas pada kemampuan Hibernate | Developer menulis SQL secara eksplisit |
| Version control | Tidak mengelola perubahan sebagai file migration | File migration dapat disimpan di Git |
| Production | Tidak ideal menggunakan `update` | Lebih terkontrol untuk deployment |

Untuk aplikasi yang dikembangkan secara profesional, Flyway dapat digunakan sebagai mekanisme utama pengelolaan schema database.

Biasanya konfigurasi Hibernate diatur seperti berikut:

```yaml
spring:
  jpa:
    hibernate:
      ddl-auto: validate
```

Dengan konfigurasi `validate`, Hibernate memeriksa kesesuaian mapping entity dengan struktur database tanpa melakukan perubahan schema.

### 3.3. Perbedaan Flyway dan Liquibase

Selain Flyway, terdapat tool lain bernama Liquibase.

Keduanya memiliki tujuan yang sama, yaitu mengelola perubahan database.

| Aspek | Flyway | Liquibase |
|---|---|---|
| Format migration | SQL dan Java | SQL, XML, YAML, JSON, Java |
| Pendekatan | Migration berbasis versi | ChangeSet |
| Kemudahan penggunaan | Relatif sederhana | Memiliki konsep konfigurasi lebih banyak |
| SQL langsung | Sangat cocok | Didukung |
| Migration history | `flyway_schema_history` | `DATABASECHANGELOG` |
| Integrasi Spring Boot | Didukung | Didukung |

Flyway cocok untuk developer yang ingin mengelola database migration menggunakan SQL secara sederhana dan eksplisit.

## 4. Mengenal Jenis Migration pada Flyway

Flyway mendukung beberapa jenis migration.

Untuk pemula, tiga konsep yang penting dipahami adalah Versioned Migration, Repeatable Migration, dan Baseline Migration.

### 4.1. Versioned Migration

Versioned Migration merupakan jenis migration yang memiliki nomor versi.

Migration ini digunakan untuk perubahan database yang hanya perlu dijalankan satu kali pada setiap database.

Contoh:

```text
V1__create_students_table.sql
V2__add_email_column.sql
V3__create_courses_table.sql
```

Keterangan:

- `V` merupakan prefix untuk versioned migration.
- `1`, `2`, dan `3` merupakan nomor versi.
- `__` merupakan pemisah antara versi dan deskripsi.
- `create_students_table` merupakan deskripsi migration.
- `.sql` merupakan ekstensi file.

Contoh isi migration:

```sql
CREATE TABLE students (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE
);
```

Setelah migration versi 1 berhasil dijalankan, Flyway mencatatnya dalam tabel history.

Jika aplikasi dijalankan kembali, migration versi 1 tidak akan dieksekusi ulang.

**Catatan penting:** File versioned migration yang sudah diterapkan pada suatu database sebaiknya tidak diubah. Jika membutuhkan perubahan baru, buat file migration dengan versi berikutnya.

### 4.2. Repeatable Migration

Repeatable Migration adalah migration yang akan dijalankan kembali ketika checksum file mengalami perubahan.

Repeatable Migration tidak menggunakan nomor versi.

Penamaannya menggunakan prefix `R__`.

Contoh:

```text
R__create_student_view.sql
```

Isi file:

```sql
CREATE OR REPLACE VIEW student_view AS
SELECT
    id,
    name,
    email
FROM students;
```

Repeatable Migration cocok digunakan untuk:

- Membuat atau memperbarui database view.
- Mengelola stored procedure.
- Mengelola function.
- Mengelola objek database yang definisinya perlu diperbarui.

Berbeda dengan Versioned Migration, Repeatable Migration memang dirancang untuk dijalankan kembali ketika isi file berubah.

Oleh karena itu, SQL di dalamnya sebaiknya bersifat idempotent, misalnya menggunakan `CREATE OR REPLACE VIEW` jika didukung database.

### 4.3. Baseline Migration

Baseline Migration digunakan untuk membantu menangani database yang sudah memiliki struktur sebelumnya.

Misalnya, sebuah aplikasi sudah memiliki banyak migration dari versi 1 sampai 20. Ketika membuat lingkungan database baru, developer dapat menggunakan baseline migration untuk merepresentasikan kondisi database pada versi tertentu.

Contoh:

```text
B20__baseline.sql
```

Baseline Migration memungkinkan lingkungan baru membangun schema dari kondisi baseline, kemudian melanjutkan migration versi berikutnya.

Perlu dibedakan antara Baseline Migration (`B`) dan perintah `baseline` pada Flyway. Keduanya merupakan mekanisme berbeda meskipun sama-sama berkaitan dengan baseline database.

## 5. Persiapan Environment

Pada bagian ini kita akan mulai mengimplementasikan Flyway menggunakan Java Spring Boot dan PostgreSQL.

### 5.1. Teknologi yang Digunakan

| Teknologi | Keterangan |
|---|---|
| Java 21 | Bahasa pemrograman |
| Spring Boot 3.x | Backend framework |
| Maven | Dependency management |
| PostgreSQL | Relational database |
| Flyway | Database migration tool |
| Spring Data JPA | ORM dan database access |
| IntelliJ IDEA | IDE |

### 5.2. Membuat Project Spring Boot

Buka Spring Initializr:

https://start.spring.io/

Gunakan konfigurasi berikut:

```text
Project: Maven
Language: Java
Spring Boot: 3.x
Packaging: Jar
Java: 21
```

Tambahkan dependency:

- Spring Web
- Spring Data JPA
- PostgreSQL Driver
- Flyway Migration

Kemudian generate project dan buka menggunakan IntelliJ IDEA.

### 5.3. Menjalankan PostgreSQL dengan Docker

Agar lebih mudah, kita dapat menjalankan PostgreSQL menggunakan Docker Compose.

Buat file `compose.yaml` pada direktori utama project.

```yaml
services:
  postgres:
    image: postgres:17
    container_name: student-postgres
    environment:
      POSTGRES_DB: student_db
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres123
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres -d student_db"]
      interval: 5s
      timeout: 5s
      retries: 5

volumes:
  postgres_data:
```

Jalankan PostgreSQL:

```bash
docker compose up -d
```

Periksa container:

```bash
docker ps
```

Jika container berjalan dengan baik, PostgreSQL sudah siap digunakan.

Untuk menghentikan container:

```bash
docker compose down
```

Perintah tersebut tidak menghapus named volume. Data database tetap tersimpan selama volume tidak dihapus.

## 6. Instalasi Flyway pada Spring Boot

Setelah project dibuat, kita perlu menambahkan dependency Flyway.

### 6.1. Menambahkan Dependency Maven

Buka file `pom.xml`.

Tambahkan dependency berikut:

```xml
<dependencies>

    <!-- Spring Web -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>

    <!-- Spring Data JPA -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>

    <!-- PostgreSQL Driver -->
    <dependency>
        <groupId>org.postgresql</groupId>
        <artifactId>postgresql</artifactId>
        <scope>runtime</scope>
    </dependency>

    <!-- Flyway Core -->
    <dependency>
        <groupId>org.flywaydb</groupId>
        <artifactId>flyway-core</artifactId>
    </dependency>

    <!-- Flyway PostgreSQL Support -->
    <dependency>
        <groupId>org.flywaydb</groupId>
        <artifactId>flyway-database-postgresql</artifactId>
    </dependency>

</dependencies>
```

**Mengapa terdapat dua dependency Flyway?**

Pada Flyway versi modern, dukungan database tertentu dipisahkan ke dalam modul database.

- `flyway-core`: menyediakan fungsi inti Flyway.
- `flyway-database-postgresql`: menyediakan dukungan khusus PostgreSQL.

Versi dependency sebaiknya mengikuti dependency management Spring Boot agar kompatibilitas antarversi terjaga.

Setelah menambahkan dependency, jalankan:

```bash
mvn clean install
```

Atau lakukan Maven Reload melalui IntelliJ IDEA.

## 7. Konfigurasi Flyway pada Spring Boot

Setelah dependency ditambahkan, kita perlu menghubungkan Spring Boot dengan PostgreSQL dan mengaktifkan Flyway.

Buka file:

```text
src/main/resources/application.yml
```

Tambahkan konfigurasi berikut:

```yaml
spring:
  application:
    name: student-management

  datasource:
    url: jdbc:postgresql://localhost:5432/student_db
    username: postgres
    password: postgres123
    driver-class-name: org.postgresql.Driver

  jpa:
    hibernate:
      ddl-auto: validate
    show-sql: true
    properties:
      hibernate:
        format_sql: true

  flyway:
    enabled: true
    locations: classpath:db/migration
    validate-on-migrate: true
```

Penjelasan konfigurasi:

| Konfigurasi | Fungsi |
|---|---|
| `datasource.url` | Alamat koneksi database |
| `datasource.username` | Username PostgreSQL |
| `datasource.password` | Password PostgreSQL |
| `ddl-auto: validate` | Memeriksa kesesuaian schema dengan entity |
| `show-sql: true` | Menampilkan SQL yang dihasilkan Hibernate |
| `flyway.enabled` | Mengaktifkan Flyway |
| `flyway.locations` | Lokasi file migration |
| `validate-on-migrate` | Melakukan validasi sebelum migration |

Secara default, Flyway menggunakan direktori:

```text
classpath:db/migration
```

Artinya, file migration harus ditempatkan di dalam direktori tersebut agar dapat ditemukan secara otomatis.

## 8. Memahami Struktur Direktori Migration

Sekarang kita akan membuat direktori migration.

Struktur project:

```text
student-management/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/student/
│       │       ├── StudentManagementApplication.java
│       │       ├── controller/
│       │       ├── service/
│       │       ├── repository/
│       │       └── entity/
│       │
│       └── resources/
│           ├── application.yml
│           └── db/
│               └── migration/
│                   ├── V1__create_students_table.sql
│                   ├── V2__add_phone_number.sql
│                   ├── V3__create_courses_table.sql
│                   └── V4__insert_initial_courses.sql
│
├── compose.yaml
└── pom.xml
```

Perhatikan direktori:

```text
resources/db/migration/
```

Direktori tersebut menjadi tempat menyimpan seluruh file SQL migration.

Setiap perubahan database sebaiknya memiliki file migration tersendiri.

## 9. Implementasi Flyway: Membuat Database Student Management

Pada bagian ini kita akan mengimplementasikan beberapa migration secara langsung.

### 9.1. Migration Pertama: Membuat Tabel Students

Buat file:

```text
V1__create_students_table.sql
```

Isi file:

```sql
CREATE TABLE students (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

Penjelasan:

- `CREATE TABLE`: membuat tabel baru.
- `BIGSERIAL`: membuat kolom ID dengan mekanisme auto-increment PostgreSQL.
- `PRIMARY KEY`: menentukan primary key.
- `VARCHAR(100)`: menyimpan data teks dengan panjang maksimal 100 karakter.
- `NOT NULL`: memastikan kolom wajib memiliki nilai.
- `UNIQUE`: memastikan email tidak memiliki duplikasi.
- `DEFAULT CURRENT_TIMESTAMP`: memberikan nilai waktu secara otomatis.

Ketika aplikasi pertama kali dijalankan, Flyway akan mengeksekusi file tersebut.

### 9.2. Migration Kedua: Menambahkan Kolom Phone Number

Misalnya, kebutuhan aplikasi berkembang dan kita perlu menyimpan nomor telepon mahasiswa.

Buat file:

```text
V2__add_phone_number.sql
```

Isi:

```sql
ALTER TABLE students
ADD COLUMN phone_number VARCHAR(20);
```

Perintah `ALTER TABLE` digunakan untuk mengubah struktur tabel yang sudah ada.

Pada contoh ini kita menambahkan kolom `phone_number`.

Mengapa tidak mengubah file V1?

Karena migration V1 mungkin sudah dijalankan pada database developer lain atau server production.

Jika file V1 diubah, checksum-nya akan berbeda dengan checksum yang sebelumnya tersimpan di database.

Oleh karena itu, setiap perubahan baru harus dibuat sebagai migration baru.

### 9.3. Migration Ketiga: Membuat Tabel Courses

Selanjutnya, kita akan membuat tabel untuk menyimpan informasi mata kuliah.

Buat file:

```text
V3__create_courses_table.sql
```

Isi:

```sql
CREATE TABLE courses (
    id BIGSERIAL PRIMARY KEY,
    course_code VARCHAR(20) NOT NULL UNIQUE,
    course_name VARCHAR(150) NOT NULL,
    credits INTEGER NOT NULL
);
```

Tabel ini akan menyimpan:

- ID mata kuliah.
- Kode mata kuliah.
- Nama mata kuliah.
- Jumlah SKS.

### 9.4. Migration Keempat: Menambahkan Data Awal

Flyway juga dapat digunakan untuk memasukkan data awal ke database.

Buat file:

```text
V4__insert_initial_courses.sql
```

Isi:

```sql
INSERT INTO courses (
    course_code,
    course_name,
    credits
)
VALUES
    ('IF101', 'Pemrograman Dasar', 3),
    ('IF102', 'Basis Data', 3),
    ('IF103', 'Struktur Data', 3);
```

Migration ini akan memasukkan tiga data mata kuliah.

Penggunaan migration untuk data awal cocok untuk data referensi yang diperlukan aplikasi, seperti kategori, jenis pengguna, atau daftar status.

### 9.5. Menjalankan Migration

Setelah semua file migration dibuat, jalankan aplikasi Spring Boot.

```bash
mvn spring-boot:run
```

Ketika aplikasi berjalan, Flyway akan:

1. Terhubung ke PostgreSQL.
2. Membuat tabel `flyway_schema_history` jika belum tersedia.
3. Membaca seluruh file migration.
4. Memeriksa migration yang sudah dijalankan.
5. Menjalankan migration yang belum diterapkan.
6. Mencatat hasil eksekusi migration.

Jika seluruh migration berhasil, database akan memiliki tabel:

```text
students
courses
flyway_schema_history
```

## 10. Mengenal Tabel flyway_schema_history

Salah satu fitur penting Flyway adalah menyimpan riwayat migration pada tabel khusus.

Nama tabel default:

```text
flyway_schema_history
```

Tabel ini dibuat dan dikelola oleh Flyway.

Untuk melihat isinya, jalankan query:

```sql
SELECT *
FROM flyway_schema_history
ORDER BY installed_rank;
```

Beberapa kolom penting:

| Kolom | Fungsi |
|---|---|
| `installed_rank` | Urutan migration yang diterapkan |
| `version` | Versi migration |
| `description` | Deskripsi migration |
| `type` | Jenis migration |
| `script` | Nama file migration |
| `checksum` | Nilai checksum migration |
| `installed_by` | Pengguna database yang menjalankan migration |
| `installed_on` | Waktu migration diterapkan |
| `execution_time` | Lama eksekusi migration |
| `success` | Status keberhasilan migration |

Contoh ilustrasi:

| Version | Description | Success |
|---|---|---|
| 1 | create students table | true |
| 2 | add phone number | true |
| 3 | create courses table | true |
| 4 | insert initial courses | true |

Dengan adanya tabel tersebut, Flyway dapat mengetahui perubahan mana yang sudah diterapkan dan mana yang masih menunggu untuk dijalankan.

### 10.1. Apa Itu Checksum?

Checksum merupakan nilai yang digunakan Flyway untuk mendeteksi perubahan isi file migration.

Misalnya, file berikut sudah diterapkan:

```text
V1__create_students_table.sql
```

Kemudian seseorang mengubah isi file tersebut.

Ketika Flyway melakukan validasi, Flyway dapat mendeteksi bahwa checksum file saat ini berbeda dengan checksum yang tersimpan pada database.

Hal ini membantu mencegah perubahan migration lama yang tidak disengaja.

**Prinsip penting: migration yang sudah diterapkan jangan diedit. Buat migration baru untuk setiap perubahan berikutnya.**

## 11. Mengintegrasikan Flyway dengan Entity JPA

Setelah database berhasil dibuat menggunakan Flyway, langkah selanjutnya adalah menghubungkannya dengan entity JPA.

### 11.1. Membuat Entity Student

Buat file:

```text
entity/Student.java
```

Isi:

```java
package com.example.student.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "students")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false, unique = true, length = 150)
    private String email;

    @Column(name = "phone_number", length = 20)
    private String phoneNumber;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    public Student() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
```

Perhatikan bahwa struktur entity harus sesuai dengan tabel yang dibuat oleh migration.

### 11.2. Membuat Repository

Buat file:

```text
repository/StudentRepository.java
```

Isi:

```java
package com.example.student.repository;

import com.example.student.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository
        extends JpaRepository<Student, Long> {
}
```

Repository digunakan untuk melakukan operasi database melalui Spring Data JPA.

### 11.3. Membuat Service

Buat file:

```text
service/StudentService.java
```

Isi:

```java
package com.example.student.service;

import com.example.student.entity.Student;
import com.example.student.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public List<Student> findAll() {
        return repository.findAll();
    }

    public Student save(Student student) {
        return repository.save(student);
    }

    public Student findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Student not found"));
    }

    public void delete(Long id) {
        repository.delete(findById(id));
    }
}
```

### 11.4. Membuat Controller

Buat file:

```text
controller/StudentController.java
```

Isi:

```java
package com.example.student.controller;

import com.example.student.entity.Student;
import com.example.student.service.StudentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    @GetMapping
    public List<Student> findAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Student findById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public Student save(@RequestBody Student student) {
        return service.save(student);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
```

Sekarang kita sudah memiliki REST API sederhana yang menggunakan PostgreSQL dan Flyway.

Flyway bertanggung jawab mengelola perubahan struktur database, sedangkan Spring Data JPA bertanggung jawab membantu aplikasi melakukan operasi data.

## 12. Menambahkan Migration Baru pada Aplikasi yang Sudah Berjalan

Misalnya aplikasi sudah berjalan dan memiliki tabel `students`.

Beberapa waktu kemudian, kita ingin menambahkan kolom `address`.

Jangan mengubah migration sebelumnya.

Buat file baru:

```text
V5__add_student_address.sql
```

Isi:

```sql
ALTER TABLE students
ADD COLUMN address VARCHAR(255);
```

Jalankan kembali aplikasi:

```bash
mvn spring-boot:run
```

Flyway akan mendeteksi bahwa migration V1 sampai V4 sudah diterapkan.

Flyway kemudian menjalankan V5.

Setelah itu, tambahkan property pada entity:

```java
@Column(length = 255)
private String address;
```

Tambahkan getter dan setter sesuai kebutuhan.

Inilah salah satu keuntungan utama menggunakan Flyway: perubahan database dapat dilakukan secara bertahap tanpa perlu membangun ulang seluruh database.

## 13. Menjalankan Flyway Menggunakan Maven

Selain melalui startup Spring Boot, Flyway juga dapat dioperasikan menggunakan Maven Plugin.

Namun, untuk pemula perlu diketahui bahwa penggunaan Maven Plugin merupakan pendekatan terpisah dari integrasi otomatis Spring Boot.

Jika ingin menggunakan Maven Plugin, tambahkan konfigurasi plugin Flyway pada `pom.xml` dengan versi yang kompatibel.

Beberapa perintah yang umum digunakan:

### 13.1. Info

```bash
mvn flyway:info
```

Digunakan untuk melihat informasi migration, termasuk status migration yang sudah dan belum diterapkan.

### 13.2. Migrate

```bash
mvn flyway:migrate
```

Menjalankan migration yang belum diterapkan.

### 13.3. Validate

```bash
mvn flyway:validate
```

Memvalidasi kesesuaian migration dengan riwayat yang tercatat di database.

### 13.4. Repair

```bash
mvn flyway:repair
```

Memperbaiki metadata schema history Flyway, misalnya menangani entri migration yang gagal atau memperbarui informasi checksum sesuai kondisi yang telah direkonsiliasi.

**Peringatan:** Repair bukan perintah untuk memperbaiki struktur database yang rusak. Periksa kondisi database terlebih dahulu sebelum menjalankannya.

## 14. Memahami Perintah Penting Flyway

Berikut beberapa perintah yang perlu diketahui.

| Perintah | Fungsi |
|---|---|
| `migrate` | Menjalankan migration |
| `info` | Melihat status migration |
| `validate` | Memeriksa konsistensi migration |
| `repair` | Memperbaiki metadata schema history |
| `baseline` | Menandai database yang sudah ada dengan versi baseline |
| `clean` | Menghapus objek database yang dikelola Flyway |

Perhatian khusus pada perintah `clean`.

Perintah tersebut dapat menghapus objek database dalam schema yang dikelola Flyway. Jangan menjalankannya sembarangan, terutama pada production.

Dalam praktik profesional, operasi destructive seperti ini harus dibatasi.

## 15. Menangani Kesalahan yang Sering Terjadi

Ketika menggunakan Flyway, ada beberapa kesalahan yang sering ditemui pemula.

### 15.1. Migration Checksum Mismatch

Contoh pesan kesalahan:

```text
Validate failed:
Migration checksum mismatch
```

Penyebab:

- File migration lama telah diubah.
- Isi file SQL berbeda dari yang pernah diterapkan.
- File migration yang digunakan developer berbeda dengan file pada database.

Solusi:

1. Periksa file migration yang bermasalah.
2. Periksa riwayat migration.
3. Jika migration sudah diterapkan, jangan langsung mengubah checksum menggunakan repair.
4. Kembalikan file ke versi semula jika perubahan tidak disengaja.
5. Jika memang membutuhkan perubahan schema, buat migration baru.

### 15.2. Migration Failed

Contoh:

```text
Migration V3__create_courses_table.sql failed
```

Penyebab:

- Syntax SQL salah.
- Tabel sudah tersedia.
- Kolom yang direferensikan tidak ditemukan.
- Foreign key tidak valid.
- User database tidak memiliki izin yang diperlukan.

Solusi:

Periksa pesan error PostgreSQL dan kondisi database.

Pada PostgreSQL, perubahan dalam satu transaksi umumnya dapat di-rollback ketika migration gagal. Namun, perilaku transaksi dan pemulihan tetap bergantung pada database serta jenis perintah yang dijalankan.

Jangan langsung menghapus catatan history secara manual.

### 15.3. Database Connection Failed

Contoh:

```text
Connection refused
```

Penyebab:

- PostgreSQL belum berjalan.
- Port database salah.
- Username atau password salah.
- Host database tidak dapat dijangkau.

Solusi:

Periksa container:

```bash
docker ps
```

Periksa konfigurasi:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/student_db
```

Pastikan PostgreSQL dapat diakses dari lingkungan tempat aplikasi berjalan.

### 15.4. Migration File Tidak Ditemukan

Penyebab:

- File berada pada direktori yang salah.
- Penamaan file tidak mengikuti standar Flyway.
- Prefix atau separator salah.

Pastikan file berada di:

```text
src/main/resources/db/migration/
```

Contoh penamaan yang benar:

```text
V1__create_students_table.sql
V2__add_phone_number.sql
```

Contoh yang salah:

```text
create_students_table.sql
V1_create_students_table.sql
migration_V1.sql
```

### 15.5. Hibernate Schema Validation Failed

Contoh:

```text
Schema-validation:
missing column [phone_number]
```

Penyebab:

Entity JPA memiliki kolom yang belum tersedia pada database.

Solusi:

1. Periksa entity.
2. Periksa file migration.
3. Pastikan migration berhasil dijalankan.
4. Pastikan nama tabel dan kolom sesuai.

Ingat bahwa `ddl-auto: validate` hanya memeriksa kesesuaian struktur, bukan membuat kolom secara otomatis.

## 16. Praktik Terbaik Menggunakan Flyway

Dalam pengembangan aplikasi profesional, terdapat beberapa prinsip yang sebaiknya diterapkan.

### 16.1. Jangan Mengubah Migration yang Sudah Dijalankan

Contoh:

```text
V1__create_students_table.sql
```

Jika sudah diterapkan pada database bersama, jangan mengubah file tersebut.

Buat migration baru:

```text
V2__add_phone_number.sql
```

Prinsip ini menjaga konsistensi antara seluruh lingkungan database.

### 16.2. Gunakan Penamaan yang Konsisten

Gunakan nama file yang menjelaskan perubahan database.

Contoh:

```text
V1__create_users_table.sql
V2__create_roles_table.sql
V3__add_user_role_relation.sql
V4__add_user_status.sql
```

Hindari nama yang tidak jelas seperti:

```text
V1__update.sql
V2__fix.sql
V3__changes.sql
```

### 16.3. Simpan Migration di Git

Semua file migration harus masuk ke version control.

Contoh:

```bash
git add src/main/resources/db/migration/
git commit -m "Add student database migrations"
```

Dengan demikian, setiap developer dapat menggunakan riwayat migration yang sama.

### 16.4. Gunakan Backup Sebelum Migration Production

Sebelum menjalankan perubahan database yang berisiko, pastikan tersedia backup yang dapat dipulihkan.

Migration tidak menggantikan strategi backup dan recovery.

### 16.5. Gunakan Environment Variable

Jangan menyimpan password database production secara langsung di file konfigurasi yang masuk Git.

Contoh:

```yaml
spring:
  datasource:
    url: ${DB_URL}
    username: ${DB_USERNAME}
    password: ${DB_PASSWORD}
```

### 16.6. Gunakan Strategi Expand and Contract

Untuk aplikasi yang sudah berjalan dan digunakan banyak pengguna, perubahan database harus mempertimbangkan kompatibilitas dengan versi aplikasi sebelumnya.

Contoh ketika ingin mengganti kolom `name` menjadi `full_name`.

Jangan langsung menghapus kolom lama.

Gunakan tahapan:

1. Tambahkan kolom `full_name`.
2. Perbarui aplikasi agar dapat membaca dan menulis kolom baru.
3. Lakukan pemindahan data.
4. Pastikan aplikasi sudah tidak menggunakan kolom `name`.
5. Hapus kolom lama melalui migration berikutnya.

Strategi ini dikenal sebagai Expand and Contract dan membantu mengurangi risiko downtime ketika deployment.

### 16.7. Uji Migration Sebelum Production

Sebelum migration diterapkan pada production:

- Jalankan pada database development.
- Jalankan pengujian integrasi.
- Periksa hasil perubahan schema.
- Uji kompatibilitas aplikasi.
- Evaluasi dampak migration terhadap data yang sudah tersedia.

### 16.8. Gunakan Migration yang Aman untuk Data Besar

Untuk tabel dengan jutaan baris, operasi seperti `ALTER TABLE`, perubahan tipe data, dan penambahan index dapat memengaruhi performa database.

Pertimbangkan:

- Locking.
- Durasi migration.
- Ukuran tabel.
- Penggunaan transaksi.
- Strategi batch.
- Ketersediaan database selama deployment.

Jangan menganggap semua migration SQL dapat dijalankan tanpa risiko pada production.

## 17. Implementasi Flyway dalam Deployment Production

Pada aplikasi production, Flyway dapat diintegrasikan ke dalam proses CI/CD.

Contoh alur:

```mermaid
flowchart TD
    A[Developer] --> B[Commit Code to Git]
    B --> C[CI/CD Pipeline]
    C --> D[Build Spring Boot Application]
    D --> E[Run Automated Tests]
    E --> F[Deploy Application]
    F --> G[Flyway Migration]
    G --> H[Database Updated]
    H --> I[Application Ready]
```

Ketika aplikasi Spring Boot dijalankan, Flyway dapat melakukan migration sebelum komponen JPA menggunakan database.

Namun, pada sistem berskala besar, migration dapat dipisahkan menjadi tahap deployment tersendiri.

Hal ini berguna untuk:

- Mengontrol waktu migration.
- Menghindari beberapa instance aplikasi menjalankan migration secara bersamaan.
- Memisahkan hak akses database migration dan database runtime.
- Mengelola perubahan database dengan proses approval.

Untuk aplikasi kecil dan menengah, integrasi otomatis Spring Boot dapat menjadi pilihan yang praktis.

Untuk sistem production yang kompleks, evaluasi penggunaan migration sebagai bagian khusus dari pipeline deployment.

## 18. Kesimpulan

Flyway merupakan salah satu tool penting dalam pengembangan aplikasi Java Spring Boot, khususnya untuk mengelola perubahan struktur dan data database.

Dengan menggunakan Flyway, developer tidak perlu melakukan perubahan database secara manual pada setiap lingkungan.

Seluruh perubahan dapat dikelola melalui file migration yang memiliki versi dan riwayat eksekusi.

Beberapa konsep penting yang harus dipahami:

1. Database Migration merupakan proses pengelolaan perubahan database secara terstruktur.
2. Versioned Migration digunakan untuk perubahan yang dijalankan satu kali.
3. Repeatable Migration digunakan untuk perubahan objek database yang dapat dijalankan kembali ketika definisinya berubah.
4. Baseline Migration membantu membangun lingkungan baru dari kondisi schema tertentu.
5. `flyway_schema_history` digunakan untuk menyimpan riwayat migration.
6. Checksum membantu mendeteksi perubahan file migration.
7. Spring Boot dapat menjalankan migration secara otomatis ketika aplikasi dimulai.
8. Migration yang sudah diterapkan sebaiknya tidak diubah.
9. Flyway dan Hibernate DDL Auto memiliki fungsi yang berbeda.

Bagi Java Spring Boot developer, memahami Flyway merupakan salah satu keterampilan penting untuk membangun aplikasi backend yang konsisten, terstruktur, dan lebih mudah dipelihara.

---

## 19. Latihan Praktik

Untuk menguji pemahaman, kerjakan latihan berikut.

### Latihan 1: Membuat Tabel Departments

Buat migration baru untuk membuat tabel `departments`.

Ketentuan:

- `id`: BIGSERIAL PRIMARY KEY.
- `department_code`: VARCHAR(20), UNIQUE, NOT NULL.
- `department_name`: VARCHAR(100), NOT NULL.
- `created_at`: TIMESTAMP dengan default CURRENT_TIMESTAMP.

Nama file:

```text
V6__create_departments_table.sql
```

### Latihan 2: Menambahkan Relasi Department

Tambahkan kolom `department_id` pada tabel `students`.

Ketentuan:

- Tipe data BIGINT.
- Menggunakan foreign key.
- Referensi menuju tabel `departments`.

Nama file:

```text
V7__add_department_to_students.sql
```

Contoh SQL:

```sql
ALTER TABLE students
ADD COLUMN department_id BIGINT;

ALTER TABLE students
ADD CONSTRAINT fk_students_department
FOREIGN KEY (department_id)
REFERENCES departments(id);
```

### Latihan 3: Membuat Data Awal

Masukkan minimal tiga data department.

Nama file:

```text
V8__insert_initial_departments.sql
```

### Latihan 4: Membuat Database View

Buat Repeatable Migration untuk menampilkan data mahasiswa beserta nama department.

Nama file:

```text
R__create_student_department_view.sql
```

### Latihan 5: Eksperimen Migration

Lakukan percobaan berikut:

1. Jalankan aplikasi pertama kali.
2. Periksa tabel `flyway_schema_history`.
3. Jalankan aplikasi kembali.
4. Periksa apakah migration dijalankan ulang.
5. Tambahkan migration baru.
6. Jalankan aplikasi kembali.
7. Periksa perubahan pada database.

## 20. Evaluasi Pemahaman

Jawablah pertanyaan berikut:

1. Apa yang dimaksud dengan database migration?
2. Mengapa aplikasi Spring Boot membutuhkan Flyway?
3. Apa perbedaan Versioned Migration dan Repeatable Migration?
4. Mengapa file migration yang sudah dijalankan sebaiknya tidak diubah?
5. Apa fungsi tabel `flyway_schema_history`?
6. Apa fungsi checksum pada Flyway?
7. Apa perbedaan `ddl-auto: update` dan `ddl-auto: validate`?
8. Bagaimana Flyway mengetahui migration yang belum dijalankan?
9. Apa fungsi perintah `flyway migrate`?
10. Mengapa database production perlu di-backup sebelum migration berisiko?

---

## 21. Referensi Pembelajaran

Gunakan dokumentasi resmi berikut untuk memperdalam pemahaman:

1. [Flyway Official Documentation](https://documentation.red-gate.com/flyway)
2. [Flyway Migrations](https://documentation.red-gate.com/flyway/flyway-concepts/migrations)
3. [Flyway Validate](https://documentation.red-gate.com/flyway/reference/commands/validate)
4. [Spring Boot Database Initialization](https://docs.spring.io/spring-boot/how-to/data-initialization.html)
5. [Spring Boot Application Properties](https://docs.spring.io/spring-boot/appendix/application-properties/)

**Materi selanjutnya:** Integrasi Flyway dengan Spring Boot untuk mengelola perubahan database pada aplikasi REST API yang menggunakan PostgreSQL dan Spring Data JPA.