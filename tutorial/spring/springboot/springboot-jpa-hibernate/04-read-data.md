---
sidebar_position: 4
title: 'Read Data'
---

Membaca data (**Read**) bisa dilakukan dengan beberapa cara. Cara paling sederhana adalah mencari berdasarkan **primary key** dengan `EntityManager.find`.

## 1️⃣ Repository / DAO

* Menambahkan method pada interface:

```java
public interface StudentDAO {

	void save(Student student);
	
	Student findById(Long id);
}
```

* Menambahkan implementasinya di `StudentDAOImpl`:

```java
@Override
@Transactional(readOnly = true)
public Student findById(Long id) {
	return entityManager.find(Student.class, id);
}
```

`find` membutuhkan **class entity** dan **nilai primary key**. Jika data tidak ditemukan, hasilnya `null`, bukan error.

:::info
Membaca dengan `find` tidak mewajibkan transaksi. Jika dipakai, `@Transactional(readOnly = true)` menandai bahwa transaksi hanya untuk membaca, sehingga Spring dan Hibernate bisa melakukan optimasi. Besarnya manfaat bergantung pada kondisi aplikasi.

`readOnly` adalah **petunjuk**, bukan pengaman. Jangan mengandalkannya untuk mencegah perubahan data.
:::

## 2️⃣ Main Class

```java
@Bean
public CommandLineRunner commandLineRunner(StudentDAO studentDAO) {
	return runner -> {
		readStudent(studentDAO);
	};
}

private void readStudent(StudentDAO studentDAO) {
	// simpan data baru
	Student student = new Student("Inaya", "Rusli", "inay@gmail.com");
	studentDAO.save(student);
	System.out.println("Student saved with id = " + student.getId());

	// ambil kembali berdasarkan id
	Student found = studentDAO.findById(student.getId());
	System.out.println("Found student: " + found);

	// id yang tidak ada
	System.out.println("Id 999: " + studentDAO.findById(999L));
}
```

Hasilnya:

```
Hibernate: insert into student (email,first_name,last_name) values (?,?,?)
Student saved with id = 6
Hibernate: select s1_0.id,s1_0.email,s1_0.first_name,s1_0.last_name from student s1_0 where s1_0.id=?
Found student: Student [id=6, firstName=Inaya, lastName=Rusli, email=inay@gmail.com]
Hibernate: select s1_0.id,s1_0.email,s1_0.first_name,s1_0.last_name from student s1_0 where s1_0.id=?
Id 999: null
```

:::warning
Periksa hasil `null` sebelum memanggil method pada objeknya. `studentDAO.findById(999L).getEmail()` akan melempar `NullPointerException`.
:::

:::info
**Source Code**: https://github.com/TimposuLabs/belajar-springboot-jpa-hibernate-basic/tree/main/03-belajar-hibernate-read-data
:::
