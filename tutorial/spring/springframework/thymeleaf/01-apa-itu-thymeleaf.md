---
sidebar_position: 1
title: 'Apa itu Thymeleaf?'
---

## 🌿 Pengantar

**Thymeleaf** adalah *template engine* Java, proyek *open source* di [thymeleaf.org](https://www.thymeleaf.org/). Kegunaan utamanya membuat tampilan **HTML** untuk aplikasi web.

Beberapa hal yang perlu diketahui:

* Thymeleaf proyek **terpisah** dari Spring. Anda bisa membuat aplikasi Java dengan Thymeleaf **tanpa Spring**. Hanya saja, keduanya sangat serasi, sehingga sering muncul bersama.
* Cara membacanya: **"time-leaf"**. Huruf **h** tidak dibunyikan, seperti pada *Thomas* dan *Thailand*.

## 📄 Apa itu Template Thymeleaf?

Template Thymeleaf adalah **halaman HTML biasa** yang diberi *ekspresi Thymeleaf*. Ekspresi itu bisa mengakses objek Java, bean Spring, dan data dari model.

Pada aplikasi web, template **diproses di server**. Hasilnya HTML biasa yang dikirim ke browser:

```
Browser ──request──► Controller Spring MVC
                          │ menambah data ke Model
                          ▼
                    Template Thymeleaf ──► HTML ──► Browser
```

## 🆚 Thymeleaf vs JSP

Alurnya mirip JSP, dan memang keduanya bisa dipakai untuk membuat tampilan web yang sama, misalnya direktori karyawan.

| | JSP | Thymeleaf |
| --- | --- | --- |
| Tampilan web | Ya | Ya |
| Di luar web | **Tidak**, hanya bisa pada lingkungan web | **Ya**, bisa dipakai di mana saja |
| Template berupa | File JSP | **HTML biasa**, bisa dibuka langsung di browser |

Contoh penggunaan **di luar web**:

* **Email**: template sapaan "Halo ..., terima kasih telah bergabung ke kursus ...", yang diisi nama peserta.
* **CSV**: laporan bulanan dengan kepala kolom tetap, diisi hasil query database.
* **PDF**: informasi perjalanan yang diisi data keberangkatan dan kedatangan, lalu dikirim sebagai lampiran email.

Cara memilih: jika hanya butuh tampilan web, **keduanya** bisa. Jika juga butuh *templating* umum di luar web, pilih **Thymeleaf**.

## 🛠️ Demo: Hello World

Kita buat halaman yang menampilkan **waktu di server**:

| Langkah | Isi |
| --- | --- |
| 1 | Tambahkan Thymeleaf pada `pom.xml` |
| 2 | Buat controller Spring MVC |
| 3 | Buat template Thymeleaf |

## 1️⃣ Dependency

Pada `pom.xml`, tambahkan starter Thymeleaf. Jika project dibuat dari [start.spring.io](https://start.spring.io/), cukup pilih **Thymeleaf** pada daftar dependency.

```xml title="pom.xml"
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
	<modelVersion>4.0.0</modelVersion>
	<parent>
		<groupId>org.springframework.boot</groupId>
		<artifactId>spring-boot-starter-parent</artifactId>
		<version>4.0.1</version>
		<relativePath/>
	</parent>
	<groupId>com.timposulabs</groupId>
	<artifactId>thymeleaf-demo</artifactId>
	<version>0.0.1-SNAPSHOT</version>
	<name>thymeleaf-demo</name>
	<properties>
		<java.version>21</java.version>
	</properties>
	<dependencies>
		<dependency>
			<groupId>org.springframework.boot</groupId>
			<artifactId>spring-boot-starter-webmvc</artifactId>
		</dependency>
		<dependency>
			<groupId>org.springframework.boot</groupId>
			<artifactId>spring-boot-starter-thymeleaf</artifactId>
		</dependency>
	</dependencies>
	<build>
		<plugins>
			<plugin>
				<groupId>org.springframework.boot</groupId>
				<artifactId>spring-boot-maven-plugin</artifactId>
			</plugin>
		</plugins>
	</build>
</project>
```

Hanya itu. Berkat auto-configuration, Spring Boot langsung memakai Thymeleaf. **Tidak ada konfigurasi tambahan.**

Kelas utamanya seperti biasa:

```java title="ThymeleafDemoApplication.java"
package com.timposulabs.thymeleafdemo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ThymeleafDemoApplication {

	public static void main(String[] args) {
		SpringApplication.run(ThymeleafDemoApplication.class, args);
	}
}
```

## 2️⃣ Controller

Ini controller Spring MVC yang sama seperti sebelumnya:

```java title="controller/DemoController.java"
package com.timposulabs.thymeleafdemo.controller;

import java.util.Date;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class DemoController {

	@GetMapping("/hello")
	public String sayHello(Model model) {
		model.addAttribute("theDate", new Date());
		return "helloworld";
	}
}
```

Controller menaruh `theDate` ke **model**, lalu mengembalikan nama template: `helloworld`.

## 3️⃣ Template

Karena ada Thymeleaf pada classpath, Spring Boot mencari template di **`src/main/resources/templates`**, dengan ekstensi **`.html`**. Jadi `helloworld` berarti berkas `templates/helloworld.html`.

```html title="src/main/resources/templates/helloworld.html"
<!DOCTYPE HTML>
<html xmlns:th="http://www.thymeleaf.org">

<head>
	<title>Thymeleaf Demo</title>
</head>

<body>
	<p th:text="'Time on the server is ' + ${theDate}" />
</body>

</html>
```

| Bagian | Arti |
| --- | --- |
| `xmlns:th="http://www.thymeleaf.org"` | Mendaftarkan awalan `th:`. **Wajib** agar ekspresi Thymeleaf dikenali |
| `th:text` | Menggantikan isi tag dengan hasil ekspresi |
| `'Time on the server is '` | String literal, disambung dengan `+` |
| `${theDate}` | Mengambil atribut `theDate` dari **model** Spring MVC |

Dari mana `theDate` berasal? Dari `model.addAttribute("theDate", ...)` pada controller. Itulah penghubung controller dan template.

## ▶️ Menjalankan

```bash
mvn spring-boot:run
```

```bash
curl -s -w "[%{http_code} %{content_type}]
" http://localhost:8080/hello
```

```text title="Output"
<!DOCTYPE HTML>
<html>

<head>
	<title>Thymeleaf Demo</title>
</head>

<body>
	<p >Time on the server is Wed Dec 02 16:19:34 WITA 2026</p>
</body>

</html>
[200 text/html;charset=UTF-8]
```

Bandingkan dengan template aslinya. Pada HTML hasil:

* atribut `xmlns:th` dan `th:text` **sudah hilang**,
* tag `<p ... />` menjadi `<p>...</p>` berisi teks yang dihasilkan,
* waktu diisi dari server.

Itu bedanya dengan HTML statis: **isinya dihasilkan secara dinamis** di server. Silakan lihat *page source* di browser untuk membuktikannya.

## 🧰 Fitur Lain

Thymeleaf juga mendukung *loop*, kondisi (`th:if`), integrasi CSS dan JavaScript, serta *layout* dan *fragment*. Beberapa fitur dipakai pada bab-bab berikutnya. Dokumentasi lengkap ada di thymeleaf.org.

## ✅ Ringkasan

| Hal | Cara |
| --- | --- |
| Dependency | `spring-boot-starter-thymeleaf` |
| Lokasi template | `src/main/resources/templates`, ekstensi `.html` |
| Namespace | `xmlns:th="http://www.thymeleaf.org"` |
| Menampilkan data dari model | `th:text="${namaAtribut}"` |
| Konfigurasi tambahan | Tidak ada |
