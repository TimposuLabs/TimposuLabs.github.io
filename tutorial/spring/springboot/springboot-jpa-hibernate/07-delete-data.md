---
sidebar_position: 7
title: 'Delete Data'
---

Menghapus (**Delete**) berarti menghilangkan baris data dari database.

## A. Menghapus dengan `remove()`

`remove` membutuhkan objek yang **managed**. Karena itu, cari datanya lebih dulu dalam transaksi yang sama:

```java
@Transactional
public boolean delete(Long id) {
	Student student = entityManager.find(Student.class, id);
	if (student == null) {
		return false;
	}
	entityManager.remove(student);
	return true;
}
```

Pemeriksaan `null` penting. Tanpanya, menghapus `id` yang tidak ada menghasilkan error:

```
InvalidDataAccessApiUsageException: Entity may not be null
```

## B. Bulk Delete dengan JPQL

Untuk menghapus berdasarkan kriteria tanpa memuat datanya lebih dulu:

```java
@Transactional
public int deleteByEmailDomain(String domain) {
	return entityManager.createQuery(
					"DELETE FROM Student s WHERE s.email LIKE :pola")
			.setParameter("pola", "%@" + domain)
			.executeUpdate();
}

@Transactional
public int deleteAll() {
	return entityManager.createQuery("DELETE FROM Student s").executeUpdate();
}
```

Nama method `executeUpdate` dipakai untuk **perubahan data secara umum**, termasuk `DELETE`. Nilai kembaliannya adalah jumlah baris yang terhapus.

:::danger
`DELETE` tanpa `WHERE`, seperti `deleteAll`, menghapus **seluruh isi tabel**.
:::

:::warning
Sama seperti bulk update, bulk delete **melewati persistence context**. *Cascade* dari JPA dan callback entity juga tidak dijalankan.
:::

## ✍️ Konsep Penting

### Soft Delete vs Hard Delete

* **Hard Delete** (seperti di bab ini): baris benar-benar hilang dari tabel.
* **Soft Delete**: baris ditandai, misalnya `is_deleted = true`, lalu disaring saat dibaca. Berguna jika riwayat data perlu dipertahankan. Hibernate menyediakan anotasi untuk membantu cara ini.

### Cascade Delete

Jika entity memiliki relasi, penghapusan bisa diteruskan ke entity terkait. Ini dibahas pada materi [Cascading](/spring/springboot/springboot-jpa-hibernate/cascading).

### Pentingnya `@Transactional`

Operasi yang mengubah data harus berada dalam transaksi. Tanpanya, JPA menolak operasi tersebut.

## 🔥 Ringkasan

| Cara | Kapan dipakai | Catatan |
| --- | --- | --- |
| `remove(entity)` | Menghapus data tertentu, termasuk yang punya *cascade* | Data dimuat lebih dulu (`SELECT` lalu `DELETE`) |
| JPQL `DELETE` | Menghapus banyak data berdasarkan kriteria | Langsung ke database, tanpa *cascade* JPA |

---

## 1️⃣ Repository / DAO

Tambahkan pada interface:

```java
boolean delete(Long id);

int deleteByEmailDomain(String domain);

int deleteAll();
```

Lalu salin ketiga method pada bagian A dan B ke `StudentDAOImpl`, dengan menambahkan `@Override`.

## 2️⃣ Menghapus Berdasarkan ID

```java
@Bean
public CommandLineRunner commandLineRunner(StudentDAO studentDAO) {
	return runner -> {
		deleteStudent(studentDAO);
	};
}

private void deleteStudent(StudentDAO studentDAO) {
	Long id = 6L; // sesuaikan dengan id yang ingin dihapus
	System.out.println("Delete Student with id: " + id);
	System.out.println("Terhapus: " + studentDAO.delete(id));
	System.out.println("Hapus lagi: " + studentDAO.delete(id));
}
```

Hasilnya:

```
Delete Student with id: 6
Hibernate: select s1_0.id,s1_0.email,s1_0.first_name,s1_0.last_name from student s1_0 where s1_0.id=?
Hibernate: delete from student where id=?
Terhapus: true
Hibernate: select s1_0.id,s1_0.email,s1_0.first_name,s1_0.last_name from student s1_0 where s1_0.id=?
Hapus lagi: false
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

## 3️⃣ Bulk Delete

```java
private void bulkDelete(StudentDAO studentDAO) {
	studentDAO.save(new Student("Uji", "Spam", "uji@spam.com"));
	System.out.println("Dihapus (spam.com): " + studentDAO.deleteByEmailDomain("spam.com"));
}
```

Ganti pemanggilan di `commandLineRunner` menjadi `bulkDelete(studentDAO)`:

```
Hibernate: insert into student (email,first_name,last_name) values (?,?,?)
Hibernate: delete s1_0 from student s1_0 where s1_0.email like ? escape ''
Dihapus (spam.com): 1
```

Untuk mencoba `deleteAll`, panggil di database latihan:

```java
System.out.println("Dihapus semua: " + studentDAO.deleteAll());
```

Dengan lima data di atas, hasilnya:

```
Hibernate: delete s1_0 from student s1_0
Dihapus semua: 5
```

:::info
**Source Code**: https://github.com/TimposuLabs/belajar-springboot-jpa-hibernate-basic/tree/main/06-belajar-hibernate-delete-data
:::

## 🎉 Selanjutnya

Operasi CRUD untuk satu entity sudah dikuasai. Lanjutkan ke [Spring Boot REST CRUD API](/spring/springboot/springboot-rest-crud) untuk membuat API. Pemetaan relasi antartabel dibahas di [JPA/Hibernate Advanced Mapping](/spring/springboot/springboot-jpa-advanced-mapping).
