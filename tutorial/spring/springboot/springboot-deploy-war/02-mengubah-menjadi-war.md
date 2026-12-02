---
sidebar_position: 2
title: 'Mengubah Project Menjadi WAR'
---

## 🗺️ Tiga Perubahan

1. `pom.xml`: ubah `packaging` menjadi `war`.
2. `pom.xml`: Tomcat tertanam dijadikan `provided`.
3. Kode: tambahkan class `SpringBootServletInitializer`.

## 1️⃣ Perubahan pada pom.xml

```xml title="pom.xml (bagian yang berubah)"
<name>halo-war</name>
<packaging>war</packaging>

<dependencies>
	<dependency>
		<groupId>org.springframework.boot</groupId>
		<artifactId>spring-boot-starter-webmvc</artifactId>
	</dependency>
	<dependency>
		<groupId>org.springframework.boot</groupId>
		<artifactId>spring-boot-starter-thymeleaf</artifactId>
	</dependency>

	<!-- Tomcat tertanam: disediakan oleh Tomcat eksternal -->
	<dependency>
		<groupId>org.springframework.boot</groupId>
		<artifactId>spring-boot-starter-tomcat</artifactId>
		<scope>provided</scope>
	</dependency>
</dependencies>

<build>
	<finalName>halo-war</finalName>
	<plugins>
		<plugin>
			<groupId>org.springframework.boot</groupId>
			<artifactId>spring-boot-maven-plugin</artifactId>
		</plugin>
	</plugins>
</build>
```

| Perubahan | Alasan |
| --- | --- |
| `<packaging>war</packaging>` | Maven menghasilkan `.war`, bukan `.jar` |
| `spring-boot-starter-tomcat` dengan `provided` | Aplikasi tetap **dikompilasi** terhadap API Tomcat dan servlet, tetapi library Tomcat **tidak ikut dikemas** di `WEB-INF/lib`. Tomcat eksternal yang menyediakannya. Tanpa ini, Tomcat tertanam ikut masuk dan bisa bentrok dengan Tomcat server |
| `<finalName>halo-war</finalName>` | Nama berkas WAR tanpa nomor versi. **Nama berkas menjadi context path** (dijelaskan di bab berikutnya) |

## 2️⃣ Servlet Initializer

Ini langkah yang **paling sering terlupa**. Pada JAR, `main()` menjalankan aplikasi. Pada WAR, **Tomcat** yang memulai aplikasi, dan tidak memanggil `main()`. Maka Spring Boot membutuhkan *pintu masuk* yang dikenali Tomcat:

```java title="ServletInitializer.java"
package com.timposulabs.halo;

import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.boot.web.servlet.support.SpringBootServletInitializer;

public class ServletInitializer extends SpringBootServletInitializer {

	@Override
	protected SpringApplicationBuilder configure(SpringApplicationBuilder application) {
		return application.sources(HaloApplication.class);
	}
}
```

Class ini menyebut class aplikasi utama (`HaloApplication`). Tomcat menemukan `SpringBootServletInitializer` otomatis saat memuat WAR, lalu memakainya untuk menyalakan Spring.

`main()` pada `HaloApplication` **tidak perlu dihapus**: ia tetap berguna untuk menjalankan aplikasi dari IDE atau lewat `java -jar`.

## 🔨 Membangun

```bash
mvn clean package -DskipTests
```

Di folder `target` muncul dua berkas:

| Berkas | Ukuran | Isi |
| --- | --- | --- |
| `halo-war.war` | ± 21 MB | WAR yang sudah di-*repackage* Spring Boot. Bisa dipasang ke Tomcat, **dan** dijalankan dengan `java -jar` (library Tomcat tertanam disimpan di `WEB-INF/lib-provided`) |
| `halo-war.war.original` | ± 15 MB | WAR biasa sebelum di-repackage |

Keduanya bisa dipasang ke Tomcat. Pada percobaan, yang dipasang adalah `halo-war.war`.

## 🧪 Apa yang Terjadi Jika ServletInitializer Terlupa?

Pada percobaan, WAR **tanpa** `ServletInitializer` dipasang ke Tomcat. Hasilnya menipu:

* Log Tomcat melaporkan `Deployment of web application archive [webapps\halo-war.war] has finished`. Terlihat sukses.
* Namun **semua alamat menjawab 404**: `/halo-war/`, `/halo-war/api/halo`, bahkan `/halo-war/css/gaya.css`.
* Tidak ada galat. Aplikasi Spring tidak pernah dinyalakan, dan tidak ada log `Started HaloApplication`.

Jadi jika WAR "terpasang tetapi semua 404", periksa dulu `ServletInitializer`.

:::tip JSP
Kursus punya lecture terpisah untuk WAR berisi **JSP**. Seri ini memakai **Thymeleaf**, yang tidak butuh konfigurasi tambahan. JSP pada WAR membutuhkan dependency tambahan (Jasper dan JSTL) dan **tidak dicoba** di sini.
:::

Bab berikutnya memasang WAR itu ke Tomcat.
