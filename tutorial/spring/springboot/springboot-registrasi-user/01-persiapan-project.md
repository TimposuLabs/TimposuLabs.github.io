---
sidebar_position: 1
title: 'Persiapan Project dan Database'
---

## 🎯 Sasaran

Aplikasi dengan tiga halaman:

| Alamat | Isi | Siapa yang boleh |
| --- | --- | --- |
| `/daftar` | Formulir registrasi | Semua orang |
| `/login` | Halaman login | Semua orang |
| `/` | Beranda, menampilkan nama dan role | Hanya yang sudah login |

## 1️⃣ pom.xml

Buat project di Spring Initializr dengan dependency **Spring Web**, **Thymeleaf**, **Spring Security**, **Validation**, **JDBC API**, dan **MySQL Driver**. Hasilnya kira-kira:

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
	<artifactId>registrasi</artifactId>
	<version>0.0.1-SNAPSHOT</version>
	<name>registrasi</name>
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
		<dependency>
			<groupId>org.springframework.boot</groupId>
			<artifactId>spring-boot-starter-security</artifactId>
		</dependency>
		<dependency>
			<groupId>org.springframework.boot</groupId>
			<artifactId>spring-boot-starter-validation</artifactId>
		</dependency>
		<dependency>
			<groupId>org.springframework.boot</groupId>
			<artifactId>spring-boot-starter-jdbc</artifactId>
		</dependency>
		<dependency>
			<groupId>org.thymeleaf.extras</groupId>
			<artifactId>thymeleaf-extras-springsecurity6</artifactId>
		</dependency>
		<dependency>
			<groupId>com.mysql</groupId>
			<artifactId>mysql-connector-j</artifactId>
			<scope>runtime</scope>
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

| Dependency | Fungsi |
| --- | --- |
| `spring-boot-starter-webmvc` | Spring MVC dan Tomcat tertanam |
| `spring-boot-starter-thymeleaf` | Template engine |
| `spring-boot-starter-security` | Spring Security |
| `spring-boot-starter-validation` | Anotasi validasi seperti `@NotBlank` dan `@Size` |
| `spring-boot-starter-jdbc` | `DataSource` dan koneksi database. `JdbcUserDetailsManager` memakainya |
| `thymeleaf-extras-springsecurity6` | Atribut `sec:` pada template |
| `mysql-connector-j` | Driver MySQL |

## 2️⃣ Tabel Pengguna

Kita memakai skema **standar** Spring Security, yaitu tabel `users` dan `authorities`, yang dijelaskan pada [bab autentikasi JDBC](/spring/springboot/springboot-mvc-security/jdbc-authentication). Dengan skema standar, kita tidak perlu menulis query sendiri.

```sql title="sql/skema-registrasi.sql"
CREATE DATABASE IF NOT EXISTS registrasi_demo CHARACTER SET utf8mb4;
GRANT ALL PRIVILEGES ON registrasi_demo.* TO 'latihan'@'localhost';

USE registrasi_demo;

DROP TABLE IF EXISTS authorities;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    username VARCHAR(50) NOT NULL,
    password VARCHAR(68) NOT NULL,
    enabled TINYINT NOT NULL,
    PRIMARY KEY (username)
);

CREATE TABLE authorities (
    username VARCHAR(50) NOT NULL,
    authority VARCHAR(50) NOT NULL,
    UNIQUE KEY authorities_idx_1 (username, authority),
    CONSTRAINT authorities_ibfk_1 FOREIGN KEY (username) REFERENCES users (username)
);
```

Kolom `password` berukuran **68 karakter**: 8 untuk awalan `{bcrypt}` dan 60 untuk hash. Tabelnya sengaja dibiarkan **kosong**. Pengguna akan masuk lewat formulir.

## 3️⃣ Koneksi Database

```properties title="src/main/resources/application.properties"
spring.application.name=registrasi
spring.datasource.url=jdbc:mysql://localhost:3306/registrasi_demo
spring.datasource.username=latihan
spring.datasource.password=${DB_PASSWORD}
```

Password dibaca dari environment variable `DB_PASSWORD`, supaya tidak tertulis di berkas yang masuk Git.

## ▶️ Menjalankan

```bash
export DB_PASSWORD='password-anda'    # PowerShell: $env:DB_PASSWORD = 'password-anda'
mvn spring-boot:run
```

Pada saat ini aplikasi sudah jalan, dan Spring Security langsung mengamankan semua alamat dengan halaman login bawaan. Bab berikutnya mengatur keamanannya sendiri.
