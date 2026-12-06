---
sidebar_position: 13
title: 'Distribution File'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menjelaskan cara membuat JAR yang menyertakan dependency.
:::

Secara default, maven mendukung pembuatan distribution file menggunakan lifecycle package. Hanya saja, hasil distribution file nya berupa file jar yang berisikan binary code dari project kita. Dependency lainnya tidak dimasukkan, sehingga tidak bisa langsung dijalankan.

## Assembly Plugin

Salah satu plugin yang bisa kita gunakan untuk membuat distribution file beserta dependency yang kita butuhkan adalah Assembly Plugin.

:::info
https://maven.apache.org/plugins/maven-assembly-plugin/usage.html
:::

Assembly Plugin dapat dipanggil langsung dengan `mvn package assembly:single`, atau **diikat ke phase `package`** agar berjalan otomatis. Pada materi ini kita memakai cara kedua.

## Menggunakan Assembly Plugin

Untuk melakukan konfigurasi, kita perlu mengedit file `pom.xml`.

### 1️⃣ Pasang Konfigurasi

Tambahkan bagian `<plugins>` di dalam `<build>`, sejajar dengan `<pluginManagement>`.

```xml
<build>
  <!-- pluginManagement yang sudah ada tetap di sini -->

  <plugins>
    <plugin>
      <groupId>org.apache.maven.plugins</groupId>
      <artifactId>maven-assembly-plugin</artifactId>
      <version>3.7.1</version>
      <configuration>
        <descriptorRefs>
          <descriptorRef>jar-with-dependencies</descriptorRef>
        </descriptorRefs>
      </configuration>
    </plugin>
  </plugins>
</build>
```

### 2️⃣ Tentukan Main Class dan Execution

Assembly Plugin tidak mengetahui main class project, jadi kita mendefinisikannya di dalam `<configuration>`. Bagian `<executions>` mengikat goal `single` ke phase `package`.

Berikut konfigurasi **lengkapnya**:

```xml
<build>
  <!-- pluginManagement yang sudah ada tetap di sini -->

  <plugins>
    <plugin>
      <groupId>org.apache.maven.plugins</groupId>
      <artifactId>maven-assembly-plugin</artifactId>
      <version>3.7.1</version>
      <configuration>
        <descriptorRefs>
          <descriptorRef>jar-with-dependencies</descriptorRef>
        </descriptorRefs>
        <archive>
          <manifest>
            <mainClass>com.timposulabs.belajar.App</mainClass>
          </manifest>
        </archive>
      </configuration>
      <executions>
        <execution>
          <id>buat-jar-lengkap</id>
          <phase>package</phase>
          <goals>
            <goal>single</goal>
          </goals>
        </execution>
      </executions>
    </plugin>
  </plugins>
</build>
```

### 3️⃣ Build Project

```bash
mvn clean package
```

:::caution
Karena goal `single` sudah diikat ke phase `package`, tidak perlu menambahkan `assembly:single` pada perintah.
:::

Di direktori `target/` akan terdapat dua file `*.jar`:

| File | Isi |
| --- | --- |
| `belajar-apache-maven-1.0-SNAPSHOT.jar` | Hanya kode project |
| `belajar-apache-maven-1.0-SNAPSHOT-jar-with-dependencies.jar` | Kode project beserta dependency runtime |

Jalankan versi lengkapnya:

```bash
java -jar target/belajar-apache-maven-1.0-SNAPSHOT-jar-with-dependencies.jar
```

## Alternatif: Shade Plugin

**Maven Shade Plugin** juga membuat JAR yang menyertakan dependency. Plugin ini memiliki kemampuan tambahan, seperti menggabungkan file resource dan mengganti nama package (*relocation*). Pelajari di [dokumentasi Shade Plugin](https://maven.apache.org/plugins/maven-shade-plugin/).

:::note Belum diuji
Build dengan Assembly Plugin dan Shade Plugin belum dapat diuji ulang saat materi diperbarui, karena sebagian komponennya tidak tersedia secara offline. Bentuk XML pada halaman ini sudah diperiksa, tetapi hasil build-nya belum.
:::

## Latihan

1. Build project dengan Assembly Plugin, lalu bandingkan ukuran kedua JAR.
2. Apa keuntungan mengikat goal ke phase?

## Ringkasan

JAR biasa tidak berisi dependency. Assembly atau Shade Plugin dapat membuat JAR yang menyertakannya.


## Baca Juga

* https://maven.apache.org/plugins/maven-assembly-plugin/usage.html
