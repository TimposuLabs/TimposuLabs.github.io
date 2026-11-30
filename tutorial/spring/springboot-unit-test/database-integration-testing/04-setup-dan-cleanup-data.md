---
sidebar_position: 4
title: 'Setup dan Cleanup Data'
---

## 1️⃣ Fitur Baru: Cek Anggota Terdaftar

Tulis test lebih dulu:

```java
@Test
void periksaAnggotaTerdaftar() {
    assertTrue(layananAnggota.terdaftar(1));
    assertFalse(layananAnggota.terdaftar(0));
}
```

Lalu tambahkan method ke `LayananAnggota`:

```java
@Transactional(readOnly = true)
public boolean terdaftar(int id) {
    return repository.existsById(id);
}
```

Test sudah bisa dikompilasi, tetapi **masih gagal**. Penyebabnya, belum ada anggota dengan ID 1 di database.

## 2️⃣ Menyiapkan Data dengan `JdbcTemplate`

`JdbcTemplate` adalah class dari Spring untuk menjalankan SQL secara langsung. Beannya tersedia karena project memakai starter JPA.

Data disiapkan dengan SQL, **bukan** lewat service yang sedang diuji. Dengan begitu, bug pada service tidak ikut merusak persiapan data.

Tambahkan ke `LayananAnggotaTest`:

```java
@Autowired
private JdbcTemplate jdbc;

@BeforeEach
void siapkanData() {
    jdbc.update("INSERT INTO anggota (nama, email) VALUES (?, ?)",
            "Aco", "aco@example.com");
}

@AfterEach
void bersihkanData() {
    jdbc.update("DELETE FROM anggota");
    jdbc.execute("ALTER TABLE anggota ALTER COLUMN id RESTART WITH 1");
}
```

| Baris | Fungsi |
| --- | --- |
| `INSERT` | Memasukkan satu data contoh sebelum setiap test |
| `DELETE` | Menghapus semua data sesudah setiap test |
| `ALTER TABLE ... RESTART WITH 1` | Mengulang penomoran ID dari 1 (sintaks H2) |

Import tambahan:

```java
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.springframework.jdbc.core.JdbcTemplate;
```

Jalankan lagi. Semua test lulus ✅.

## 🤔 Mengapa ID Harus Diulang?

`DELETE` menghapus data, tetapi **tidak mengulang penomoran ID**. Tanpa `RESTART WITH 1`, data pada test berikutnya mendapat ID 2, 3, dan seterusnya, sehingga test yang mencari ID 1 bisa gagal.

## 🚨 Jika Data Tidak Dibersihkan

Hapus `@AfterEach`, lalu jalankan dua test. Test kedua gagal saat menyiapkan data, karena email `aco@example.com` masih ada dan kolom `email` harus unik:

```
Unique index or primary key violation: ... ON PUBLIC.ANGGOTA(EMAIL ...
```

## ⚠️ Jangan Isi ID Secara Manual

Kolom `id` memakai *identity* (otomatis). Jika data contoh diisi dengan ID manual, penghitung ID **tidak ikut maju**:

```java
jdbc.update("INSERT INTO anggota (id, nama, email) VALUES (1, 'Aco', 'aco@example.com')");

layananAnggota.daftar("Ade", "ade@example.com"); // gagal
```

`daftar()` mencoba memakai ID 1 yang sudah terisi, lalu gagal dengan `primary key violation`. Karena itu, data contoh di atas **tidak menyertakan kolom `id`**.

## 💡 Alternatif: `@Transactional` pada Test

Jika class test diberi `@Transactional`, setiap test berjalan dalam transaksi yang **di-rollback otomatis** setelah selesai:

```java
@SpringBootTest
@Transactional
class ContohTest {
    // data yang dibuat pada tiap test akan dibatalkan
}
```

| | `@AfterEach` + `DELETE` | `@Transactional` pada test |
| --- | --- | --- |
| **Cara bersih** | Menghapus data secara manual | Rollback otomatis |
| **Penomoran ID** | Diulang jika menambahkan `ALTER TABLE` | **Tetap bertambah** walaupun data di-rollback |
| **Perilaku transaksi** | Service melakukan commit seperti biasa | Service ikut dalam transaksi test, tidak ada commit sungguhan |

:::warning
Karena tidak ada commit sungguhan, test dengan `@Transactional` bisa melewatkan masalah yang baru muncul saat commit, atau saat data diakses di luar transaksi (misalnya `LazyInitializationException`). Di seri ini kita memakai pembersihan manual.
:::
