---
sidebar_position: 12
slug: /springboot/springboot-jpa-hibernate/cascading
title: 'Cascading'
---

Pada materi sebelumnya dalam relasi **One-to-One**, kita menggunakan `cascade = CascadeType.ALL`, dimana jika kita melakukan operasi (Create, Update, Delete) pada objek ini, maka objek yang terhubung akan otomatis menerima operasi yang sama. Di materi kali ini kita akan membahas Cascading dalam Hibernate lebih detail.

## 1️⃣ Apa itu Cascading?

**Cascading** adalah fitur yang memungkinkan sebuah operasi pada satu entitas (Parent) secara otomatis "mengalir" atau diteruskan ke entitas lain yang terhubung dengannya (Child).
Tanpa cascading, kita harus menyimpan atau menghapus setiap objek satu per satu secara manual. Dengan cascading, kita cukup memanipulasi objek utama, dan Hibernate akan mengurus sisanya.

## 2️⃣ Jenis-Jenis CascadeType

JPA menyediakan beberapa opsi di dalam enum `jakarta.persistence.CascadeType`:

| Jenis Cascade |	Penjelasan |
| --- | --- |
| **PERSIST** |	Jika Parent disimpan (`persist`), maka Child otomatis ikut disimpan. |
| **MERGE** |	Jika Parent diperbarui (`merge`), maka Child otomatis ikut diperbarui. |
| **REMOVE** |	Jika Parent dihapus, maka Child **otomatis ikut dihapus** dari database. |
| **REFRESH** |	Jika Parent di-reload dari database, Child juga akan di-reload. |
| **DETACH** |	Jika Parent dilepas dari session memori, Child juga ikut dilepas. |
| **ALL** |	Gabungan dari **semua** jenis di atas (Persist, Merge, Remove, Refresh, Detach). |

## 3️⃣ Contoh Implementasi Kode

Mari kita lihat perbedaan antara menggunakan `ALL` dengan menggunakan jenis yang spesifik.

### A. Menggunakan Cascade `ALL` (Agresif)

* Gunakan ini jika Child tidak bisa hidup tanpa Parent (contoh: Tabel `Teacher` (Parent)  dan `Classes` (Child)).

```java
@OneToOne(mappedBy = "teacher", cascade = CascadeType.ALL)
private Classes classes;
```

* **Efek**: Jika Anda memanggil `entityManager.remove(teacher1)` untuk menghapus `Teacher`, maka data `Classes` yang terhubung juga **akan hilang** dari database.

### B. Menggunakan Cascade Terpilih (Spesifik)

* Gunakan ini jika kita ingin otomatis simpan, update, reload dan detach, tapi **tidak ingin** otomatis hapus (contoh: Tabel `Teacher` (Child)  dan `Classes` (Parent)).

```java
@OneToOne(cascade = {CascadeType.DETACH, CascadeType.MERGE, CascadeType.PERSIST, CascadeType.REFRESH})
@JoinColumn(name = "teacher_id")
private Teacher teacher;
```

* **Efek**: Menyimpan, update, reload dan detach pada kelas(`Classes`) akan otomatis terjadi juga pada guru(`Teacher`). Namun, menghapus kelas(`Classes`) **tidak akan menghapus** gurunya(`Teacher`). Ini lebih aman untuk data referensi seperti Guru.

## 4️⃣ Kapan Harus Menggunakan Cascading?

1. **Gunakan Cascading** jika ada hubungan ketergantungan yang kuat (Parent-Child).
	* *Contoh*: Menghapus sebuah `Account` maka harus menghapus `AccountSettings`.
2. **Jangan Gunakan Cascading REMOVE** jika data Child masih dibutuhkan oleh entitas lain atau merupakan data master.
	* Contoh: Jangan hapus Guru (`Teacher`) hanya karena kelasnya (`Classes`) dibubarkan, karena Guru (`Teacher`) tersebut mungkin mengajar di kelas (`Classes`) lain.	

## 5️⃣ BONUS: Perbedaan Penting: `CascadeType.REMOVE` vs `orphanRemoval = true`

Seringkali programmer bingung antara keduanya:

| Yang dilakukan | `CascadeType.REMOVE` | `orphanRemoval = true` |
| --- | --- | --- |
| Parent dihapus | Child ikut dihapus | Child ikut dihapus |
| Hubungan diputus, Parent tetap ada | Child **tetap ada** | Child **dihapus** |

:::warning
**Siapa yang disebut Child?** Yang dihapus adalah entity **yang ditunjuk oleh field** tempat `orphanRemoval = true` ditulis. Letak `@JoinColumn` (foreign key) tidak menentukannya.

| Ditulis pada | Perintah pemutus hubungan | Yang **dihapus** |
| --- | --- | --- |
| `Teacher.classes` | `teacher.setClasses(null)` | `Classes` |
| `Classes.teacher` | `classes.setTeacher(null)` | **`Teacher`** |
:::

### ✅ Penempatan yang Sesuai untuk Studi Kasus Ini

Jika data `Classes` memang tidak boleh ada tanpa wali kelasnya, tulis `orphanRemoval = true` di **`Teacher`**, pada field yang menunjuk ke `Classes`:

```java
// Teacher.java
@OneToOne(mappedBy = "teacher", cascade = CascadeType.ALL, orphanRemoval = true)
private Classes classes;
```

`Classes.teacher` tidak boleh membawa `CascadeType.REMOVE` atau `orphanRemoval`, agar menghapus kelas tidak ikut menghapus guru:

```java
// Classes.java
@OneToOne(cascade = {CascadeType.DETACH, CascadeType.MERGE, CascadeType.PERSIST, CascadeType.REFRESH})
@JoinColumn(name = "teacher_id")
private Teacher teacher;
```

Memutus hubungan dilakukan di dalam transaksi:

```java
teacher.setClasses(null); // baris classes dihapus, baris teacher tetap ada
```

Dengan pemetaan di atas, `classes.setTeacher(null)` **tidak menghapus apa pun**. Perintah itu hanya mengubah `teacher_id` menjadi `NULL`.

:::note
Pada `Teacher.classes` yang memakai `mappedBy`, mengosongkan field **tanpa** `orphanRemoval` tidak mengubah database, karena foreign key dikelola oleh `Classes.teacher`. Dengan `orphanRemoval = true`, baris `Classes` dihapus. Agar objek di memori tetap konsisten, kosongkan juga referensi di sisi satunya jika objek tersebut masih dipakai.
:::

### ❌ Contoh yang Berbahaya

```java
// Classes.java
@OneToOne(cascade = CascadeType.ALL, orphanRemoval = true)
@JoinColumn(name = "teacher_id")
private Teacher teacher;
```

Kode ini valid, tetapi tidak cocok untuk data master seperti guru:

* `classes.setTeacher(null)` **menghapus data `Teacher`**. Data `Classes` tetap ada dengan `teacher_id` bernilai `NULL`.
* `entityManager.remove(classes)` juga **menghapus data `Teacher`**.
* Menghapus `CascadeType.REMOVE` dari daftar `cascade` tidak mencegahnya selama `orphanRemoval = true` masih ada.

:::danger
Gunakan `orphanRemoval = true` hanya jika Child **sepenuhnya milik** satu Parent dan tidak bermakna tanpanya. Jangan memakainya pada field yang menunjuk ke data master atau data yang dipakai bersama.
:::

:::info
Perilaku pada bagian ini dicoba dengan Spring Boot 4.0.1 dan database H2 menggunakan relasi One-to-One `Classes` dan `Teacher`. Penghapusan dilakukan Hibernate saat perubahan disinkronkan ke database, misalnya ketika transaksi di-*commit*.
:::
