---
sidebar_position: 6
title: 'Data Uji dengan Script SQL'
---

Bagaimana jika sebuah test membutuhkan **lebih banyak data**? Menambahkannya ke `@BeforeEach` akan memengaruhi semua test. Solusinya adalah anotasi `@Sql`, yang menjalankan file SQL untuk test tertentu.

## 1️⃣ Buat File SQL

`src/test/resources/data-anggota.sql`:

```sql
INSERT INTO anggota (nama, email) VALUES ('Ade', 'ade@example.com');
INSERT INTO anggota (nama, email) VALUES ('Ucup', 'ucup@example.com');
INSERT INTO anggota (nama, email) VALUES ('Inaya', 'inaya@example.com');
INSERT INTO anggota (nama, email) VALUES ('Made', 'made@example.com');
```

## 2️⃣ Gunakan `@Sql`

```java
@Test
@Sql("/data-anggota.sql")
void ambilSemuaAnggotaDenganScript() {
    assertEquals(5, layananAnggota.semuaAnggota().size());
}
```

Import:

```java
import org.springframework.test.context.jdbc.Sql;
```

Jumlahnya **5**: empat dari file SQL, ditambah satu dari `@BeforeEach`.

## ⏱️ Mana yang Dijalankan Lebih Dulu?

Secara default, script `@Sql` dijalankan **sebelum** method `@BeforeEach`:

```
@Sql  ->  @BeforeEach  ->  @Test  ->  @AfterEach
```

Ini bisa dibuktikan dengan menghitung baris di awal `@BeforeEach`. Pada test yang memakai `@Sql` di atas, tabel **sudah berisi 4 baris** sebelum `@BeforeEach` memasukkan datanya.

:::warning
Urutan ini penting jika `@BeforeEach` menghapus data. Data dari `@Sql` akan **ikut terhapus** sebelum test berjalan.

Pada contoh ini ID juga terpengaruh: data dari script mendapat ID lebih dulu, sehingga anggota dari `@BeforeEach` **bukan** ID 1.
:::

`@AfterEach` tetap menghapus semua data, termasuk yang berasal dari script, sehingga test lain tidak terpengaruh.

## ✅ Jalankan Semua Test

```bash
mvn clean test
```

```
Tests run: 28, Failures: 0, Errors: 0, Skipped: 0
```

Hasil tersebut terdiri dari 23 test dari materi sebelumnya dan 5 test pada `LayananAnggotaTest`.

## 🎉 Rangkuman

| Kebutuhan | Cara |
| --- | --- |
| Database untuk test | H2 in-memory |
| Konfigurasi khusus test | `@TestPropertySource` |
| Data awal untuk semua test | `@BeforeEach` + `JdbcTemplate` |
| Data tambahan untuk test tertentu | `@Sql` |
| Membersihkan data | `@AfterEach`, atau `@Transactional` pada test |
