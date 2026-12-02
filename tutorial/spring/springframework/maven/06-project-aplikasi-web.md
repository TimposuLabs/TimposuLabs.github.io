---
sidebar_position: 6
title: 'Membuat Project Aplikasi Web'
---

## 🎯 Rencana

1. Membuat project dengan archetype webapp.
2. Menelusuri file yang dihasilkan.
3. Menambahkan dependency yang kurang.
4. Menjalankan aplikasi web.

## 1️⃣ Membuat Project

```bash
mvn archetype:generate -DgroupId=com.timposulabs -DartifactId=maven-web -DarchetypeArtifactId=maven-archetype-webapp -DinteractiveMode=false
cd maven-web
```

## 2️⃣ File yang Dihasilkan

```
maven-web
├── pom.xml
└── src/main/webapp
    ├── index.jsp
    └── WEB-INF/web.xml
```

```xml title="pom.xml"
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/maven-v4_0_0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.timposulabs</groupId>
  <artifactId>maven-web</artifactId>
  <packaging>war</packaging>
  <version>1.0-SNAPSHOT</version>
  <name>maven-web Maven Webapp</name>
  <url>http://maven.apache.org</url>
  <dependencies>
    <dependency>
      <groupId>junit</groupId>
      <artifactId>junit</artifactId>
      <version>3.8.1</version>
      <scope>test</scope>
    </dependency>
  </dependencies>
  <build>
    <finalName>maven-web</finalName>
  </build>
</project>
```

`packaging` bernilai **`war`**, format aplikasi web. Folder `src/main/java` belum ada, karena archetype tidak membuatnya. Tambahkan sendiri.

Seperti pada bab sebelumnya, tambahkan properti Java ke `pom.xml`:

```xml
<properties>
  <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
  <maven.compiler.release>21</maven.compiler.release>
</properties>
```

## 3️⃣ Dependency yang Kurang

Aplikasi web biasanya butuh servlet. Buat servlet sederhana:

```java title="src/main/java/com/timposulabs/HaloServlet.java"
package com.timposulabs;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;

@WebServlet("/halo")
public class HaloServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException {
        response.setContentType("text/plain;charset=UTF-8");
        response.getWriter().println("Halo dari servlet");
    }
}
```

Kompilasi:

```bash
mvn clean compile
```

```text title="Output"
[ERROR] .../HaloServlet.java:[3,34] package jakarta.servlet.annotation does not exist
[ERROR] .../HaloServlet.java:[4,28] package jakarta.servlet.http does not exist
...
[ERROR] .../HaloServlet.java:[9,2] cannot find symbol
```

Di Eclipse, masalah yang sama tampil sebagai tanda silang merah dengan pesan *superclass of HttpServlet not found on build path*. Karena Maven yang mengurus classpath, perbaikannya ada di **`pom.xml`**, bukan di pengaturan IDE: dependency Servlet API belum ada.

Cari koordinatnya seperti di [bab sebelumnya](/spring/springframework/maven/mencari-dependency). Servlet API untuk Jakarta EE 11 adalah `jakarta.servlet:jakarta.servlet-api:6.1.0`:

```xml title="pom.xml"
<dependency>
  <groupId>jakarta.servlet</groupId>
  <artifactId>jakarta.servlet-api</artifactId>
  <version>6.1.0</version>
  <scope>provided</scope>
</dependency>
```

Scope `provided`: dibutuhkan saat kompilasi, tetapi **disediakan server** saat berjalan. Pada percobaan, WAR hasil `mvn clean package` **tidak** memuat JAR servlet-api, sehingga tidak bentrok dengan milik server.

```bash
mvn clean package
```

```text title="Output"
[INFO] Compiling 1 source file with javac [debug release 21] to target\classes
[INFO] Building war: ...\target\maven-web.war
[INFO] BUILD SUCCESS
```

:::tip Pakai clean
Pada percobaan, setelah dependency dihapus, `mvn compile` tetap menjawab `BUILD SUCCESS` karena kelas hasil kompilasi sebelumnya masih ada di `target`. Gunakan `mvn clean compile` agar kesalahan benar-benar terlihat.
:::

## 4️⃣ Menjalankan Aplikasi Web

Kursus menjalankan WAR di Tomcat lewat Eclipse. Kita pakai plugin Jetty seperti pada [seri Spring MVC](/spring/springframework/spring-mvc/persiapan-project), tanpa memasang server terpisah:

```bash
mvn org.eclipse.jetty.ee11:jetty-ee11-maven-plugin:12.1.15:run
```

Buka `http://localhost:8080/index.jsp`:

```text title="Output"
Hello World!
```

Tetapi `http://localhost:8080/halo` menjawab **404**, padahal servlet sudah ada. Penyebabnya adalah `web.xml` bawaan archetype:

```xml title="WEB-INF/web.xml (bawaan archetype)"
<!DOCTYPE web-app PUBLIC
 "-//Sun Microsystems, Inc.//DTD Web Application 2.3//EN"
 "http://java.sun.com/dtd/web-app_2_3.dtd" >

<web-app>
  <display-name>Archetype Created Web Application</display-name>
</web-app>
```

Itu format **Servlet 2.3** yang sangat lama. Pada percobaan, dengan file ini anotasi `@WebServlet` **tidak dikenali**. Gantilah dengan versi modern:

```xml title="WEB-INF/web.xml"
<?xml version="1.0" encoding="UTF-8"?>
<web-app xmlns="https://jakarta.ee/xml/ns/jakartaee"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="https://jakarta.ee/xml/ns/jakartaee https://jakarta.ee/xml/ns/jakartaee/web-app_6_0.xsd"
         version="6.0">
    <display-name>maven-web</display-name>
</web-app>
```

Jalankan ulang Jetty. Hasilnya:

```text title="http://localhost:8080/halo"
Halo dari servlet
```

Dengan `web.xml` versi 6.0, servlet ditemukan (HTTP 200).

Archetype hanyalah titik awal. Periksa file hasilnya, dan perbarui yang sudah ketinggalan zaman.
