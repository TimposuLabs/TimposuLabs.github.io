---
sidebar_position: 2
title: 'Menyiapkan Project Web'
---

Tutorial lama memasang Tomcat, menghubungkannya ke IDE, lalu menyalin JAR satu per satu. Di sini Maven mengurus library, dan **plugin Jetty** menjalankan aplikasi **tanpa memasang server terpisah**.

## 📁 Struktur Folder

```
spring-mvc-dasar
├── pom.xml
└── src/main
    ├── java/com/timposulabs/springmvc
    │   ├── config/
    │   └── controller/
    ├── resources/
    └── webapp/WEB-INF/views/
```

## 📄 pom.xml

```xml title="pom.xml"
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.timposulabs</groupId>
    <artifactId>spring-mvc-dasar</artifactId>
    <version>1.0-SNAPSHOT</version>
    <packaging>war</packaging>

    <properties>
        <maven.compiler.release>21</maven.compiler.release>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.springframework</groupId>
            <artifactId>spring-webmvc</artifactId>
            <version>7.1.0</version>
        </dependency>

        <!-- Disediakan oleh server -->
        <dependency>
            <groupId>jakarta.servlet</groupId>
            <artifactId>jakarta.servlet-api</artifactId>
            <version>6.1.0</version>
            <scope>provided</scope>
        </dependency>

        <!-- JSTL, untuk <c:out> dan <c:forEach> -->
        <dependency>
            <groupId>jakarta.servlet.jsp.jstl</groupId>
            <artifactId>jakarta.servlet.jsp.jstl-api</artifactId>
            <version>3.0.2</version>
        </dependency>
        <dependency>
            <groupId>org.glassfish.web</groupId>
            <artifactId>jakarta.servlet.jsp.jstl</artifactId>
            <version>3.0.1</version>
        </dependency>
    </dependencies>

    <build>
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

`packaging` bernilai **`war`**, yaitu format aplikasi web yang bisa dipasang di server Java.

## 🚪 Pengganti web.xml

Pendaftaran `DispatcherServlet` ditulis dengan Java:

```java title="config/WebAppInitializer.java"
package com.timposulabs.springmvc.config;

import jakarta.servlet.Filter;
import jakarta.servlet.ServletContext;
import jakarta.servlet.ServletException;
import jakarta.servlet.SessionTrackingMode;
import java.util.EnumSet;
import org.springframework.web.filter.CharacterEncodingFilter;
import org.springframework.web.servlet.support.AbstractAnnotationConfigDispatcherServletInitializer;

public class WebAppInitializer extends AbstractAnnotationConfigDispatcherServletInitializer {

    @Override
    public void onStartup(ServletContext servletContext) throws ServletException {
        servletContext.setSessionTrackingModes(EnumSet.of(SessionTrackingMode.COOKIE));
        super.onStartup(servletContext);
    }

    @Override
    protected Class<?>[] getRootConfigClasses() {
        return null;
    }

    @Override
    protected Class<?>[] getServletConfigClasses() {
        return new Class<?>[] {WebConfig.class};
    }

    @Override
    protected String[] getServletMappings() {
        return new String[] {"/"};
    }

    @Override
    protected Filter[] getServletFilters() {
        return new Filter[] {new CharacterEncodingFilter("UTF-8", true)};
    }
}
```

| Method | Isi |
| --- | --- |
| `getServletConfigClasses` | Class konfigurasi untuk Spring MVC |
| `getServletMappings` | URL yang ditangani `DispatcherServlet`. `/` menjadikannya penangan bawaan |
| `getServletFilters` | Filter untuk memastikan encoding UTF-8 |

Contoh ini tidak memakai *root context* terpisah, sehingga `getRootConfigClasses` mengembalikan `null`.

:::warning Mengapa onStartup diatur?
Tanpa pengaturan tersebut, pada percobaan, `<c:url>` menghasilkan alamat seperti `/sapa/hasil;jsessionid=...` pada request pertama. **ID session di URL** bisa tersimpan di riwayat browser atau log, atau ikut terbagikan. Dengan `SessionTrackingMode.COOKIE`, session dilacak lewat cookie saja.
:::

## ⚙️ Konfigurasi Spring MVC

```java title="config/WebConfig.java"
package com.timposulabs.springmvc.config;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.EnableWebMvc;
import org.springframework.web.servlet.config.annotation.ViewResolverRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
@EnableWebMvc
@ComponentScan("com.timposulabs.springmvc")
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void configureViewResolvers(ViewResolverRegistry registry) {
        registry.jsp("/WEB-INF/views/", ".jsp");
    }
}
```

* `@EnableWebMvc` mengaktifkan fitur MVC, antara lain konversi tipe dan validasi.
* **View resolver** menambahkan awalan dan akhiran pada nama view. Nama `beranda` menjadi `/WEB-INF/views/beranda.jsp`.
* File di dalam `WEB-INF` tidak bisa diakses langsung dari browser.

## 📜 Padanan XML

Pada aplikasi lama, hal yang sama diatur lewat `WEB-INF/web.xml` untuk `DispatcherServlet`, dan file XML Spring yang berisi `<context:component-scan>`, `<mvc:annotation-driven/>`, serta bean `InternalResourceViewResolver`. Seri ini tidak memakai XML.

## ▶️ Perintah Menjalankan

```bash
mvn jetty:run
```

Aplikasi tersedia di `http://localhost:8080/`. Hentikan dengan `Ctrl + C`. Jika port 8080 sudah dipakai:

```bash
mvn jetty:run -Djetty.http.port=8081
```

Setelah mengubah kode Java, hentikan lalu jalankan ulang.

Belum ada controller, jadi halamannya belum tersedia. Kita buat di bab berikutnya.
