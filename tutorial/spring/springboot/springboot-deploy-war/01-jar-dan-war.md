---
sidebar_position: 1
title: 'JAR dan WAR'
---

## 📦 Dua Cara Menjalankan Aplikasi

| | **JAR** (bawaan Spring Boot) | **WAR** (dipasang ke server) |
| --- | --- | --- |
| Server | **Tomcat tertanam** di dalam aplikasi | Tomcat (atau server lain) yang **terpasang terpisah** |
| Menjalankan | `java -jar aplikasi.jar` | Salin berkas `.war` ke folder `webapps` Tomcat |
| Port dan context path | Diatur `server.port` dan `server.servlet.context-path` | Ditentukan **server** dan **nama berkas** WAR |
| Beberapa aplikasi | Satu proses per aplikasi | Satu Tomcat melayani banyak aplikasi |
| Cocok untuk | Container, cloud, microservice | Infrastruktur lama yang sudah memakai Tomcat bersama |

Jika tidak ada alasan khusus, **JAR lebih sederhana**. Pilih WAR hanya bila lingkungan Anda mengharuskannya.

## 🔬 Baseline: JAR

Kita mulai dari aplikasi `halo-war` yang masih berupa JAR, supaya jelas apa yang berubah nanti.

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
	<artifactId>halo-war</artifactId>
	<version>0.0.1-SNAPSHOT</version>
	<name>halo-war</name>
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

```java title="HaloApplication.java"
package com.timposulabs.halo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class HaloApplication {

	public static void main(String[] args) {
		SpringApplication.run(HaloApplication.class, args);
	}
}
```

```java title="HaloController.java"
package com.timposulabs.halo;

import jakarta.servlet.http.HttpServletRequest;
import java.util.Map;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
public class HaloController {

	@GetMapping("/")
	public String beranda(Model model, HttpServletRequest request) {
		model.addAttribute("pesan", "Halo dari Spring Boot!");
		model.addAttribute("contextPath", request.getContextPath());
		return "beranda";
	}

	@GetMapping("/api/halo")
	@ResponseBody
	public Map<String, String> halo(HttpServletRequest request) {
		return Map.of("pesan", "Halo dari REST", "contextPath", request.getContextPath());
	}
}
```

Controller menampilkan **context path** yang sedang dipakai, supaya kita bisa melihat perubahannya nanti.

```html title="src/main/resources/templates/beranda.html"
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
	<meta charset="UTF-8">
	<title>Halo</title>
	<link rel="stylesheet" th:href="@{/css/gaya.css}">
</head>
<body>
	<h1 th:text="${pesan}">Halo</h1>
	<p>Context path: <code th:text="${contextPath}">/</code></p>
	<p><a th:href="@{/api/halo}">Panggil REST</a></p>
</body>
</html>
```

```css title="src/main/resources/static/css/gaya.css"
h1 { color: #2a6; }
```

Penting: semua tautan memakai **`th:href="@{...}"`**, bukan teks biasa. `@{...}` otomatis menambahkan *context path*, dan itu menentukan apakah tautan masih benar setelah aplikasi dipasang di Tomcat.

### Hasilnya sebagai JAR

```bash
mvn clean package -DskipTests
java -jar target/halo-war-0.0.1-SNAPSHOT.jar
```

| Alamat | Hasil |
| --- | --- |
| `http://localhost:8080/` | Halaman tampil. `Context path:` kosong. Tautan CSS `/css/gaya.css` |
| `http://localhost:8080/api/halo` | `{"pesan":"Halo dari REST","contextPath":""}` |
| `http://localhost:8080/css/gaya.css` | 200 |

Aplikasi berada di akar (`/`), dan JAR yang terbentuk berukuran sekitar **20 MB** karena membawa Tomcat dan seluruh dependency.

Bab berikutnya mengubahnya menjadi WAR.
