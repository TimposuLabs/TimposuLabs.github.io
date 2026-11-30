---
sidebar_position: 3
title: 'Alternatif: File SQL dengan @Sql'
---

Selain file properties, data uji bisa disimpan dalam **file `.sql`** dan dijalankan dengan anotasi [`@Sql`](/spring/springboot-unit-test/database-integration-testing/data-dengan-script-sql), tanpa `@Value` maupun `@BeforeEach`.

:::note
Materi ini bersifat **tambahan**. Contohnya cukup dicoba pada class percobaan, tidak perlu mengganti test yang sudah ada.
:::

## 1️⃣ Buat Dua File

`src/test/resources/data-awal.sql`:

```sql
INSERT INTO anggota (nama, email) VALUES ('Aco', 'aco@example.com');
```

`src/test/resources/bersihkan.sql`:

```sql
DELETE FROM transaksi;
DELETE FROM anggota;
ALTER TABLE transaksi ALTER COLUMN id RESTART WITH 1;
ALTER TABLE anggota ALTER COLUMN id RESTART WITH 1;
```

## 2️⃣ Pasang di Level Class

```java
@SpringBootTest
@TestPropertySource(locations = "classpath:application-integrasi.properties")
@Sql("/data-awal.sql")
@Sql(scripts = "/bersihkan.sql", executionPhase = Sql.ExecutionPhase.AFTER_TEST_METHOD)
class ContohSqlTest {

    @Autowired
    private LayananAnggota layananAnggota;

    @Test
    void dataAwalTersedia() {
        assertEquals(1, layananAnggota.semuaAnggota().size());
    }
}
```

Script pertama dijalankan sebelum setiap test. Script kedua dijalankan sesudahnya.

## ⚠️ Jebakan: `@Sql` di Method Menggantikan `@Sql` di Class

Misalnya sebuah method di class tersebut membutuhkan data tambahan:

```java
@Test
@Sql("/data-anggota.sql")
void denganDataTambahan() {
    assertEquals(5, layananAnggota.semuaAnggota().size());
}
```

Test ini hanya menemukan **4** anggota. Secara default, `@Sql` pada method **menggantikan seluruh** `@Sql` pada class, sehingga:

* `data-awal.sql` **tidak** dijalankan.
* `bersihkan.sql` juga **tidak** dijalankan.

Akibat yang kedua lebih berbahaya. Data tertinggal di database, lalu **test lain ikut gagal**, padahal test tersebut tidak salah apa-apa.

## ✅ Solusi: `@SqlMergeMode`

Tambahkan pada class:

```java
@SqlMergeMode(SqlMergeMode.MergeMode.MERGE)
```

Dengan mode `MERGE`, script pada class dan method **digabung**. Test di atas menemukan 5 anggota, dan pembersihan tetap dijalankan.

Import:

```java
import org.springframework.test.context.jdbc.Sql;
import org.springframework.test.context.jdbc.SqlMergeMode;
```

## ⚖️ Pilih yang Mana?

| Cara | Cocok untuk | Perlu diperhatikan |
| --- | --- | --- |
| SQL langsung di Java | Data sedikit, atau berbeda tiap test | SQL berulang antar class |
| Properties + `@Value` | Pernyataan SQL pendek yang dipakai bersama | Field `@Value` berulang. SQL panjang kurang nyaman ditulis |
| File `.sql` + `@Sql` | Data banyak atau berupa script | Aturan penggabungan antara class dan method |

:::tip
Apa pun pilihannya, tujuannya sama: setiap test **mulai dari kondisi yang diketahui** dan **tidak meninggalkan data**. Pakailah satu cara secara konsisten dalam satu project.
:::

## 🎉 Rangkuman

| Kebutuhan | Cara |
| --- | --- |
| Menyimpan SQL di luar kode | File properties khusus test |
| Membaca SQL | `@Value("${...}")` |
| SQL multi-baris | `\` di akhir baris, dengan spasi sebelumnya |
| Menjalankan file SQL | `@Sql` |
| Menggabungkan script class dan method | `@SqlMergeMode` |
