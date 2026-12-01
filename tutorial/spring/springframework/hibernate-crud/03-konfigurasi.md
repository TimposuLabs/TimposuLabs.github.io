---
sidebar_position: 3
title: 'Konfigurasi Hibernate'
---

## 📄 hibernate.cfg.xml

Letakkan di `src/main/resources/`:

```xml title="hibernate.cfg.xml"
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE hibernate-configuration PUBLIC
    "-//Hibernate/Hibernate Configuration DTD 3.0//EN"
    "http://www.hibernate.org/dtd/hibernate-configuration-3.0.dtd">
<hibernate-configuration>
    <session-factory>
        <property name="jakarta.persistence.jdbc.url">jdbc:mysql://localhost:3306/pelatihan</property>
        <property name="jakarta.persistence.jdbc.user">latihan</property>

        <property name="hibernate.show_sql">true</property>
    </session-factory>
</hibernate-configuration>
```

| Property | Fungsi |
| --- | --- |
| `jakarta.persistence.jdbc.url` | Alamat database |
| `jakarta.persistence.jdbc.user` | User database |
| `hibernate.show_sql` | Menampilkan SQL yang dijalankan, berguna saat belajar |

**Password tidak ada di file ini.** Dialect juga tidak ditulis. Pada percobaan, Hibernate mengenali MySQL dari koneksinya.

## 🏭 Dua Objek Utama

| Objek | Sifat | Fungsi |
| --- | --- | --- |
| **`SessionFactory`** | Berat. Buat **sekali** untuk satu database, aman dipakai bersama | Membuat `Session` |
| **`Session`** | Ringan dan berumur pendek. **Jangan** dipakai bersama antar-thread | Menyimpan dan mengambil data |

## 🔧 Class Pembantu

```java title="HibernateUtil.java"
package com.timposulabs.hibernate;

import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;

public class HibernateUtil {

    public static SessionFactory buatSessionFactory() {
        return new Configuration()
                .configure()
                .setProperty("jakarta.persistence.jdbc.password", System.getenv("DB_PASSWORD"))
                .buildSessionFactory();
    }
}
```

`configure()` tanpa argumen membaca `hibernate.cfg.xml` dari classpath.

```java title="Aplikasi.java"
package com.timposulabs.hibernate;

import org.hibernate.SessionFactory;

public class Aplikasi {

    public static void main(String[] args) {
        try (SessionFactory factory = HibernateUtil.buatSessionFactory()) {
            System.out.println("SessionFactory siap");
        }
    }
}
```

```bash
mvn -q compile exec:java
```

```text title="Output"
SessionFactory siap
```

Selain baris tersebut, Hibernate mencetak **log** informasi. Output di seri ini hanya menampilkan baris dari program dan SQL.

:::warning
Tanpa pengaturan tambahan, Hibernate memakai **connection pool bawaan yang sederhana**. Untuk produksi, gunakan connection pool yang memang dirancang untuk itu.
:::
