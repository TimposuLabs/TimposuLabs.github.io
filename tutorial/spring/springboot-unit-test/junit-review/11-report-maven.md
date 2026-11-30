---
sidebar_position: 11
title: 'Laporan Test dan Coverage dengan Maven'
---

Laporan juga bisa dibuat **tanpa IDE**, sehingga cocok untuk pipeline CI/CD. Kita akan memakai:

* **Maven Surefire Report**: laporan hasil test dalam HTML.
* **JaCoCo** (*Java Code Coverage*): laporan code coverage.

Pastikan Maven bisa dijalankan dari terminal:

```bash
mvn -version
```

## 1️⃣ Laporan Hasil Test

Tambahkan `maven-site-plugin` di bagian `<build>`, di samping `maven-surefire-plugin`:

```xml
<plugin>
    <groupId>org.apache.maven.plugins</groupId>
    <artifactId>maven-site-plugin</artifactId>
    <version>3.21.0</version>
</plugin>
```

Lalu tambahkan bagian `<reporting>`, sejajar dengan `<build>`:

```xml
<reporting>
    <plugins>
        <plugin>
            <groupId>org.apache.maven.plugins</groupId>
            <artifactId>maven-surefire-report-plugin</artifactId>
            <version>3.5.4</version>
        </plugin>
    </plugins>
</reporting>
```

Jalankan:

```bash
mvn clean test site
```

Buka file `target/site/surefire.html` di browser. `maven-site-plugin` ikut menyediakan CSS dan gambar pendukung laporan.

:::tip
Jika hanya ingin menampilkan test yang gagal, tambahkan konfigurasi berikut pada `maven-surefire-report-plugin`:

```xml
<configuration>
    <showSuccess>false</showSuccess>
</configuration>
```
:::

## 2️⃣ Laporan Code Coverage dengan JaCoCo

Tambahkan plugin berikut di bagian `<build><plugins>`:

```xml
<plugin>
    <groupId>org.jacoco</groupId>
    <artifactId>jacoco-maven-plugin</artifactId>
    <version>0.8.14</version>
    <executions>
        <execution>
            <id>jacoco-prepare</id>
            <goals>
                <goal>prepare-agent</goal>
            </goals>
        </execution>
        <execution>
            <id>jacoco-report</id>
            <phase>test</phase>
            <goals>
                <goal>report</goal>
            </goals>
        </execution>
    </executions>
</plugin>
```

* `prepare-agent`: memasang *agent* JaCoCo yang mencatat kode mana saja yang dijalankan.
* `report`: membuat laporan. Pada konfigurasi ini dikaitkan dengan fase `test`.

Jalankan:

```bash
mvn clean test
```

Buka `target/site/jacoco/index.html`, lalu klik package dan class untuk melihat baris yang tercakup (hijau) dan yang belum (merah).

## ❗ Jika Ada Test yang Gagal

Secara default build langsung berhenti ketika ada test gagal, sehingga **laporan JaCoCo tidak dibuat**. Jika laporan tetap dibutuhkan, jalankan:

```bash
mvn clean test -Dmaven.test.failure.ignore=true
```

:::warning
Dengan opsi ini hasil build menjadi `BUILD SUCCESS` walaupun ada test yang gagal. Jangan memakainya sebagai satu-satunya penentu lulus atau tidaknya pipeline.
:::
