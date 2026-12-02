---
sidebar_position: 5
title: 'REST Controller Pertama'
---

## 🎯 Sasaran

Membuat layanan REST paling sederhana: permintaan `GET /test/hello` dijawab dengan teks `Hello World!`.

| Klien (browser atau `curl`) | Layanan REST |
| --- | --- |
| `GET /test/hello` | Membalas `Hello World!` |

## 🆕 @RestController

Spring Web MVC sudah mendukung REST. Anotasi kuncinya **`@RestController`**, perluasan dari `@Controller` yang kita pakai di Spring MVC. Bedanya: nilai yang dikembalikan method **ditulis langsung sebagai isi respons**, bukan dianggap nama halaman JSP. Jika Jackson ada di classpath, objek Java otomatis dikonversi menjadi JSON.

## 🗺️ Langkah

1. Tambahkan dependency Spring MVC dan Jackson.
2. Buat konfigurasi Java: class `@Configuration` dan servlet initializer.
3. Buat REST controller.

## 1️⃣ pom.xml

```xml title="pom.xml"
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.timposulabs</groupId>
    <artifactId>rest-demo</artifactId>
    <version>1.0-SNAPSHOT</version>
    <packaging>war</packaging>

    <properties>
        <maven.compiler.release>21</maven.compiler.release>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

    <dependencies>
        <!-- Spring MVC: sudah termasuk dukungan REST -->
        <dependency>
            <groupId>org.springframework</groupId>
            <artifactId>spring-webmvc</artifactId>
            <version>7.1.0</version>
        </dependency>

        <!-- Jackson: konversi JSON dan POJO -->
        <dependency>
            <groupId>tools.jackson.core</groupId>
            <artifactId>jackson-databind</artifactId>
            <version>3.3.0</version>
        </dependency>

        <!-- API servlet, disediakan oleh server -->
        <dependency>
            <groupId>jakarta.servlet</groupId>
            <artifactId>jakarta.servlet-api</artifactId>
            <version>6.1.0</version>
            <scope>provided</scope>
        </dependency>

        <!-- Untuk @PostConstruct pada bab berikutnya -->
        <dependency>
            <groupId>jakarta.annotation</groupId>
            <artifactId>jakarta.annotation-api</artifactId>
            <version>3.0.0</version>
            <scope>provided</scope>
        </dependency>
    </dependencies>

    <build>
        <finalName>rest-demo</finalName>
        <plugins>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-compiler-plugin</artifactId>
                <version>3.16.0</version>
                <configuration>
                    <parameters>true</parameters>
                </configuration>
            </plugin>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-war-plugin</artifactId>
                <version>3.5.1</version>
            </plugin>
            <plugin>
                <groupId>org.eclipse.jetty.ee11</groupId>
                <artifactId>jetty-ee11-maven-plugin</artifactId>
                <version>12.1.15</version>
            </plugin>
        </plugins>
    </build>
</project>
```

| Dependency | Fungsi |
| --- | --- |
| `spring-webmvc` | Spring MVC dan REST. Spring core, logging, dan lainnya ikut terbawa |
| `jackson-databind` | Konversi JSON dan POJO. Cukup ada di classpath, Spring memakainya otomatis |
| `jakarta.servlet-api` | Dibutuhkan servlet initializer. Berstatus `provided` karena disediakan server |

Berbeda dengan kursus, tidak perlu `javax.servlet.jsp` untuk membuat IDE berhenti mengeluh. Kita tidak memakai Eclipse, dan project ini langsung dijalankan dengan `mvn jetty:run`.

## 2️⃣ Konfigurasi Java

Ini sama dengan yang Anda tulis pada [bab Spring MVC](/spring/springframework/spring-mvc). Tidak ada yang khusus untuk REST.

```java title="config/DemoAppConfig.java"
package com.timposulabs.restdemo.config;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.EnableWebMvc;
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
@EnableWebMvc
@ComponentScan("com.timposulabs.restdemo")
public class DemoAppConfig implements WebMvcConfigurer {

    // Jetty tidak membuka welcome file lewat "/", jadi arahkan sendiri
    @Override
    public void addViewControllers(ViewControllerRegistry registry) {
        registry.addViewController("/").setViewName("forward:/index.jsp");
    }
}
```

`addViewControllers` hanya untuk halaman awal, dijelaskan di bagian *Halaman Awal* di bawah. Tidak ada `ViewResolver`, karena REST tidak memakai halaman JSP.

```java title="config/WebAppInitializer.java"
package com.timposulabs.restdemo.config;

import org.springframework.web.servlet.support.AbstractAnnotationConfigDispatcherServletInitializer;

public class WebAppInitializer extends AbstractAnnotationConfigDispatcherServletInitializer {

    @Override
    protected Class<?>[] getRootConfigClasses() {
        return null;
    }

    @Override
    protected Class<?>[] getServletConfigClasses() {
        return new Class<?>[] {DemoAppConfig.class};
    }

    @Override
    protected String[] getServletMappings() {
        return new String[] {"/"};
    }
}
```

Nama class yang panjang itu (`AbstractAnnotationConfigDispatcherServletInitializer`) memang menakutkan, tetapi pekerjaannya ringan: tidak ada konfigurasi root, `DemoAppConfig` sebagai konfigurasi servlet, dan semua URL dipetakan ke `/`.

## 3️⃣ REST Controller

```java title="rest/DemoRestController.java"
package com.timposulabs.restdemo.rest;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/test")
public class DemoRestController {

    // endpoint "/test/hello"
    @GetMapping("/hello")
    public String sayHello() {
        return "Hello World!";
    }
}
```

* `@RestController` menandai ini sebagai controller REST.
* `@RequestMapping("/test")` adalah awalan untuk semua endpoint di class ini.
* `@GetMapping("/hello")` memetakan request `GET` ke method `sayHello`. Alamat lengkapnya `/test/hello`.

## ▶️ Menjalankan

```bash
mvn jetty:run
```

```bash
curl -i http://localhost:8080/test/hello
```

```text title="Output"
HTTP/1.1 200 OK
Content-Type: text/plain;charset=iso-8859-1
Content-Length: 12

Hello World!
```

Hasil yang sama muncul di browser pada alamat itu, dan di Postman. Pada Postman, tab respons menampilkan teks `Hello World!`, kode `200`, dan *Content-Type* `text/plain`, sesuai yang kita lihat di atas.

Tipe `text/plain` muncul karena method mengembalikan `String`. Pada bab berikutnya, mengembalikan objek menghasilkan `application/json`.

## 🏠 Halaman Awal

Jika Anda membuka `http://localhost:8080/` pada project ini, hasilnya **404**. Itu wajar: tidak ada endpoint untuk `/`. REST tetap bekerja, tetapi untuk kenyamanan kursus menambahkan **`index.jsp`** di `src/main/webapp`, supaya ada halaman yang tampil:

```html title="src/main/webapp/index.jsp"
<!DOCTYPE html>
<html>
<body>
<h3>Spring REST Demo</h3>
<hr>
<a href="${pageContext.request.contextPath}/test/hello">Hello</a>
<br><br>
<a href="${pageContext.request.contextPath}/api/students">Get all students</a>
</body>
</html>
```

`${pageContext.request.contextPath}` memberi awalan nama aplikasi pada tautan. Itu perlu jika Anda memakai alamat berawalan `/`, sebab nama aplikasi harus ikut ditulis. Halaman ini hanya kemudahan, bukan syarat REST.

:::warning Beda pada Jetty: halaman awal harus diarahkan sendiri
Pada Tomcat, `index.jsp` otomatis jadi halaman awal. Pada Jetty, saat dicoba, `http://localhost:8080/` **tetap 404** walau `index.jsp` ada, dan menambah `welcome-file-list` di `web.xml` juga **tidak membantu**. Penyebabnya, `DispatcherServlet` yang dipetakan ke `/` mengambil alih semua alamat.

Solusi yang berhasil: arahkan `/` ke `index.jsp` dengan `addViewControllers` seperti pada `DemoAppConfig` di atas. Setelah itu `/` menjawab 200 dengan isi `index.jsp`. Alamat `/index.jsp` sendiri selalu bisa dibuka langsung.
:::

## ✅ Ringkasan

| Hal | Cara |
| --- | --- |
| Menandai controller REST | `@RestController` |
| Awalan alamat | `@RequestMapping("/test")` |
| Endpoint `GET` | `@GetMapping("/hello")` |
| Dependency | `spring-webmvc` dan `jackson-databind` |
| Konfigurasi | Sama dengan Spring MVC, tanpa view resolver |
