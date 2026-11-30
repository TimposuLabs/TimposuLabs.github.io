---
sidebar_position: 2
title: 'Project dan Dependency Testing'
---

## 💻 Prasyarat

* JDK 21 atau yang lebih baru.
* Maven 3.9.
* **Spring Boot 4** (contoh di seri ini sudah dicoba dengan versi **4.0.1**).

## 1️⃣ `pom.xml`

```xml
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>4.0.1</version>
    <relativePath/>
</parent>

<groupId>com.timposulabs</groupId>
<artifactId>toko-testing</artifactId>
<version>1.0-SNAPSHOT</version>

<properties>
    <java.version>21</java.version>
</properties>

<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-test</artifactId>
        <scope>test</scope>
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
```

## 2️⃣ Apa Isi `spring-boot-starter-test`?

Satu *starter* ini membawa banyak library testing sekaligus (*transitive dependency*), sehingga **JUnit tidak perlu ditambahkan sendiri**. Periksa dengan:

```bash
mvn dependency:tree
```

Pada Spring Boot 4.0.1, beberapa di antaranya:

| Library | Versi | Kegunaan |
| --- | --- | --- |
| JUnit Jupiter | 6.0.1 | Framework test, termasuk parameterized test |
| Mockito | 5.20.0 | Membuat *mock* dan *stub* |
| AssertJ | 3.27.6 | Assertion dengan gaya berantai |
| Hamcrest | 3.0 | *Matcher* untuk assertion |
| JsonPath | 2.10.0 | Membaca bagian tertentu dari JSON |
| Spring Test | 7.0.2 | Dukungan testing dari Spring Framework |

Di IntelliJ, daftar yang sama bisa dilihat lewat panel **Maven → Dependencies**.

:::info
**JUnit 5 atau 6?** Spring Boot 3 memakai JUnit 5, sedangkan Spring Boot 4 memakai JUnit 6. Anotasi dan assertion yang dipelajari pada seri [JUnit Review](/spring/springboot-unit-test/junit-review/membuat-project) dan [TDD](/spring/springboot-unit-test/test-driven-development/pengenalan-tdd) tetap dapat dipakai. Contoh pada kedua seri tersebut sudah dicoba dengan JUnit 5.13.4 dan 6.0.1.
:::

## 3️⃣ Kode Aplikasi

Semua class berikut berada di `src/main/java/com/timposulabs/toko`.

`Pelanggan.java`, sebuah class Java biasa tanpa anotasi Spring:

```java
package com.timposulabs.toko;

import java.util.ArrayList;
import java.util.List;

public class Pelanggan {

    private String nama;
    private String email;
    private final List<Integer> belanja = new ArrayList<>();

    public String getNama() {
        return nama;
    }

    public void setNama(String nama) {
        this.nama = nama;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public List<Integer> getBelanja() {
        return belanja;
    }
}
```

`LayananBelanja.java`:

```java
package com.timposulabs.toko;

import java.util.List;
import org.springframework.stereotype.Component;

@Component
public class LayananBelanja {

    public int hitungTotal(List<Integer> belanja) {
        return belanja.stream().mapToInt(Integer::intValue).sum();
    }

    public double hitungRataRata(List<Integer> belanja) {
        return belanja.stream().mapToInt(Integer::intValue).average().orElse(0);
    }

    public boolean lebihBesar(int pertama, int kedua) {
        return pertama > kedua;
    }

    public Object cekNull(Object objek) {
        return objek;
    }
}
```

`TokoApplication.java`. Bean `Pelanggan` didaftarkan secara manual dengan scope **prototype**, yang dibahas pada materi [Prototype Bean](/spring/springboot-unit-test/spring-boot-testing-support/prototype-bean):

```java
package com.timposulabs.toko;

import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Scope;

@SpringBootApplication
public class TokoApplication {

    public static void main(String[] args) {
        SpringApplication.run(TokoApplication.class, args);
    }

    @Bean
    @Scope(ConfigurableBeanFactory.SCOPE_PROTOTYPE)
    Pelanggan pelanggan() {
        return new Pelanggan();
    }
}
```

`src/main/resources/application.properties`:

```properties
info.app.name=Aplikasi Toko
info.app.version=1.0.0
toko.nama=TimposuMart
```

:::note
Saat menjalankan test dengan JDK yang baru, Mockito dapat menampilkan peringatan `Mockito is currently self-attaching`. Pada contoh di seri ini peringatan tersebut tidak membuat test gagal. Cara menghilangkannya ada di dokumentasi Mockito.
:::
