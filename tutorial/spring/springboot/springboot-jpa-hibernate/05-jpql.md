---
sidebar_position: 5
title: 'JPQL'
---

`find` hanya bisa mencari berdasarkan primary key. Untuk mengambil banyak data atau memakai kriteria lain, gunakan **JPQL (Jakarta Persistence Query Language)**.

## 1️⃣ Berorientasi Objek, Bukan Tabel

Bentuk JPQL mirip SQL, tetapi yang disebut adalah **nama entity** dan **nama field Java**, bukan nama tabel dan kolom.

| | Contoh |
| --- | --- |
| **SQL** | `SELECT * FROM student WHERE first_name = 'Budi'` |
| **JPQL** | `SELECT s FROM Student s WHERE s.firstName = 'Budi'` |

`Student` adalah nama entity, dan `firstName` adalah field di class tersebut. `s` adalah **alias**. Namanya bebas.

* Kata kunci seperti `SELECT` dan `FROM` tidak membedakan huruf besar dan kecil.
* Nama entity dan field **membedakannya**: `Student` tidak sama dengan `student`.

## 2️⃣ Cara Kerja di Belakang Layar

1. Aplikasi memberikan query JPQL ke `EntityManager`.
2. Hibernate menerjemahkannya menjadi SQL sesuai database.
3. Database menjalankan SQL tersebut.
4. Hibernate mengubah hasilnya menjadi objek entity.

## 3️⃣ Contoh Query

| Kebutuhan | JPQL |
| --- | --- |
| Semua data | `SELECT s FROM Student s` |
| Satu kondisi | `SELECT s FROM Student s WHERE s.lastName = 'Rusli'` |
| Gabungan kondisi | `SELECT s FROM Student s WHERE s.lastName = 'Rusli' OR s.firstName = 'Ade'` |
| Pola teks | `SELECT s FROM Student s WHERE s.email LIKE '%@gmail.com'` |
| Urutan menaik (bawaan) | `SELECT s FROM Student s ORDER BY s.lastName ASC` |
| Urutan menurun | `SELECT s FROM Student s ORDER BY s.lastName DESC` |

Pada `LIKE`, tanda `%` mewakili nol atau lebih karakter.

:::info
Hibernate juga menerima bentuk singkat seperti `FROM Student`, tanpa `SELECT`. Bentuk itu adalah kelonggaran dari **HQL** (*Hibernate Query Language*). Untuk JPQL yang portabel, tulis klausa `SELECT`.
:::

## 4️⃣ Parameter Bernama

Nilai dari pengguna **jangan disambung** ke teks query. Gunakan parameter bernama, yaitu nama yang diawali titik dua:

```java
query = entityManager.createQuery(
		"SELECT s FROM Student s WHERE s.lastName = :lastName", Student.class);
query.setParameter("lastName", lastName);
```

:::danger
Jangan menulis seperti ini:

```java
"SELECT s FROM Student s WHERE s.lastName = '" + lastName + "'"
```

Cara ini membuka celah **injection**, karena isi variabel dianggap bagian dari query.
:::

## 🛢️ Repository / DAO

* Menambahkan tiga method pada interface:

```java
public interface StudentDAO {

	void save(Student student);
	
	Student findById(Long id);
	
	List<Student> findAll();
	
	List<Student> findByLastName(String lastName);

	List<Student> findByEmailDomain(String domain);
}
```

* Implementasinya. Tambahkan import `java.util.List` dan `jakarta.persistence.TypedQuery`:

```java
@Override
@Transactional(readOnly = true)
public List<Student> findAll() {
	TypedQuery<Student> query = entityManager.createQuery(
			"SELECT s FROM Student s ORDER BY s.lastName ASC", Student.class);
	return query.getResultList();
}

@Override
@Transactional(readOnly = true)
public List<Student> findByLastName(String lastName) {
	TypedQuery<Student> query = entityManager.createQuery(
			"SELECT s FROM Student s WHERE s.lastName = :lastName", Student.class);
	query.setParameter("lastName", lastName);
	return query.getResultList();
}

@Override
@Transactional(readOnly = true)
public List<Student> findByEmailDomain(String domain) {
	return entityManager.createQuery(
					"SELECT s FROM Student s WHERE s.email LIKE :pola", Student.class)
			.setParameter("pola", "%@" + domain)
			.getResultList();
}
```

* `createQuery(..., Student.class)` menghasilkan `TypedQuery<Student>`, sehingga tidak perlu *casting*.
* `getResultList()` mengembalikan list kosong jika tidak ada data yang cocok.
* Pada `LIKE`, tanda `%` disambungkan ke **nilai parameter**, bukan ke teks query.

:::note
Parameter mencegah injection, tetapi karakter `%` dan `_` di dalam nilai tetap dianggap *wildcard* oleh `LIKE`. Jika nilainya berasal dari pengguna, pertimbangkan untuk memvalidasinya.
:::

## ▶️ Main Class

```java
@Bean
public CommandLineRunner commandLineRunner(StudentDAO studentDAO) {
	return runner -> {
		queryStudent(studentDAO);
	};
}

private void queryStudent(StudentDAO studentDAO) {
	System.out.println("Semua student:");
	studentDAO.findAll().forEach(System.out::println);

	System.out.println("Last name Topekox:");
	studentDAO.findByLastName("Topekox").forEach(System.out::println);

	System.out.println("Email gmail.com: " + studentDAO.findByEmailDomain("gmail.com").size() + " student");
}
```

Hasilnya:

```
Semua student:
Hibernate: select s1_0.id,s1_0.email,s1_0.first_name,s1_0.last_name from student s1_0 order by s1_0.last_name
Student [id=2, firstName=Ade, lastName=Agustian, email=adep@gmail.com]
Student [id=3, firstName=Azwar, lastName=Anas, email=azwar@gmail.com]
Student [id=5, firstName=Made, lastName=Cantika, email=cantika@gmail.com]
Student [id=4, firstName=Abdul, lastName=Munir, email=munir@gmail.com]
Student [id=6, firstName=Inaya, lastName=Rusli, email=inay@gmail.com]
Student [id=1, firstName=Ucup, lastName=Topekox, email=ucup@gmail.com]
Last name Topekox:
Hibernate: select s1_0.id,s1_0.email,s1_0.first_name,s1_0.last_name from student s1_0 where s1_0.last_name=?
Student [id=1, firstName=Ucup, lastName=Topekox, email=ucup@gmail.com]
Hibernate: select s1_0.id,s1_0.email,s1_0.first_name,s1_0.last_name from student s1_0 where s1_0.email like ? escape ''
Email gmail.com: 6 student
```

:::tip
**Baca Juga**: [Spesifikasi Jakarta Persistence](https://jakarta.ee/specifications/persistence/)
:::

:::info
**Source Code**: https://github.com/TimposuLabs/belajar-springboot-jpa-hibernate-basic/tree/main/04-belajar-hibernate-query-jpql
:::
