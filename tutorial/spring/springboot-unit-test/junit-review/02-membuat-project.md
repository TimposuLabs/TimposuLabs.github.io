---
sidebar_position: 2
title: 'Membuat Project dan Test Pertama'
---

Kita akan membuat project Maven sederhana bernama `belajar-testing`. Alurnya:

1. Menambahkan dependency JUnit.
2. Membuat class yang akan diuji.
3. Membuat package dan class test.
4. Menjalankan test.

## 1️⃣ Dependency JUnit

Tambahkan pada `pom.xml`:

```xml
<properties>
    <maven.compiler.release>21</maven.compiler.release>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
</properties>

<dependencies>
    <dependency>
        <groupId>org.junit.jupiter</groupId>
        <artifactId>junit-jupiter</artifactId>
        <version>5.13.4</version>
        <scope>test</scope>
    </dependency>
</dependencies>

<build>
    <plugins>
        <plugin>
            <groupId>org.apache.maven.plugins</groupId>
            <artifactId>maven-surefire-plugin</artifactId>
            <version>3.5.4</version>
        </plugin>
    </plugins>
</build>
```

* `<scope>test</scope>`: dependency hanya dipakai saat testing dan tidak ikut dalam aplikasi.
* `maven-surefire-plugin`: plugin yang menjalankan test. Tentukan versinya, karena versi bawaan Maven yang lama bisa tidak mengenali test JUnit Jupiter.

:::info
Contoh di seri ini sudah dicoba dengan JUnit **5.13.4** dan **6.0.1**. Versi yang lebih baru mungkin sudah tersedia. Pada project Spring Boot, dependency testing cukup ditambahkan lewat *starter test*, dan versinya diatur oleh Spring Boot.
:::

## 2️⃣ Class yang Akan Diuji

Buat `src/main/java/com/timposulabs/testing/TokoUtils.java`. Method lain akan ditambahkan pada materi berikutnya.

```java
package com.timposulabs.testing;

public class TokoUtils {

    public int hitungTotal(int harga, int jumlah) {
        return harga * jumlah;
    }
}
```

## 3️⃣ Class Test

Sesuai konvensi, class test diletakkan di `src/test/java` dengan **package yang sama** dengan class yang diuji:

```
src
├── main/java/com/timposulabs/testing/TokoUtils.java
└── test/java/com/timposulabs/testing/TokoUtilsTest.java
```

Ini bukan kewajiban, tetapi memudahkan pencarian test dan membuat test dapat mengakses member *package-private* maupun *protected*.

```java
package com.timposulabs.testing;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class TokoUtilsTest {

    @Test
    void hitungTotal() {
        // Setup (siapkan)
        TokoUtils toko = new TokoUtils();

        // Execute (jalankan)
        int hasil = toko.hitungTotal(5000, 3);

        // Assert (periksa)
        assertEquals(15000, hasil, "5000 x 3 harus 15000");
    }
}
```

* `@Test` menandai method sebagai test. Nama method-nya bebas.
* Class dan method test **tidak harus `public`**.
* Setiap test umumnya terdiri dari tiga tahap: **Setup → Execute → Assert**. Pola ini juga dikenal sebagai *Arrange-Act-Assert*.

## 4️⃣ Menjalankan Test

Klik tombol ▶️ di samping class atau method pada IDE, atau jalankan lewat terminal:

```bash
mvn clean test
```

Untuk menjalankan satu class atau satu method saja:

```bash
mvn test -Dtest=TokoUtilsTest
mvn test -Dtest=TokoUtilsTest#hitungTotal
```

:::tip
**Pastikan test bisa gagal.** Ubah sementara isi method menjadi `return harga + jumlah;`, lalu jalankan test. Hasilnya harus merah. Setelah itu kembalikan kodenya. Test yang tidak pernah bisa gagal tidak membuktikan apa pun.
:::
