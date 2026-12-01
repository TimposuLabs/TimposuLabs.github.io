---
sidebar_position: 6
title: 'Update Data'
---

Ada beberapa cara memperbarui data di JPA. Memahami **status objek** membantu memilih cara yang tepat.

| Status | Artinya |
| --- | --- |
| *Managed* | Objek sedang dipantau oleh persistence context |
| *Detached* | Objek berasal dari database, tetapi tidak lagi dipantau |

Objek yang dikembalikan `findById` di bab ini menjadi *detached* setelah transaksi DAO selesai.

## A. Dirty Checking pada Objek Managed

Perubahan pada objek *managed* **otomatis disimpan** saat transaksi di-commit. Mekanisme ini disebut **dirty checking**.

```java
@Transactional
public void gantiEmail(Long id, String email) {
	Student student = entityManager.find(Student.class, id);
	student.setEmail(email);
}
```

Tidak ada pemanggilan `update` atau `merge`. Saat method ini dijalankan, SQL yang muncul:

```
Hibernate: select s1_0.id,s1_0.email,s1_0.first_name,s1_0.last_name from student s1_0 where s1_0.id=?
Hibernate: update student set email=?,first_name=?,last_name=? where id=?
```

Kuncinya, pengambilan data dan perubahan terjadi **dalam satu transaksi**. Method di atas hanya ilustrasi. Jika `id` tidak ada, `student` bernilai `null`.

## B. `merge()` untuk Objek Detached

`merge` **menyalin** isi objek ke sebuah objek *managed*, lalu mengembalikan objek *managed* tersebut.

```java
@Transactional
public Student update(Student student) {
	return entityManager.merge(student);
}
```

:::warning
Objek yang Anda kirim **tidak berubah menjadi managed**. Yang dipantau adalah objek **hasil `merge`**. Perubahan berikutnya pada objek lama tidak ikut tersimpan.
:::

:::warning
`merge` menyalin seluruh state. Jika objek dibuat dari input yang tidak lengkap, field yang kosong bisa **menimpa data** dengan `null`. Selain itu, `merge` pada objek ber-`id` `null` akan **membuat data baru**.
:::

## C. Bulk Update dengan JPQL

Untuk mengubah data **tanpa memuatnya** lebih dulu, termasuk banyak baris sekaligus:

```java
@Transactional
public int updateEmailById(Long id, String newEmail) {
	return entityManager.createQuery(
					"UPDATE Student s SET s.email = :email WHERE s.id = :id")
			.setParameter("email", newEmail)
			.setParameter("id", id)
			.executeUpdate();
}
```

* `executeUpdate()` mengembalikan **jumlah baris** yang diubah.
* Query ini tidak mengembalikan entity, sehingga tidak memakai `TypedQuery`.

:::warning
Bulk update **melewati persistence context**. Dalam percobaan, objek yang sudah dimuat di transaksi yang sama tetap berisi nilai lama, bahkan ketika diambil lagi dengan `find`. Nilai baru baru terlihat setelah `entityManager.refresh(student)`. Callback entity juga tidak dijalankan oleh bulk update.
:::

:::danger
`UPDATE` tanpa `WHERE` mengubah **semua baris**.
:::

## 1️⃣ Repository / DAO

Tambahkan pada interface:

```java
Student update(Student student);

int updateEmailById(Long id, String newEmail);
```

Lalu salin implementasi `update` (bagian B) dan `updateEmailById` (bagian C) ke `StudentDAOImpl`, dengan menambahkan `@Override`.

## 2️⃣ Main Class: `merge`

```java
@Bean
public CommandLineRunner commandLineRunner(StudentDAO studentDAO) {
	return runner -> {
		updateStudent(studentDAO);
	};
}

private void updateStudent(StudentDAO studentDAO) {
	Long id = 6L; // sesuaikan dengan id yang ingin diubah
	Student student = studentDAO.findById(id);

	System.out.println("Update Student...");
	student.setEmail("aco@gmail.com");

	Student hasil = studentDAO.update(student);
	System.out.println("Updated student = " + hasil);
	System.out.println("Objek yang sama? " + (hasil == student));
}
```

Hasilnya:

```
Hibernate: select s1_0.id,s1_0.email,s1_0.first_name,s1_0.last_name from student s1_0 where s1_0.id=?
Update Student...
Hibernate: select s1_0.id,s1_0.email,s1_0.first_name,s1_0.last_name from student s1_0 where s1_0.id=?
Hibernate: update student set email=?,first_name=?,last_name=? where id=?
Updated student = Student [id=6, firstName=Inaya, lastName=Rusli, email=aco@gmail.com]
Objek yang sama? false
```

`SELECT` kedua berasal dari `merge`, yang memuat objek *managed* sebelum menyalin perubahan.

## 3️⃣ Main Class: Bulk Update

```java
private void bulkUpdate(StudentDAO studentDAO) {
	System.out.println("Baris diubah: " + studentDAO.updateEmailById(6L, "inaya@gmail.com"));
	System.out.println("Id tidak ada: " + studentDAO.updateEmailById(999L, "x@gmail.com"));
}
```

Ganti pemanggilan di `commandLineRunner` menjadi `bulkUpdate(studentDAO)`:

```
Hibernate: update student s1_0 set email=? where s1_0.id=?
Baris diubah: 1
Hibernate: update student s1_0 set email=? where s1_0.id=?
Id tidak ada: 0
```

Tidak ada `SELECT`. Hasil `0` berarti tidak ada baris yang cocok, dan itu **bukan error**.

Cek database:

```
mysql> select * from student where id = 6;
+----+------------+-----------+-----------------+
| id | first_name | last_name | email           |
+----+------------+-----------+-----------------+
|  6 | Inaya      | Rusli     | inaya@gmail.com |
+----+------------+-----------+-----------------+
```

## ⚖️ Pilih yang Mana?

| Kondisi | Cara |
| --- | --- |
| Data diambil dan diubah dalam satu transaksi | Dirty checking |
| Punya objek *detached* yang datanya lengkap | `merge` |
| Mengubah banyak baris dengan aturan yang sama | Bulk update |

:::info
**Source Code**: https://github.com/TimposuLabs/belajar-springboot-jpa-hibernate-basic/tree/main/05-belajar-hibernate-update-data
:::
