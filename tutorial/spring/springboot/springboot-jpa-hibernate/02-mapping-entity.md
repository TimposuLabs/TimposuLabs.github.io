---
sidebar_position: 2
title: 'Mapping Entity'
---

## 🌐 Mapping / Pemetaan Entity (Object-Relational Mapping)

Dalam **JPA** (Jakarta Persistence API), sebuah kelas Java biasa (POJO) dipetakan ke tabel database menggunakan **Annotation/Anotasi**. Kelas seperti ini disebut **entity**.

![Hibernate](/img/hibernate/jpa-mapping-entity.png)

Buat `Student.java` di package `com.timposulabs.belajar.entity`:

```java
package com.timposulabs.belajar.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "student")
public class Student {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
	private Long id;
	
	@Column(name = "first_name")
	private String firstName;
	
	@Column(name = "last_name")
	private String lastName;
	
	@Column(name = "email")
	private String email;

	public Student() {
	}

	public Student(String firstName, String lastName, String email) {
		this.firstName = firstName;
		this.lastName = lastName;
		this.email = email;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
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
		return "Student [id=" + id + ", firstName=" + firstName + ", lastName=" + lastName + ", email=" + email + "]";
	}
}
```

## 1️⃣ Annotation/Anotasi Tingkat Kelas (Class Level)

* `@Entity`
    * **Fungsi**: Memberitahu JPA bahwa kelas ini adalah entity.
    * **Penting**: Tanpa anotasi ini, kelas tidak dikenali sebagai entity.
* `@Table(name = "student")`
    * **Fungsi**: Menentukan nama tabel.
    * **Penjelasan**: Anotasi ini opsional. Tanpanya, nama tabel ditentukan dari nama class mengikuti aturan penamaan yang berlaku.

## 2️⃣ Annotation/Anotasi Tingkat Properti (Field Level)

* `@Id`
    * **Fungsi**: Menandai field sebagai **Primary Key**. Nilainya unik dan tidak boleh `NULL`.
    * **Kaitan**: Setiap entity wajib memiliki *identifier*.
* `@GeneratedValue(strategy = GenerationType.IDENTITY)`
    * **Fungsi**: Mengatur cara nilai ID dibuat.
    * **Penjelasan**: Dengan `IDENTITY`, database yang mengisi `id` memakai `AUTO_INCREMENT`. Kode kita tidak perlu menghitungnya.
* `@Column(name = "first_name")`
    * **Fungsi**: Memetakan field Java ke kolom tertentu.
    * **Kasus**: Java memakai *camelCase* (`firstName`), sedangkan kolom database memakai *snake_case* (`first_name`).

:::tip
`@Column` dan `@Table` memang opsional, tetapi menuliskan namanya secara eksplisit lebih aman. Tanpa itu, mengganti nama field saat *refactoring* bisa membuat pemetaan tidak lagi cocok dengan kolom yang sudah ada.
:::

:::info
Selain `GenerationType.IDENTITY` terdapat beberapa jenis lain. Berikut tabel perbandingannya:

| Jenis Strategi	| Cara Kerja	| Database yang Cocok	| Kelebihan |	Kekurangan |
| --- | --- | --- | --- | --- |
| `IDENTITY`	| Memakai kolom *auto-increment*, ID dibuat saat data dimasukkan.	| MySQL, MariaDB, SQL Server, DB2, PostgreSQL. |	Sederhana dan umum digunakan.	| Hibernate tidak bisa melakukan *batch insert* karena ID baru diketahui setelah `INSERT`. |
| `SEQUENCE` |	Mengambil nilai dari objek *sequence* sebelum data dimasukkan.	| PostgreSQL, Oracle, SQL Server, MariaDB. |	Mendukung *batch insert*.	| Membutuhkan *sequence*. MySQL tidak memilikinya. |
| `TABLE`	| Memakai tabel khusus untuk mensimulasikan *sequence*.	| Umumnya semua database relasional. |	Tidak bergantung pada fitur khusus database. |	Cenderung paling lambat karena ada akses tambahan ke tabel. |
| `AUTO` |	Hibernate memilih strategi. |	Bergantung pada dialek dan tipe ID. |	Praktis. |	Pilihannya bisa berbeda saat database atau versi Hibernate berganti. |
| `UUID`	| Membuat nilai unik 128-bit.	| Cocok untuk sistem terdistribusi.	| Unik tanpa koordinasi terpusat.	| Ukuran lebih besar daripada angka. |

Untuk memulai, `IDENTITY` pada MySQL sudah cukup. Jika aturan ID perusahaan tidak bisa dipenuhi strategi bawaan, Hibernate juga menyediakan cara membuat generator sendiri.

*ID yang sulit ditebak **bukan pengganti** pemeriksaan hak akses.*
:::

## 3️⃣ Pentingnya Constructor dan Getter/Setter

* **No-Argument Constructor** (`public Student() {}`): **Wajib ada**, dengan akses `public` atau `protected`. Hibernate memakainya saat membuat objek dari data database. Java hanya memberikannya otomatis jika kelas **tidak punya constructor lain**.
* **Parameterized Constructor**: Mempermudah membuat objek baru, misal `new Student("Budi", "Sanjaya", "budi@mail.com")`. `id` tidak disertakan karena diisi database.
* **Getter & Setter**: Dipakai kode kita untuk membaca dan mengubah nilai. Karena `@Id` diletakkan di **field**, Hibernate mengakses field secara langsung.

:::tip
Banyak programmer Java memakai **[Lombok](https://projectlombok.org/)** untuk mengurangi penulisan `Getter`, `Setter`, dan `Constructor`. **Namun**, memahami struktur manual seperti di atas adalah dasar yang perlu dikuasai terlebih dahulu.
:::

## 🏗️ Membuat Tabel dari Kode Java

Pada bab sebelumnya, tabel dibuat dengan script SQL. Hibernate juga bisa membuat tabel dari anotasi entity, lewat properti `spring.jpa.hibernate.ddl-auto`.

| Nilai | Yang dilakukan saat aplikasi berjalan | Data lama |
| --- | --- | --- |
| `none` | Tidak mengubah struktur | Aman |
| `validate` | Memeriksa kecocokan entity dengan tabel, tanpa mengubah | Aman |
| `update` | Menambahkan yang belum ada, misalnya kolom baru | Dipertahankan, tetapi struktur berubah |
| `create` | **Menghapus** tabel entity, lalu membuatnya lagi | **Hilang** |
| `create-drop` | Seperti `create`, lalu **menghapus** tabel saat aplikasi berhenti | **Hilang** |

:::note
Jika properti ini tidak ditulis, untuk MySQL nilainya `none`. Untuk database *embedded* seperti H2, bawaannya bisa `create-drop`.
:::

### Percobaan

**`create`**: tambahkan `spring.jpa.hibernate.ddl-auto=create`, lalu jalankan. Karena `show-sql` aktif, terlihat SQL yang dijalankan:

```
Hibernate: drop table if exists student
Hibernate: create table student (id bigint not null auto_increment, email varchar(255), first_name varchar(255), last_name varchar(255), primary key (id)) engine=InnoDB
Hello World
```

Setiap aplikasi dijalankan, isi tabel hilang.

**`update`**: hapus kolom `email` lewat `ALTER TABLE student DROP COLUMN email;`, ganti nilai properti menjadi `update`, lalu jalankan:

```
Hibernate: alter table student add column email varchar(255)
```

Kolom dibuat kembali, dan baris yang sudah ada tetap tersimpan. Namun **isi kolom lama tidak kembali**: nilainya `NULL`.

**`validate`**: hapus lagi kolom `email`, lalu jalankan dengan `validate`. Aplikasi gagal start:

```
Schema validation: missing column [email] in table [student]
```

Tambahkan kembali kolomnya sebelum lanjut:

```sql
ALTER TABLE student ADD COLUMN email VARCHAR(255);
```

:::danger
Jangan memakai `create`, `create-drop`, atau `update` pada database **produksi**. Dua yang pertama menghapus data. `update` mengubah struktur tanpa proses tinjauan, dan bisa berdampak pada aplikasi lain yang memakai database yang sama.

Untuk aplikasi sungguhan, kelola struktur lewat **script SQL** yang disimpan di Git, atau alat migrasi seperti **Flyway** dan **Liquibase**.
:::

Pembuatan tabel otomatis berguna untuk latihan, project kecil milik sendiri, dan [integration test dengan database di memori](/spring/springboot-unit-test/database-integration-testing/konfigurasi-h2).

:::info
Bab relasi (mulai One-to-One) memakai `spring.jpa.hibernate.ddl-auto=update` agar tabel baru dibuat otomatis **di database latihan**. Untuk bab dasar ini, hapus kembali properti tersebut.
:::

## 🔢 Mengatur AUTO_INCREMENT di MySQL

Perintah berikut dijalankan di klien database, bukan dari Java.

**Memulai dari angka tertentu:**

```sql
ALTER TABLE student AUTO_INCREMENT = 3000;
```

Data berikutnya mendapat `id` `3000`, lalu `3001`, dan seterusnya.

:::note
Nilainya tidak bisa diturunkan di bawah ID yang masih ada. Pada percobaan, ketika tabel sudah memiliki `id` 3000, perintah `AUTO_INCREMENT = 1` tidak membuat ID kembali ke 1. Data berikutnya mendapat `3001`.
:::

**Mengosongkan tabel dan mengulang dari 1:**

```sql
TRUNCATE TABLE student;
```

:::danger
`TRUNCATE` **menghapus seluruh data** di tabel dan tidak bisa dibatalkan dengan `ROLLBACK`. Pakai hanya pada database latihan. MySQL juga menolaknya jika tabel tersebut dirujuk *foreign key* tabel lain.
:::

ID tidak dijamin berurutan tanpa celah, misalnya setelah ada data yang dihapus. Jangan menjadikan ID sebagai nomor urut bisnis.

:::info
**Source Code**: https://github.com/TimposuLabs/belajar-springboot-jpa-hibernate-basic/tree/main/01-belajar-hibernate
:::
