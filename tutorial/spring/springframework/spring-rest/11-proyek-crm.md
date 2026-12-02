---
sidebar_position: 11
title: 'Proyek CRM: Persiapan dan Tinjauan Kode'
---

Mulai bab ini kita membangun REST API untuk **CRM** (*Customer Relationship Management*) dengan dukungan CRUD penuh ke database, sesuai [desain API](/spring/springframework/spring-rest/desain-api) pada bab sebelumnya.

## 🏗️ Arsitektur

```
Klien REST ──► CustomerRestController ──► CustomerService ──► CustomerDAO ──► MySQL
                    (BARU)                  (sudah ada)        (sudah ada)
```

Lapisan **service**, **DAO**, dan **entity** sama dengan proyek CRM berbasis Spring MVC. Pada kursus, kode ini sudah tersedia di project awal. Di sini kita menuliskannya lagi pada bab ini, tetapi polanya sudah Anda kenal dari [proyek Spring MVC dan Hibernate](/spring/springframework/proyek-spring-hibernate). Yang **baru** hanya sisi depannya: **REST controller**.

## 🗺️ Tahapan Pengembangan

1. Mengambil daftar customer (`GET`).
2. Mengambil satu customer (`GET` dengan ID).
3. Menangani exception.
4. Menambah customer (`POST`).
5. Mengubah customer (`PUT`).
6. Menghapus customer (`DELETE`).

Bab ini menyiapkan fondasinya: project, konfigurasi, database, entity, DAO, dan service.

## 📁 Struktur Project

Pada kursus, project awal diunduh dan diimpor ke Eclipse. Di sini kita membuatnya sendiri dengan struktur berikut:

```text
crm-rest/
├── pom.xml
├── sql/customer-tracker.sql
└── src/main/
    ├── java/com/timposulabs/crmrest/
    │   ├── config/      CrmAppConfig, WebAppInitializer
    │   ├── entity/      Customer
    │   ├── dao/         CustomerDAO, CustomerDAOImpl
    │   ├── service/     CustomerService, CustomerServiceImpl
    │   └── rest/        (controller REST, dibuat mulai bab 12)
    ├── resources/       persistence-mysql.properties
    └── webapp/          index.jsp
```

## 1️⃣ pom.xml

```xml title="pom.xml"
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.timposulabs</groupId>
    <artifactId>crm-rest</artifactId>
    <version>1.0-SNAPSHOT</version>
    <packaging>war</packaging>

    <properties>
        <maven.compiler.release>21</maven.compiler.release>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.springframework</groupId>
            <artifactId>spring-webmvc</artifactId>
            <version>7.1.0</version>
        </dependency>
        <dependency>
            <groupId>org.springframework</groupId>
            <artifactId>spring-orm</artifactId>
            <version>7.1.0</version>
        </dependency>
        <dependency>
            <groupId>org.hibernate.orm</groupId>
            <artifactId>hibernate-core</artifactId>
            <version>7.4.17.Final</version>
        </dependency>
        <dependency>
            <groupId>com.zaxxer</groupId>
            <artifactId>HikariCP</artifactId>
            <version>7.1.0</version>
        </dependency>
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <version>26.10.0</version>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>tools.jackson.core</groupId>
            <artifactId>jackson-databind</artifactId>
            <version>3.3.0</version>
        </dependency>
        <dependency>
            <groupId>jakarta.servlet</groupId>
            <artifactId>jakarta.servlet-api</artifactId>
            <version>6.1.0</version>
            <scope>provided</scope>
        </dependency>
    </dependencies>

    <build>
        <finalName>crm-rest</finalName>
        <plugins>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-compiler-plugin</artifactId>
                <version>3.16.0</version>
                <configuration>
                    <parameters>true</parameters>
                </configuration>
            </plugin>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-war-plugin</artifactId>
                <version>3.5.1</version>
            </plugin>
            <plugin>
                <groupId>org.eclipse.jetty.ee11</groupId>
                <artifactId>jetty-ee11-maven-plugin</artifactId>
                <version>12.1.15</version>
            </plugin>
        </plugins>
    </build>
</project>
```

| Dependency | Fungsi |
| --- | --- |
| `spring-webmvc` | Spring MVC, dasar dari REST |
| `spring-orm` dan `hibernate-core` | Hibernate lewat Spring. Transaksi sudah ikut terbawa |
| `HikariCP` | Connection pool |
| `mysql-connector-j` | Driver MySQL |
| `jackson-databind` | Konversi POJO dan JSON |
| `jakarta.servlet-api` | Dibutuhkan servlet initializer, `provided` |

Pada kursus ada tiga hal yang berbeda: **c3p0** (kini HikariCP), dependency **JCL** yang kata kursusnya sisa dan boleh dihapus, dan dependency **JAXB** untuk Java 9 ke atas (tidak diperlukan pada seri ini). Dependency JSP API juga tidak dibutuhkan, karena kita tidak memakai Eclipse.

## 2️⃣ Konfigurasi Java

```java title="config/CrmAppConfig.java"
package com.timposulabs.crmrest.config;

import com.zaxxer.hikari.HikariDataSource;
import java.util.Properties;
import javax.sql.DataSource;
import org.hibernate.SessionFactory;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;
import org.springframework.core.env.Environment;
import org.springframework.orm.jpa.hibernate.HibernateTransactionManager;
import org.springframework.orm.jpa.hibernate.LocalSessionFactoryBean;
import org.springframework.transaction.annotation.EnableTransactionManagement;
import org.springframework.web.servlet.config.annotation.EnableWebMvc;
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
@EnableWebMvc
@EnableTransactionManagement
@ComponentScan("com.timposulabs.crmrest")
@PropertySource("classpath:persistence-mysql.properties")
public class CrmAppConfig implements WebMvcConfigurer {

    // halaman awal (index.jsp) hanya untuk kemudahan
    @Override
    public void addViewControllers(ViewControllerRegistry registry) {
        registry.addViewController("/").setViewName("forward:/index.jsp");
    }

    @Bean(destroyMethod = "close")
    public DataSource myDataSource(Environment env) {
        HikariDataSource dataSource = new HikariDataSource();
        dataSource.setJdbcUrl(env.getRequiredProperty("jdbc.url"));
        dataSource.setUsername(env.getRequiredProperty("jdbc.user"));
        dataSource.setPassword(env.getRequiredProperty("DB_PASSWORD"));
        dataSource.setMaximumPoolSize(env.getRequiredProperty("pool.maximumPoolSize", Integer.class));
        return dataSource;
    }

    @Bean
    public LocalSessionFactoryBean sessionFactory(DataSource myDataSource) {
        Properties properti = new Properties();
        properti.setProperty("hibernate.show_sql", "true");

        LocalSessionFactoryBean factory = new LocalSessionFactoryBean();
        factory.setDataSource(myDataSource);
        factory.setPackagesToScan("com.timposulabs.crmrest.entity");
        factory.setHibernateProperties(properti);
        return factory;
    }

    @Bean
    public HibernateTransactionManager myTransactionManager(SessionFactory sessionFactory) {
        return new HibernateTransactionManager(sessionFactory);
    }
}
```

Anotasinya sudah familier: `@EnableWebMvc`, `@EnableTransactionManagement` (karena Hibernate memakai transaksi), `@ComponentScan`, dan `@PropertySource` untuk berkas properti database. **Tidak ada view resolver**, karena ini REST. `WebAppInitializer` sama seperti pada [bab REST controller pertama](/spring/springframework/spring-rest/rest-controller-pertama), dengan `CrmAppConfig` sebagai konfigurasi servlet:

```java title="config/WebAppInitializer.java"
package com.timposulabs.crmrest.config;

import org.springframework.web.servlet.support.AbstractAnnotationConfigDispatcherServletInitializer;

public class WebAppInitializer extends AbstractAnnotationConfigDispatcherServletInitializer {

    @Override
    protected Class<?>[] getRootConfigClasses() {
        return null;
    }

    @Override
    protected Class<?>[] getServletConfigClasses() {
        return new Class<?>[] {CrmAppConfig.class};
    }

    @Override
    protected String[] getServletMappings() {
        return new String[] {"/"};
    }
}
```

## 3️⃣ Koneksi Database

```properties title="src/main/resources/persistence-mysql.properties"
#
# Koneksi database. Password dibaca dari environment variable DB_PASSWORD
#
jdbc.url=jdbc:mysql://localhost:3306/web_customer_tracker
jdbc.user=latihan

#
# Connection pool
#
pool.maximumPoolSize=5
```

Sesuaikan URL, user, dan password dengan lingkungan Anda. Password tidak ditulis di berkas, tetapi dibaca dari **environment variable** `DB_PASSWORD`, seperti pada seri sebelumnya.

## 4️⃣ Tabel Customer

Skripnya sama dengan proyek CRM sebelumnya. Jalankan dengan MySQL Workbench atau klien `mysql`:

```sql title="sql/customer-tracker.sql"
CREATE DATABASE IF NOT EXISTS web_customer_tracker CHARACTER SET utf8mb4;
GRANT ALL PRIVILEGES ON web_customer_tracker.* TO 'latihan'@'localhost';

USE web_customer_tracker;

DROP TABLE IF EXISTS customer;

CREATE TABLE customer (
    id INT NOT NULL AUTO_INCREMENT,
    first_name VARCHAR(45) DEFAULT NULL,
    last_name VARCHAR(45) DEFAULT NULL,
    email VARCHAR(45) DEFAULT NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4;

INSERT INTO customer (first_name, last_name, email) VALUES
('David', 'Adams', 'david@timposulabs.com'),
('John', 'Doe', 'john@timposulabs.com'),
('Ajay', 'Rao', 'ajay@timposulabs.com'),
('Mary', 'Public', 'mary@timposulabs.com'),
('Maxwell', 'Dixon', 'max@timposulabs.com');
```

Hasilnya lima customer. Skrip ini boleh dijalankan ulang kapan saja untuk **mengembalikan data awal** (`DROP TABLE` lalu isi ulang), berguna setelah Anda mencoba mengubah dan menghapus data pada bab-bab berikut.

| id | first_name | last_name | email |
| --- | --- | --- | --- |
| 1 | David | Adams | david@timposulabs.com |
| 2 | John | Doe | john@timposulabs.com |
| 3 | Ajay | Rao | ajay@timposulabs.com |
| 4 | Mary | Public | mary@timposulabs.com |
| 5 | Maxwell | Dixon | max@timposulabs.com |

## 5️⃣ Entity

Class Java yang dipetakan ke tabel `customer`:

```java title="entity/Customer.java"
package com.timposulabs.crmrest.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "customer")
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @Column(name = "first_name")
    private String firstName;

    @Column(name = "last_name")
    private String lastName;

    @Column(name = "email")
    private String email;

    public Customer() {
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    @Override
    public String toString() {
        return "Customer [id=" + id + ", firstName=" + firstName + ", lastName=" + lastName + ", email=" + email + "]";
    }
}
```

:::info Beda dari kursus: `Integer id`
Pada kursus, `id` bertipe `int` dan "ID nol" menandakan customer baru. Di sini `id` bertipe **`Integer`**, sehingga customer baru ditandai dengan `id` **`null`**. Alasannya ada pada DAO di bawah.
:::

## 6️⃣ DAO

```java title="dao/CustomerDAO.java"
package com.timposulabs.crmrest.dao;

import com.timposulabs.crmrest.entity.Customer;
import java.util.List;

public interface CustomerDAO {

    List<Customer> getCustomers();

    void saveCustomer(Customer theCustomer);

    Customer getCustomer(int theId);

    void deleteCustomer(int theId);
}
```

```java title="dao/CustomerDAOImpl.java"
package com.timposulabs.crmrest.dao;

import com.timposulabs.crmrest.entity.Customer;
import java.util.List;
import org.hibernate.SessionFactory;
import org.springframework.stereotype.Repository;

@Repository
public class CustomerDAOImpl implements CustomerDAO {

    private final SessionFactory sessionFactory;

    public CustomerDAOImpl(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }

    @Override
    public List<Customer> getCustomers() {
        return sessionFactory.getCurrentSession()
                .createSelectionQuery("from Customer order by lastName", Customer.class)
                .getResultList();
    }

    @Override
    public void saveCustomer(Customer theCustomer) {
        var session = sessionFactory.getCurrentSession();
        if (theCustomer.getId() == null) {
            session.persist(theCustomer);   // insert: id terisi otomatis
        } else {
            session.merge(theCustomer);     // update
        }
    }

    @Override
    public Customer getCustomer(int theId) {
        return sessionFactory.getCurrentSession().find(Customer.class, theId);
    }

    @Override
    public void deleteCustomer(int theId) {
        var session = sessionFactory.getCurrentSession();
        Customer customer = session.find(Customer.class, theId);
        if (customer != null) {
            session.remove(customer);
        }
    }
}
```

Empat operasi: daftar, simpan, ambil satu, dan hapus.

### Mengapa `saveCustomer` Berbeda dari Kursus

Pada kursus, DAO memakai `session.saveOrUpdate(customer)`: jika `id` kosong atau nol, lakukan *insert*, jika tidak, *update*. Bagian ini penting untuk bab `POST` dan `PUT`.

**`saveOrUpdate` sudah dihapus pada Hibernate 7**, sehingga kita menuliskan keputusan itu sendiri:

| Kondisi | Method | Hasil |
| --- | --- | --- |
| `id == null` | `persist` | *Insert*. `id` baru terisi otomatis pada objek yang sama |
| `id` ada | `merge` | *Update* data dengan `id` tersebut |

## 7️⃣ Service

Service hanya meneruskan panggilan ke DAO, di dalam transaksi:

```java title="service/CustomerService.java"
package com.timposulabs.crmrest.service;

import com.timposulabs.crmrest.entity.Customer;
import java.util.List;

public interface CustomerService {

    List<Customer> getCustomers();

    void saveCustomer(Customer theCustomer);

    Customer getCustomer(int theId);

    void deleteCustomer(int theId);
}
```

```java title="service/CustomerServiceImpl.java"
package com.timposulabs.crmrest.service;

import com.timposulabs.crmrest.dao.CustomerDAO;
import com.timposulabs.crmrest.entity.Customer;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CustomerServiceImpl implements CustomerService {

    private final CustomerDAO customerDAO;

    public CustomerServiceImpl(CustomerDAO customerDAO) {
        this.customerDAO = customerDAO;
    }

    @Override
    @Transactional
    public List<Customer> getCustomers() {
        return customerDAO.getCustomers();
    }

    @Override
    @Transactional
    public void saveCustomer(Customer theCustomer) {
        customerDAO.saveCustomer(theCustomer);
    }

    @Override
    @Transactional
    public Customer getCustomer(int theId) {
        return customerDAO.getCustomer(theId);
    }

    @Override
    @Transactional
    public void deleteCustomer(int theId) {
        customerDAO.deleteCustomer(theId);
    }
}
```

## 8️⃣ Halaman Awal

```html title="src/main/webapp/index.jsp"
<!DOCTYPE html>
<html>
<body>
<h2>Spring CRM REST</h2>
<hr>
<a href="${pageContext.request.contextPath}/api/customers">Get all customers</a>
</body>
</html>
```

Halaman ini hanya kemudahan. Kalau halaman ini tampil, berarti Spring, koneksi database, dan konfigurasi sudah hidup dengan benar.

## ▶️ Menjalankan

Setel password pada terminal yang sama, lalu jalankan:

```bash
export DB_PASSWORD='password-anda'     # PowerShell: $env:DB_PASSWORD = 'password-anda'
mvn jetty:run
```

Buka `http://localhost:8080/`. Jika halaman **Spring CRM REST** tampil, semuanya beres.

Jika tidak, lihat **stack trace** pada konsol. Penyebab paling umum adalah konfigurasi database: periksa URL, user, dan password pada `persistence-mysql.properties` serta variabel `DB_PASSWORD`.

## ✅ Ringkasan

* Proyek CRM memakai ulang **entity, DAO, dan service**. Yang baru: REST controller.
* Konfigurasi sama dengan Spring MVC, tetapi **tanpa view resolver**.
* Kursus memakai `saveOrUpdate`. Hibernate 7 menghapusnya, jadi `saveCustomer` memakai `persist` (id `null`) dan `merge` (id ada).
* Skrip SQL bisa dijalankan ulang untuk mengembalikan data awal.

Bab berikutnya menulis REST controller pertama untuk customer.
