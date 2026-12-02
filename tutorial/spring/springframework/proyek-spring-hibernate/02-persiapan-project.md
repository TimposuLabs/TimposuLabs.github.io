---
sidebar_position: 2
title: 'Menyiapkan Project'
---

## 📁 Struktur Folder

```
pelatihan-web
├── pom.xml
└── src/main
    ├── java/com/timposulabs/pelatihan
    │   ├── config/
    │   ├── controller/
    │   ├── dao/
    │   ├── entity/
    │   └── service/
    └── webapp
        ├── resources/css/
        └── WEB-INF/views/
```

Folder `resources/css` di `webapp` menyimpan file statis yang boleh diakses browser. Folder `WEB-INF/views` menyimpan halaman JSP yang **tidak** boleh diakses langsung.

## 📄 pom.xml

Ini gabungan `pom.xml` [Spring MVC](/spring/springframework/spring-mvc/persiapan-project) dan Hibernate, ditambah **spring-orm** dan **HikariCP**.

```xml title="pom.xml"
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.timposulabs</groupId>
    <artifactId>pelatihan-web</artifactId>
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
        <dependency>
            <groupId>org.springframework</groupId>
            <artifactId>spring-orm</artifactId>
            <version>7.1.0</version>
        </dependency>
        <dependency>
            <groupId>org.hibernate.orm</groupId>
            <artifactId>hibernate-core</artifactId>
            <version>7.4.17.Final</version>
        </dependency>
        <dependency>
            <groupId>com.zaxxer</groupId>
            <artifactId>HikariCP</artifactId>
            <version>7.1.0</version>
        </dependency>
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <version>26.10.0</version>
            <scope>runtime</scope>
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

| Dependency | Fungsi |
| --- | --- |
| `spring-webmvc` | Spring MVC |
| `spring-orm` | Jembatan Spring ke Hibernate: `SessionFactory` sebagai bean dan transaksi |
| `hibernate-core` | Hibernate ORM |
| `HikariCP` | Connection pool |
| `mysql-connector-j` | Driver MySQL, hanya dibutuhkan saat berjalan |

Pengaturan `<parameters>true</parameters>` membuat nama parameter method tersimpan, sehingga `@RequestParam` tanpa nama bisa dipakai pada bab pencarian.

:::note Beda dari kursus
Kursus lama memakai c3p0 sebagai connection pool dan mengunduh JAR secara manual. Di sini Maven mengurus semuanya, dan **HikariCP** menjadi pool yang dipakai.
:::
