---
sidebar_position: 8
title: 'Unit Test dengan Maven'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menjalankan unit test dengan Maven dan membaca hasilnya.
:::

Di sini kita fokus pada cara Maven menjalankan test. Cara menulis test dibahas pada seri [Java Unit Test](/java/java-unit-test).

## Surefire Plugin

Phase `test` dijalankan oleh **Maven Surefire Plugin**. Secara bawaan, class test di `src/test/java` dikenali dari namanya, misalnya `*Test`, `Test*`, `*Tests`, atau `*TestCase`.

Dependency JUnit sudah disiapkan archetype dengan scope `test`.

## Versi Surefire

Contoh pada materi ini diuji dengan Surefire **3.5.4**. Ubah versinya pada bagian `pluginManagement`.

```xml
<plugin>
  <artifactId>maven-surefire-plugin</artifactId>
  <version>3.5.4</version>
</plugin>
```

## Contoh

File `src/main/java/com/timposulabs/belajar/Kalkulator.java`:

```java
package com.timposulabs.belajar;

public class Kalkulator {
    public int tambah(int a, int b) {
        return a + b;
    }
}
```

File `src/test/java/com/timposulabs/belajar/KalkulatorTest.java`:

```java
package com.timposulabs.belajar;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class KalkulatorTest {
    @Test
    void tambahDuaAngka() {
        assertEquals(5, new Kalkulator().tambah(2, 3));
    }
}
```

Jalankan:

```bash
mvn clean test
```

Potongan hasilnya (waktu eksekusi akan berbeda):

```text
[INFO] Tests run: 2, Failures: 0, Errors: 0, Skipped: 0
[INFO] BUILD SUCCESS
```

Jumlahnya 2 karena `AppTest` bawaan archetype ikut dijalankan.

## Saat Test Gagal

Ubah nilai harapan menjadi `6`, lalu jalankan `mvn clean package`. Potongan hasilnya:

```text
[ERROR]   KalkulatorTest.tambahDuaAngka:10 expected: <6> but was: <5>
[ERROR] Tests run: 2, Failures: 1, Errors: 0, Skipped: 0
[INFO] BUILD FAILURE
```

Karena phase `test` berada **sebelum** `package`, file JAR **tidak dibuat**. Laporan lengkapnya ada di folder `target/surefire-reports`.

## Menjalankan Test Tertentu

```bash
mvn test -Dtest=KalkulatorTest
mvn test -Dtest=KalkulatorTest#tambahDuaAngka
```

:::tip
Di PowerShell, apit argumen `-D` dengan tanda kutip, misalnya `mvn test "-Dtest=KalkulatorTest#tambahDuaAngka"`.
:::

## Melewati Test

| Opsi | Compile kode test | Menjalankan test |
| --- | --- | --- |
| `-DskipTests` | Ya | Tidak |
| `-Dmaven.test.skip=true` | Tidak | Tidak |

```bash
mvn clean package -DskipTests
```

:::warning
Lewati test hanya untuk sementara, misalnya saat mencoba sesuatu secara lokal. Jangan menjadikannya kebiasaan agar build bisa lolos.
:::

## Latihan

1. Tambahkan method `bagi` beserta test untuk pembagian dengan nol.
2. Buat satu test gagal, lalu cari penyebabnya di `target/surefire-reports`.

## Ringkasan

Surefire menjalankan test pada phase `test`. Test yang gagal menghentikan build sebelum `package`.
