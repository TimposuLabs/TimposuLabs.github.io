---
sidebar_position: 3
title: 'Aspect Pertama dengan @Before'
---

`@Before` menjalankan kode **sebelum** method target. Di bab ini kita membuat aspect pertama, dan akan dikembangkan pada bab-bab berikutnya.

## 📁 Project

Project baru, mandiri, tanpa web dan tanpa database.

```
aop-demo
├── pom.xml
└── src/main/java/com/timposulabs/aopdemo
    ├── Aplikasi.java
    ├── Akun.java
    ├── aspect/
    ├── config/
    ├── dao/
    └── service/
```

```xml title="pom.xml"
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.timposulabs</groupId>
    <artifactId>aop-demo</artifactId>
    <version>1.0-SNAPSHOT</version>

    <properties>
        <maven.compiler.release>21</maven.compiler.release>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.springframework</groupId>
            <artifactId>spring-context</artifactId>
            <version>7.1.0</version>
        </dependency>
        <dependency>
            <groupId>org.aspectj</groupId>
            <artifactId>aspectjweaver</artifactId>
            <version>1.9.27</version>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-compiler-plugin</artifactId>
                <version>3.16.0</version>
            </plugin>
            <plugin>
                <groupId>org.codehaus.mojo</groupId>
                <artifactId>exec-maven-plugin</artifactId>
                <version>3.8.0</version>
                <configuration>
                    <mainClass>com.timposulabs.aopdemo.Aplikasi</mainClass>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>
```

Dependency `aspectjweaver` adalah JAR AspectJ yang [dibutuhkan Spring AOP](/spring/springframework/aop/istilah-dan-spring-aop). Kursus lama meminta Anda mengunduh dan menambahkannya ke build path secara manual. Dengan Maven, cukup satu dependency.

## 🛠️ Langkah Pengembangan

1. Membuat **object target**.
2. Membuat **konfigurasi** Spring.
3. Membuat **aplikasi utama**.
4. Membuat **aspect** dan advice.

## 1️⃣ Object Target

```java title="dao/AkunDao.java"
package com.timposulabs.aopdemo.dao;

import org.springframework.stereotype.Component;

@Component
public class AkunDao {

    public void tambahAkun() {
        System.out.println(getClass() + ": MENGERJAKAN DATABASE: menambah akun");
    }
}
```

Isinya sengaja hanya mencetak teks sebagai pengganti kerja JDBC atau Hibernate. Mencetak `getClass()` membantu kita tahu dari mana pesan berasal.

## 2️⃣ Konfigurasi

```java title="config/KonfigurasiDemo.java"
package com.timposulabs.aopdemo.config;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.EnableAspectJAutoProxy;

@Configuration
@EnableAspectJAutoProxy
@ComponentScan("com.timposulabs.aopdemo")
public class KonfigurasiDemo {
}
```

| Anotasi | Fungsi |
| --- | --- |
| `@Configuration` | Konfigurasi dengan kode Java, tanpa XML |
| `@EnableAspectJAutoProxy` | Memungkinkan Spring membuat **proxy** untuk menerapkan aspect |
| `@ComponentScan` | Mencari bean, termasuk aspect, di paket ini dan sub-paketnya |

## 3️⃣ Aplikasi Utama

```java title="Aplikasi.java"
package com.timposulabs.aopdemo;

import com.timposulabs.aopdemo.config.KonfigurasiDemo;
import com.timposulabs.aopdemo.dao.AkunDao;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;

public class Aplikasi {

    public static void main(String[] args) {
        try (AnnotationConfigApplicationContext context =
                new AnnotationConfigApplicationContext(KonfigurasiDemo.class)) {

            AkunDao akunDao = context.getBean("akunDao", AkunDao.class);

            akunDao.tambahAkun();
        }
    }
}
```

```bash
mvn -q compile exec:java
```

```text title="Output"
class com.timposulabs.aopdemo.dao.AkunDao: MENGERJAKAN DATABASE: menambah akun
```

Belum ada AOP. Bagian dasar ini harus berjalan dulu.

## 4️⃣ Aspect

```java title="aspect/DemoLoggingAspect.java"
package com.timposulabs.aopdemo.aspect;

import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class DemoLoggingAspect {

    @Before("execution(public void tambahAkun())")
    public void sebelumTambahAkun() {
        System.out.println("\n=====>>> Menjalankan @Before pada method tambahAkun()");
    }
}
```

| Bagian | Arti |
| --- | --- |
| `@Aspect` | Class ini adalah aspect, kumpulan advice yang berkaitan |
| `@Component` | Agar `@ComponentScan` menemukannya. Aspect harus berupa bean Spring |
| `@Before(...)` | **Jenis advice**: jalankan sebelum method target |
| `execution(public void tambahAkun())` | **Pointcut**: method `public void` bernama `tambahAkun` tanpa parameter |
| Nama method advice | Bebas |

Isi method advice adalah kode Anda sendiri, misalnya logging, pemeriksaan keamanan, atau pencatatan lainnya. Pointcut dijelaskan lebih dalam pada [bab berikutnya](/spring/springframework/aop/pointcut-nama-dan-return-type).

## ▶️ Uji

Tambahkan satu pemanggilan lagi pada `Aplikasi`:

```java
akunDao.tambahAkun();
System.out.println("\nPanggil lagi:");
akunDao.tambahAkun();
```

```text title="Output"
=====>>> Menjalankan @Before pada method tambahAkun()
class com.timposulabs.aopdemo.dao.AkunDao: MENGERJAKAN DATABASE: menambah akun

Panggil lagi:

=====>>> Menjalankan @Before pada method tambahAkun()
class com.timposulabs.aopdemo.dao.AkunDao: MENGERJAKAN DATABASE: menambah akun
```

Aplikasi utama hanya memanggil `tambahAkun()`, tetapi di belakang layar aspect ikut berjalan **setiap kali** method itu dipanggil. Kode `AkunDao` tidak berubah sama sekali.

## 🪤 Mengapa Bisa Berhasil?

Saat Anda meminta bean `akunDao`, Spring tidak memberikan object `AkunDao` asli, melainkan **proxy** yang membungkusnya. Proxy menjalankan advice, lalu meneruskan panggilan ke object asli. Itu sebabnya `getClass()` di dalam method menampilkan `AkunDao`: kode itu berjalan di object **target**, bukan di proxy.

:::danger Tanpa @EnableAspectJAutoProxy
Pada percobaan, jika `@EnableAspectJAutoProxy` dihapus dari konfigurasi, program tetap berjalan **tanpa error**, tetapi advice **tidak pernah dijalankan**. Output hanya berisi baris dari `AkunDao`. Jika aspect Anda tampak diam, periksa anotasi ini lebih dulu.
:::
