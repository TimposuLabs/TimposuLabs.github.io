---
sidebar_position: 2
title: 'Project Spring MVC dengan Konfigurasi Java'
---

Dasar dulu: aplikasi Spring MVC dengan konfigurasi Java murni, tanpa XML, **tanpa Spring Security**. Sebagian besar sudah Anda kenal dari [seri Spring MVC](/spring/springframework/spring-mvc/persiapan-project).

## 🛠️ Langkah

1. Dependency Maven untuk Spring MVC.
2. Konfigurasi aplikasi Spring.
3. *Initializer* untuk `DispatcherServlet`.
4. Controller dan halaman JSP.

## 📁 Struktur

```
keamanan-demo
├── pom.xml
└── src/main
    ├── java/com/timposulabs/keamanan
    │   ├── config/
    │   └── controller/
    ├── resources/
    └── webapp/WEB-INF/view/
```

## 1️⃣ pom.xml

```xml title="pom.xml"
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.timposulabs</groupId>
    <artifactId>keamanan-demo</artifactId>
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

        <!-- JSTL -->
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
        <finalName>keamanan-demo</finalName>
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

`finalName` menentukan nama WAR hasil build. Kursus lama perlu mengatur `maven-war-plugin` agar tidak mengeluh `web.xml` hilang (*failOnMissingWebXml*). Pada percobaan dengan `maven-war-plugin` 3.5.1, `mvn package` tanpa `web.xml` langsung berhasil, jadi pengaturan itu tidak lagi diperlukan.

## 2️⃣ Konfigurasi Aplikasi

```java title="config/WebConfig.java"
package com.timposulabs.keamanan.config;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.EnableWebMvc;
import org.springframework.web.servlet.config.annotation.ViewResolverRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
@EnableWebMvc
@ComponentScan("com.timposulabs.keamanan.controller")
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void configureViewResolvers(ViewResolverRegistry registry) {
        registry.jsp("/WEB-INF/view/", ".jsp");
    }
}
```

## 3️⃣ Initializer

Pengganti `web.xml` dan `DispatcherServlet` di XML:

```java title="config/WebAppInitializer.java"
package com.timposulabs.keamanan.config;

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

Jika dibandingkan dengan `web.xml` lama: `DispatcherServlet` didaftarkan, dihubungkan ke class konfigurasi (bukan file XML), dan dipetakan ke `/`. Kali ini `getRootConfigClasses` akan kita isi pada bab berikutnya.

## 4️⃣ Controller dan View

```java title="controller/DemoController.java"
package com.timposulabs.keamanan.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class DemoController {

    @GetMapping("/")
    public String tampilkanBeranda() {
        return "beranda";
    }
}
```

```html title="webapp/WEB-INF/view/beranda.jsp"
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html>
<head>
    <title>Beranda Perusahaan</title>
</head>
<body>
    <h2>Beranda Perusahaan</h2>
    <hr>
    <p>Selamat datang di beranda perusahaan!</p>
</body>
</html>
```

Nama view `beranda` menjadi `/WEB-INF/view/beranda.jsp` lewat view resolver.

## ▶️ Menjalankan

```bash
mvn jetty:run
```

Buka `http://localhost:8080/`. Halaman beranda tampil, tanpa login apa pun. Selanjutnya, kita amankan.
