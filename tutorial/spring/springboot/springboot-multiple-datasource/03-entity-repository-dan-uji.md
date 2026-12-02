---
sidebar_position: 3
title: 'Entity, Repository, dan Pengujian'
---

## 🎯 Sasaran

Membuktikan bahwa dua repository benar-benar menulis ke **dua database yang berbeda**.

## 1️⃣ Entity dan Repository Peserta

```java title="peserta/Peserta.java"
package com.timposulabs.multids.peserta;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "peserta")
public class Peserta {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer id;

	private String nama;

	public Peserta() {
	}

	public Peserta(String nama) {
		this.nama = nama;
	}

	public Integer getId() {
		return id;
	}

	public void setId(Integer id) {
		this.id = id;
	}

	public String getNama() {
		return nama;
	}

	public void setNama(String nama) {
		this.nama = nama;
	}
}
```

```java title="peserta/PesertaRepository.java"
package com.timposulabs.multids.peserta;

import org.springframework.data.jpa.repository.JpaRepository;

public interface PesertaRepository extends JpaRepository<Peserta, Integer> {
}
```

## 2️⃣ Entity dan Repository Kursus

Sama, tetapi di package `kursus` dengan field `judul`:

```java title="kursus/Kursus.java"
package com.timposulabs.multids.kursus;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "kursus")
public class Kursus {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer id;

	private String judul;

	public Kursus() {
	}

	public Kursus(String judul) {
		this.judul = judul;
	}

	public Integer getId() {
		return id;
	}

	public void setId(Integer id) {
		this.id = id;
	}

	public String getJudul() {
		return judul;
	}

	public void setJudul(String judul) {
		this.judul = judul;
	}
}
```

```java title="kursus/KursusRepository.java"
package com.timposulabs.multids.kursus;

import org.springframework.data.jpa.repository.JpaRepository;

public interface KursusRepository extends JpaRepository<Kursus, Integer> {
}
```

## 3️⃣ Controller Uji

```java title="web/DemoController.java"
package com.timposulabs.multids.web;

import com.timposulabs.multids.kursus.Kursus;
import com.timposulabs.multids.kursus.KursusRepository;
import com.timposulabs.multids.peserta.Peserta;
import com.timposulabs.multids.peserta.PesertaRepository;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DemoController {

	private final PesertaRepository pesertaRepository;
	private final KursusRepository kursusRepository;

	public DemoController(PesertaRepository pesertaRepository, KursusRepository kursusRepository) {
		this.pesertaRepository = pesertaRepository;
		this.kursusRepository = kursusRepository;
	}

	@GetMapping("/peserta")
	public List<Peserta> daftarPeserta() {
		return pesertaRepository.findAll();
	}

	@PostMapping("/peserta")
	public Peserta tambahPeserta(@RequestBody Peserta peserta) {
		peserta.setId(null);
		return pesertaRepository.save(peserta);
	}

	@GetMapping("/kursus")
	public List<Kursus> daftarKursus() {
		return kursusRepository.findAll();
	}

	@PostMapping("/kursus")
	public Kursus tambahKursus(@RequestBody Kursus kursus) {
		kursus.setId(null);
		return kursusRepository.save(kursus);
	}
}
```

Dua repository di-*inject* seperti biasa. Tidak ada `@Qualifier` di sini, karena **tipenya berbeda**. Yang dipakai adalah `PesertaRepository` dan `KursusRepository`, bukan dua `DataSource`.

## ▶️ Menjalankan

```bash
export DB_PASSWORD='password-anda'
mvn spring-boot:run
```

Pada log tampak **dua** connection pool:

```text
HikariPool-1 - Start completed.
HikariPool-2 - Start completed.
```

Satu untuk setiap database. Juga dua kali muncul `Database dialect: MySQLDialect`, satu per `EntityManagerFactory`.

## ✅ Hasil Percobaan

```bash
curl -s http://localhost:8080/peserta
curl -s http://localhost:8080/kursus
```

```text title="Output"
[{"nama":"Ani","id":1},{"nama":"Budi","id":2}]
[{"judul":"Spring Boot","id":1},{"judul":"Hibernate","id":2}]
```

Daftar peserta dan kursus berasal dari dua database berbeda. Sekarang menambah data di masing-masing:

```bash
curl -s -X POST -H "Content-Type: application/json" -d '{"nama":"Cici"}' http://localhost:8080/peserta
curl -s -X POST -H "Content-Type: application/json" -d '{"judul":"Maven"}' http://localhost:8080/kursus
```

```text title="Output"
{"nama":"Cici","id":3}
{"judul":"Maven","id":3}
```

Dan isi database sebenarnya:

```sql
select * from peserta_db.peserta;
select * from kursus_db.kursus;
```

```text title="Output"
id  nama              id  judul
1   Ani               1   Spring Boot
2   Budi              2   Hibernate
3   Cici              3   Maven
```

`Cici` hanya ada di `peserta_db`, dan `Maven` hanya di `kursus_db`. Tiap repository menulis ke database yang benar.

:::tip Bagaimana jika ingin satu query menggabungkan keduanya?
Tidak bisa dengan JPA: sebuah `EntityManager` hanya terhubung ke satu database. Gabungkan di **kode Java** (ambil dari satu repository, lalu dari yang lain), atau gunakan view/federasi di sisi database.
:::

Bab terakhir membahas transaksi, bagian yang paling sering salah pada konfigurasi ini.
