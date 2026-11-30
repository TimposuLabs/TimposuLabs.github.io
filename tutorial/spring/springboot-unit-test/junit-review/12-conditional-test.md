---
sidebar_position: 12
title: 'Conditional Test'
---

Tidak semua test harus selalu dijalankan. Contohnya:

* Ada bug yang sudah diketahui tetapi belum diperbaiki.
* Test hanya relevan untuk sistem operasi atau versi Java tertentu.
* Test hanya boleh berjalan di environment tertentu, misalnya `dev`.

Mengapa tidak cukup dikomentari? Karena test yang dikomentari **hilang dari laporan** sehingga mudah terlupakan. Test yang dinonaktifkan dengan anotasi tetap muncul sebagai **skipped**.

## 📌 Anotasi yang Dibahas

| Anotasi | Test dijalankan jika |
| --- | --- |
| `@Disabled` | Tidak pernah (dinonaktifkan) |
| `@EnabledOnOs` / `@DisabledOnOs` | Sistem operasi cocok / tidak cocok |
| `@EnabledForJreRange` | Versi Java berada dalam rentang tertentu |
| `@EnabledIfEnvironmentVariable` | *Environment variable* cocok dengan regex |
| `@EnabledIfSystemProperty` | *System property* Java cocok dengan regex |

Anotasi tersebut dapat dipasang pada method maupun class.

## 1️⃣ Contoh Lengkap

```java
class KondisionalTest {

    @Test
    @Disabled("Menunggu perbaikan bug perhitungan diskon")
    void dinonaktifkan() {
    }

    @Test
    @EnabledOnOs(OS.WINDOWS)
    void hanyaWindows() {
    }

    @Test
    @EnabledOnOs({OS.LINUX, OS.MAC})
    void linuxAtauMac() {
    }

    @Test
    @DisabledOnOs(OS.WINDOWS)
    void selainWindows() {
    }

    @Test
    @EnabledForJreRange(min = JRE.JAVA_21)
    void minimalJava21() {
    }

    @Test
    @EnabledIfEnvironmentVariable(named = "APP_ENV", matches = "dev")
    void hanyaDiDev() {
    }

    @Test
    @EnabledIfSystemProperty(named = "app.mode", matches = "ci|staging")
    void hanyaDiCiAtauStaging() {
    }
}
```

:::info
Anotasi kondisi berada di package `org.junit.jupiter.api.condition`, sedangkan `@Disabled` di `org.junit.jupiter.api`. Isi method sengaja dikosongkan agar fokus pada kondisinya.
:::

:::tip
Selalu isi **alasan** pada `@Disabled`, lebih baik lagi disertai nomor tiket, agar tim tahu kapan test tersebut harus diaktifkan kembali.
:::

## 2️⃣ Menjalankan

```bash
mvn test -Dtest=KondisionalTest
```

Di Windows dengan Java 21 atau lebih baru, tanpa pengaturan tambahan, hasilnya:

```
Tests run: 7, Failures: 0, Errors: 0, Skipped: 5
```

Hanya `hanyaWindows` dan `minimalJava21` yang dijalankan. Di Linux atau macOS hasilnya berbeda.

## 3️⃣ Mengisi Environment Variable dan System Property

Linux, macOS, atau Git Bash:

```bash
APP_ENV=dev mvn test -Dtest=KondisionalTest -Dapp.mode=ci
```

Windows PowerShell:

```powershell
$env:APP_ENV = "dev"
mvn test "-Dtest=KondisionalTest" "-Dapp.mode=ci"
```

Sekarang `hanyaDiDev` dan `hanyaDiCiAtauStaging` ikut dijalankan, sehingga di Windows yang dilewati tinggal 3 test.

Di IntelliJ, buka **Edit Configurations** pada run configuration test:

* **Environment variables**: `APP_ENV=dev`
* **VM options**: `-Dapp.mode=ci`
