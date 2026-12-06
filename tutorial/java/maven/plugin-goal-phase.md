---
sidebar_position: 6
title: 'Plugin, Goal, dan Phase'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu membedakan plugin, goal, dan phase, serta mengikat goal ke sebuah phase.
:::

## Tiga Istilah

| Istilah | Arti | Contoh |
| --- | --- | --- |
| **Plugin** | Komponen yang berisi satu atau beberapa goal | `maven-compiler-plugin` |
| **Goal** | Satu tugas milik plugin | `compiler:compile` |
| **Phase** | Tahap di dalam [lifecycle](./05-maven-lifecycle.md) | `compile` |

Phase sendiri tidak melakukan pekerjaan. Pekerjaannya dilakukan oleh **goal yang diikat** pada phase tersebut.

## Membaca Log Maven

Setiap goal yang dijalankan muncul di log dengan bentuk berikut.

```text
[INFO] --- compiler:3.13.0:testCompile (default-testCompile) @ belajar-apache-maven ---
```

| Bagian | Arti |
| --- | --- |
| `compiler` | Nama plugin |
| `3.13.0` | Versi plugin |
| `testCompile` | Goal |
| `default-testCompile` | ID *execution* |
| `belajar-apache-maven` | Module yang sedang di-build |

## Goal Bawaan untuk Packaging `jar`

| Phase | Goal |
| --- | --- |
| `process-resources` | `resources:resources` |
| `compile` | `compiler:compile` |
| `process-test-resources` | `resources:testResources` |
| `test-compile` | `compiler:testCompile` |
| `test` | `surefire:test` |
| `package` | `jar:jar` |
| `install` | `install:install` |
| `deploy` | `deploy:deploy` |

## Menjalankan Phase atau Goal

```bash
mvn package                     # menjalankan phase beserta semua phase sebelumnya
mvn dependency:tree             # menjalankan satu goal secara langsung
mvn clean package               # beberapa perintah, dijalankan berurutan
```

## Mengikat Goal ke Phase

Agar goal sebuah plugin berjalan otomatis, gunakan `<execution>`. Contoh nyata dipakai pada [Distribution File](./09-distribution-file.md).

```xml
<build>
  <plugins>
    <plugin>
      <groupId>org.apache.maven.plugins</groupId>
      <artifactId>nama-plugin</artifactId>
      <version>versi-plugin</version>
      <executions>
        <execution>
          <id>nama-bebas</id>
          <phase>package</phase>
          <goals>
            <goal>nama-goal</goal>
          </goals>
        </execution>
      </executions>
    </plugin>
  </plugins>
</build>
```

`nama-plugin`, `versi-plugin`, dan `nama-goal` hanyalah contoh pengisi.

## `plugins` vs `pluginManagement`

| Bagian | Fungsi |
| --- | --- |
| `<plugins>` | Memakai dan mengonfigurasi plugin pada project |
| `<pluginManagement>` | Menetapkan versi dan konfigurasi untuk plugin **jika** dipakai |

`<pluginManagement>` saja tidak menambahkan plugin baru ke build. Pada POM hasil archetype, bagian ini mengunci versi plugin yang sudah terikat secara bawaan.

## Latihan

1. Jalankan `mvn clean package`, lalu catat semua goal yang muncul di log.
2. Phase mana yang menjalankan unit test?

## Ringkasan

Plugin menyediakan goal, dan goal diikat ke phase. Menjalankan phase akan menjalankan semua goal pada phase tersebut dan phase sebelumnya.
