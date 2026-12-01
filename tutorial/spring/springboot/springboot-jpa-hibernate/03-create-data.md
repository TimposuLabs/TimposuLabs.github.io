---
sidebar_position: 3
title: 'Create Data'
---

Menyimpan data (**Create**) berarti mengubah objek entity menjadi baris baru di tabel. Kita memakai entity `Student` dari bab sebelumnya.

:::tip
Agar `id` pada output Anda sama dengan contoh, kosongkan dulu tabel latihan dengan `TRUNCATE TABLE student;`.
:::

## 1️⃣ Repository / DAO

**DAO** (*Data Access Object*) adalah lapisan yang bertugas berbicara dengan database. DAO kita memakai `EntityManager`, komponen utama JPA untuk menyimpan dan mengambil entity.

* Interface `StudentDAO` di package `com.timposulabs.belajar.dao`:

```java
package com.timposulabs.belajar.dao;

import com.timposulabs.belajar.entity.Student;

public interface StudentDAO {

	void save(Student student);
}
```

* Implementasinya, `StudentDAOImpl`:

```java
package com.timposulabs.belajar.dao;

import com.timposulabs.belajar.entity.Student;
import jakarta.persistence.EntityManager;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
public class StudentDAOImpl implements StudentDAO {

	private final EntityManager entityManager;
	
	public StudentDAOImpl(EntityManager entityManager) {
		this.entityManager = entityManager;
	}

	@Override
	@Transactional
	public void save(Student student) {
		entityManager.persist(student);
	}
}
```

## ✍️ Penjelasan

### `@Repository`

* **Fungsi**: Menandai kelas sebagai komponen akses data, sehingga didaftarkan sebagai bean lewat [component scanning](/spring/springboot/spring-core/component-scanning).
* **Tambahan**: Spring menerjemahkan exception dari lapisan persistensi menjadi hierarki `DataAccessException` yang seragam dan *unchecked*.

### `@Transactional`

* **Fungsi**: Menjalankan method di dalam **transaksi**. Gunakan dari package `org.springframework.transaction.annotation`.
* **Peran**: Transaksi di-**commit** jika method selesai dengan baik. Secara bawaan, transaksi di-**rollback** jika method melempar `RuntimeException` atau `Error`.

Jika anotasi ini dihapus dari `save`, pemanggilannya gagal:

```
InvalidDataAccessApiUsageException: No EntityManager with actual transaction available for current thread - cannot reliably process 'persist' call
```

### `EntityManager`

* Disuntikkan lewat [constructor injection](/spring/springboot/spring-core/constructor-injection).
* Spring Boot sudah menyiapkannya berdasarkan konfigurasi `DataSource`.

### `entityManager.persist(student)`

* Mengubah status objek dari *transient* (hanya ada di memori) menjadi *managed* (dikelola JPA).
* Hibernate menjalankan SQL `INSERT`. Dengan strategi `IDENTITY`, ID hasil database langsung diisikan ke objek.

:::note
Pada bab tingkat lanjut seperti arsitektur *service*, `@Transactional` biasanya diletakkan di lapisan service, agar beberapa operasi DAO berada dalam satu transaksi. Di bab ini diletakkan di DAO supaya contohnya sederhana.
:::

## 2️⃣ Main Class

Parameter method `commandLineRunner` diisi oleh Spring. Cukup tulis `StudentDAO`:

```java
@Bean
public CommandLineRunner commandLineRunner(StudentDAO studentDAO) {
	return runner -> {
		createStudent(studentDAO);
	};
}

private void createStudent(StudentDAO studentDAO) {
	System.out.println("Creating Student...");
	Student student = new Student("Ucup", "Topekox", "ucup@gmail.com");
	System.out.println("Sebelum disimpan, id = " + student.getId());
	studentDAO.save(student);
	System.out.println("Saved student with id " + student.getId());
}
```

Import tambahan: `com.timposulabs.belajar.dao.StudentDAO` dan `com.timposulabs.belajar.entity.Student`.

Hasilnya:

```
Creating Student...
Sebelum disimpan, id = null
Hibernate: insert into student (email,first_name,last_name) values (?,?,?)
Saved student with id 1
```

Perhatikan `id` yang semula `null` terisi setelah disimpan.

## 3️⃣ Menyimpan Beberapa Data

Ganti pemanggilan di `commandLineRunner` dengan method berikut:

```java
private void createMultipleStudent(StudentDAO studentDAO) {
	studentDAO.save(new Student("Ade", "Agustian", "adep@gmail.com"));
	studentDAO.save(new Student("Azwar", "Anas", "azwar@gmail.com"));
	studentDAO.save(new Student("Abdul", "Munir", "munir@gmail.com"));
	studentDAO.save(new Student("Made", "Cantika", "cantika@gmail.com"));
}
```

```
Hibernate: insert into student (email,first_name,last_name) values (?,?,?)
Hibernate: insert into student (email,first_name,last_name) values (?,?,?)
Hibernate: insert into student (email,first_name,last_name) values (?,?,?)
Hibernate: insert into student (email,first_name,last_name) values (?,?,?)
```

Cek database:

```
mysql> select * from student;
+----+------------+-----------+-------------------+
| id | first_name | last_name | email             |
+----+------------+-----------+-------------------+
|  1 | Ucup       | Topekox   | ucup@gmail.com    |
|  2 | Ade        | Agustian  | adep@gmail.com    |
|  3 | Azwar      | Anas      | azwar@gmail.com   |
|  4 | Abdul      | Munir     | munir@gmail.com   |
|  5 | Made       | Cantika   | cantika@gmail.com |
+----+------------+-----------+-------------------+
```

:::note
Setiap `save` di atas berjalan dalam transaksinya **sendiri**. Jika data ketiga gagal, dua data pertama tetap tersimpan.
:::

## 🔍 Melihat Nilai Parameter

`show-sql` menampilkan tanda `?`, bukan nilainya. Untuk keperluan *debugging*, ganti dengan konfigurasi log berikut:

```properties
spring.jpa.show-sql=false
logging.level.org.hibernate.SQL=debug
logging.level.org.hibernate.orm.jdbc.bind=trace
```

Potongan hasilnya (bagian waktu dan thread dipersingkat):

```
insert into student (email,first_name,last_name) values (?,?,?)
binding parameter (1:VARCHAR) <- [ucup@gmail.com]
binding parameter (2:VARCHAR) <- [Ucup]
binding parameter (3:VARCHAR) <- [Topekox]
```

:::warning
Log nilai parameter bisa memuat **data pribadi atau rahasia**. Jangan aktifkan di produksi. Setelah selesai, kembalikan ke `spring.jpa.show-sql=true`.
:::

:::info
**Source Code**: https://github.com/TimposuLabs/belajar-springboot-jpa-hibernate-basic/tree/main/02-belajar-hibernate-save-data
:::
