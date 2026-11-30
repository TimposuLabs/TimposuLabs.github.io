---
sidebar_position: 2
title: 'Dependency, Entity, dan Konfigurasi H2'
---

## 1️⃣ Tambahkan Dependency

Tambahkan ke `pom.xml` project `toko-testing`:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>
<dependency>
    <groupId>com.h2database</groupId>
    <artifactId>h2</artifactId>
    <scope>runtime</scope>
</dependency>
```

Versinya diatur oleh Spring Boot.

## 2️⃣ Entity `Anggota`

Buat `Anggota.java` di `src/main/java/com/timposulabs/toko`:

```java
package com.timposulabs.toko;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "anggota")
public class Anggota {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false)
    private String nama;

    @Column(nullable = false, unique = true)
    private String email;

    protected Anggota() {
    }

    public Anggota(String nama, String email) {
        this.nama = nama;
        this.email = email;
    }

    public Integer getId() {
        return id;
    }

    public String getNama() {
        return nama;
    }

    public String getEmail() {
        return email;
    }
}
```

Constructor tanpa parameter wajib ada untuk JPA. Penjelasan lengkap tentang entity ada pada seri [Spring Boot JPA/Hibernate](/spring/springboot/springboot-jpa-hibernate/mapping-entity).

## 3️⃣ Konfigurasi Khusus Test

Buat file `src/test/resources/application-integrasi.properties`:

```properties
spring.datasource.url=jdbc:h2:mem:toko-test
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.show-sql=true
```

| Property | Fungsi |
| --- | --- |
| `spring.datasource.url` | Memakai H2 **di memori** (`mem`) dengan nama `toko-test` |
| `ddl-auto=create-drop` | Tabel dibuat saat context dimulai, dan dihapus saat context ditutup |
| `spring.jpa.show-sql` | Menampilkan SQL yang dijalankan Hibernate |

File ini akan dimuat oleh class test dengan:

```java
@TestPropertySource(locations = "classpath:application-integrasi.properties")
```

Nilai di dalamnya **ditambahkan** di atas `application.properties` utama, dengan prioritas lebih tinggi. Karena namanya berbeda, file utama tidak tertutupi (lihat jebakan pada materi [Membaca Properties](/spring/springboot-unit-test/spring-boot-testing-support/properties-dan-bean)).

:::info
**Mengapa tidak perlu username dan password?** Jika dependency database *embedded* seperti H2 tersedia dan tidak ada koneksi lain yang dikonfigurasi, Spring Boot dapat **mengonfigurasi koneksinya secara otomatis**.
:::

:::warning
`create-drop` **menghapus tabel**. Gunakan hanya untuk database khusus testing, jangan pernah untuk database yang datanya penting.
:::

:::note
Tutorial lama mungkin memakai property `spring.datasource.initialization-mode`. Property tersebut sudah tidak digunakan pada Spring Boot versi baru. Pengaturan untuk menjalankan script SQL saat aplikasi dimulai sekarang berada pada `spring.sql.init.*`. Contoh di seri ini tidak memerlukannya.
:::
