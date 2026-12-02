---
sidebar_position: 4
title: 'Transaksi, Jebakan, dan Troubleshooting'
---

## ⚠️ Jebakan Utama: @Transactional Tanpa Nama

Pada konfigurasi kita, ada **dua** `TransactionManager`. `@Transactional` yang **tidak menyebut nama** memakai yang `@Primary`, yaitu milik database **peserta**. Akibatnya, kode yang menulis ke database **kursus** tidak ikut dilindungi.

Mari buktikan. Dua endpoint uji pada `DemoController`: keduanya menyimpan `Kursus`, lalu sengaja melempar exception:

```java title="web/DemoController.java (tambahan)"
// @Transactional tanpa nama memakai transaction manager PRIMARY (peserta)
@PostMapping("/uji/salah")
@Transactional
public void ujiTransaksiSalah() {
	kursusRepository.save(new Kursus("Kursus uji salah"));
	throw new IllegalStateException("gagal setelah menyimpan kursus");
}

// dengan nama transaction manager yang benar
@PostMapping("/uji/benar")
@Transactional("kursusTransactionManager")
public void ujiTransaksiBenar() {
	kursusRepository.save(new Kursus("Kursus uji benar"));
	throw new IllegalStateException("gagal setelah menyimpan kursus");
}
```

Impor `org.springframework.transaction.annotation.Transactional`.

```bash
curl -s -o /dev/null -w "%{http_code}\n" -X POST http://localhost:8080/uji/salah
curl -s -o /dev/null -w "%{http_code}\n" -X POST http://localhost:8080/uji/benar
```

Keduanya menjawab **500**, karena exception dilempar. Namun lihat isi tabel `kursus`:

```sql
select * from kursus_db.kursus;
```

```text title="Output"
id  judul
1   Spring Boot
2   Hibernate
3   Maven
4   Kursus uji salah
```

| Endpoint | Transaction manager | Hasil |
| --- | --- | --- |
| `/uji/salah` | `@Transactional` biasa, yaitu **peserta** | `Kursus uji salah` **tersimpan** walau exception dilempar |
| `/uji/benar` | `@Transactional("kursusTransactionManager")` | `Kursus uji benar` **di-rollback**, tidak tersimpan |

### Penjelasan

Pada `/uji/salah`, transaksi dibuka untuk database **peserta**, sedangkan `kursusRepository.save` memakai transaksinya **sendiri** untuk database kursus, yang langsung **commit**. Saat exception muncul, hanya transaksi peserta yang di-rollback, dan itu tidak ada hubungannya dengan data kursus.

Tidak ada pesan galat. Data berantakan secara diam-diam, sehingga jebakan ini berbahaya.

### Aturannya

* Untuk kode yang menulis ke database **non-primary**, selalu sebut nama: `@Transactional("kursusTransactionManager")`.
* Method repository bawaan Spring Data (seperti `save`) sudah memakai transaction manager yang benar lewat `transactionManagerRef`. Masalahnya hanya muncul di **method buatan Anda** yang membungkus beberapa operasi.

## 🚫 Tidak Ada Transaksi Lintas Database

Mari lihat satu fakta penting. Pada log saat startup ada:

```text
HHH000489: No JTA platform available
```

Artinya: **tidak ada transaksi terdistribusi** (JTA). Dua transaksi, satu per database, berjalan **terpisah**. Anda **tidak bisa** menjamin bahwa "simpan peserta di database A dan simpan kursus di database B" berhasil keduanya atau gagal keduanya. Contoh yang bisa terjadi:

1. Simpan peserta, commit sukses.
2. Simpan kursus, gagal.
3. Peserta sudah terlanjur tersimpan, tidak ikut dibatalkan.

Jika operasi lintas database harus atomik, ada pilihan yang lebih berat, dan **tidak dicoba** di seri ini: JTA dengan XA, atau pola kompensasi seperti *saga* dan *outbox*. Untuk kebanyakan aplikasi, rancang agar satu operasi bisnis hanya menyentuh satu database.

## 💥 Troubleshooting

| Gejala | Periksa |
| --- | --- |
| `No qualifying bean of type 'org.springframework.transaction.TransactionManager' ... found 2` | Ada `@Transactional` tanpa nama dan tidak ada `@Primary`. Tandai satu `TransactionManager` dengan `@Primary`, atau sebut namanya |
| `NoUniqueBeanDefinitionException` untuk `DataSource` atau `EntityManagerFactory` | Tidak ada `@Primary`, atau injeksi tanpa `@Qualifier` |
| `Table 'peserta_db.kursus' doesn't exist` | Entity `Kursus` berada di package milik konfigurasi peserta. Pisahkan package |
| Repository menulis ke database yang salah | `basePackages` di `@EnableJpaRepositories` tidak cocok dengan letak repository |
| `Cannot resolve symbol DataSourceProperties` | Pada Boot 4, importnya `org.springframework.boot.jdbc.autoconfigure.DataSourceProperties` |
| `Could not resolve placeholder 'DB_PASSWORD'` | Variabel `DB_PASSWORD` belum disetel pada terminal yang menjalankan aplikasi |
| Data tersimpan padahal ada exception | `@Transactional` memakai transaction manager yang salah. Lihat jebakan di atas |
| `spring.datasource.*` tidak berpengaruh | Benar: kita mendefinisikan DataSource sendiri. Gunakan awalan `app.datasource.<nama>` |

Yang benar-benar direproduksi pada percobaan: galat `TransactionManager ... found 2` dan data yang tersimpan walau ada exception. Baris lain adalah penyebab umum yang tidak dicoba satu per satu.

## ⚠️ Yang Tidak Diuji

* **Dua jenis database berbeda** (misalnya MySQL dan PostgreSQL). Konsepnya sama, tetapi `HibernateJpaVendorAdapter` perlu dialek yang sesuai.
* **JTA/XA** untuk transaksi lintas database.
* **`JdbcTemplate`** dengan dua `DataSource`. Pola `@Qualifier` yang sama berlaku.
* **Pembuatan skema otomatis** (`hibernate.hbm2ddl.auto`). Pada seri ini tabel dibuat manual lewat SQL.

## ✅ Ringkasan

| Hal | Cara |
| --- | --- |
| Pemisah antar database | **Package** entity dan repository |
| Satu database = | `DataSource` + `EntityManagerFactory` + `TransactionManager` + `@EnableJpaRepositories` |
| Bean bawaan | `@Primary` pada satu database |
| Properti | Awalan sendiri: `app.datasource.<nama>` |
| Transaksi database non-primary | `@Transactional("namaTransactionManager")` |
| Lintas database | **Tidak** atomik tanpa JTA |

## 🏋️ Latihan

1. Tambahkan database ketiga, dengan konfigurasi dan package sendiri.
2. Buat method service yang menyimpan `Peserta` lalu `Kursus`, dan amati apa yang terjadi saat penyimpanan kedua gagal.
3. Ganti salah satu database menjadi **H2** untuk pengujian.
4. Pindahkan penyimpanan ke `JdbcTemplate` untuk salah satu database.
