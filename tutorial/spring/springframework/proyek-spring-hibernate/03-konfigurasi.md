---
sidebar_position: 3
title: 'Konfigurasi Spring dan Hibernate'
---

Tiga class konfigurasi, semuanya di paket `config`.

## 🚪 WebAppInitializer

```java title="config/WebAppInitializer.java"
package com.timposulabs.pelatihan.config;

import jakarta.servlet.Filter;
import jakarta.servlet.ServletContext;
import jakarta.servlet.ServletException;
import jakarta.servlet.SessionTrackingMode;
import java.util.EnumSet;
import org.springframework.web.filter.CharacterEncodingFilter;
import org.springframework.web.servlet.support.AbstractAnnotationConfigDispatcherServletInitializer;

public class WebAppInitializer extends AbstractAnnotationConfigDispatcherServletInitializer {

    @Override
    public void onStartup(ServletContext servletContext) throws ServletException {
        servletContext.setSessionTrackingModes(EnumSet.of(SessionTrackingMode.COOKIE));
        super.onStartup(servletContext);
    }

    @Override
    protected Class<?>[] getRootConfigClasses() {
        return new Class<?>[] {DatabaseConfig.class};
    }

    @Override
    protected Class<?>[] getServletConfigClasses() {
        return new Class<?>[] {WebConfig.class};
    }

    @Override
    protected String[] getServletMappings() {
        return new String[] {"/"};
    }

    @Override
    protected Filter[] getServletFilters() {
        return new Filter[] {new CharacterEncodingFilter("UTF-8", true)};
    }
}
```

Bedanya dengan seri Spring MVC: sekarang ada **dua** konteks.

| Konteks | Class | Isi |
| --- | --- | --- |
| Root | `DatabaseConfig` | Database, Hibernate, transaksi, DAO, service |
| Servlet | `WebConfig` | Controller, view, resource statis |

Controller bisa menyuntikkan service dari konteks root, tetapi tidak sebaliknya. Pemisahan ini menjaga lapisan data tidak bergantung pada hal-hal web.

## 🗄️ DatabaseConfig

```java title="config/DatabaseConfig.java"
package com.timposulabs.pelatihan.config;

import com.zaxxer.hikari.HikariDataSource;
import java.util.Properties;
import javax.sql.DataSource;
import org.hibernate.SessionFactory;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.env.Environment;
import org.springframework.orm.jpa.hibernate.HibernateTransactionManager;
import org.springframework.orm.jpa.hibernate.LocalSessionFactoryBean;
import org.springframework.transaction.annotation.EnableTransactionManagement;

@Configuration
@EnableTransactionManagement
@ComponentScan({"com.timposulabs.pelatihan.dao", "com.timposulabs.pelatihan.service"})
public class DatabaseConfig {

    @Bean(destroyMethod = "close")
    public DataSource dataSource(Environment env) {
        HikariDataSource dataSource = new HikariDataSource();
        dataSource.setJdbcUrl("jdbc:mysql://localhost:3306/pelatihan");
        dataSource.setUsername("latihan");
        dataSource.setPassword(env.getRequiredProperty("DB_PASSWORD"));
        dataSource.setMaximumPoolSize(5);
        return dataSource;
    }

    @Bean
    public LocalSessionFactoryBean sessionFactory(DataSource dataSource) {
        Properties properti = new Properties();
        properti.setProperty("hibernate.show_sql", "true");

        LocalSessionFactoryBean factory = new LocalSessionFactoryBean();
        factory.setDataSource(dataSource);
        factory.setPackagesToScan("com.timposulabs.pelatihan.entity");
        factory.setHibernateProperties(properti);
        return factory;
    }

    @Bean
    public HibernateTransactionManager transactionManager(SessionFactory sessionFactory) {
        return new HibernateTransactionManager(sessionFactory);
    }
}
```

## 🔍 Bean demi Bean

| Bean | Fungsi |
| --- | --- |
| `dataSource` | **Connection pool**: sekumpulan koneksi yang dipakai bergantian, supaya tidak membuka koneksi baru untuk setiap request |
| `sessionFactory` | `SessionFactory` Hibernate yang dikelola Spring. `setPackagesToScan` mencari class `@Entity` di paket `entity`, sehingga tidak perlu mendaftarkannya satu per satu |
| `transactionManager` | Mengatur transaksi untuk method bertanda `@Transactional` |

* `env.getRequiredProperty("DB_PASSWORD")` membaca environment variable, dan **gagal dengan jelas** jika belum disetel.
* `destroyMethod = "close"` menutup pool saat aplikasi berhenti.
* `@EnableTransactionManagement` mengaktifkan `@Transactional`. Tanpanya, anotasi itu diabaikan.
* Hibernate mengenali MySQL dari koneksinya, jadi dialect tidak ditulis.

:::warning Lokasi class di Spring 7
Pada percobaan dengan `spring-orm` 7.1.0, class `LocalSessionFactoryBean` dan `HibernateTransactionManager` berada di paket **`org.springframework.orm.jpa.hibernate`**. Tutorial lama memakai `org.springframework.orm.hibernate5`, yang sudah tidak ada. Jika import Anda merah, periksa paketnya.
:::

## ⚙️ WebConfig

```java title="config/WebConfig.java"
package com.timposulabs.pelatihan.config;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.EnableWebMvc;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry;
import org.springframework.web.servlet.config.annotation.ViewResolverRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
@EnableWebMvc
@ComponentScan("com.timposulabs.pelatihan.controller")
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void configureViewResolvers(ViewResolverRegistry registry) {
        registry.jsp("/WEB-INF/views/", ".jsp");
    }

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/resources/**").addResourceLocations("/resources/");
    }

    @Override
    public void addViewControllers(ViewControllerRegistry registry) {
        registry.addRedirectViewController("/", "/peserta/daftar");
    }
}
```

| Method | Fungsi |
| --- | --- |
| `addResourceHandlers` | Menyajikan file CSS dari folder `webapp/resources` |
| `addViewControllers` | Mengalihkan alamat `/` ke halaman daftar. Inilah pengganti **welcome file** (`index.jsp`) pada kursus lama |

## 📜 Padanan XML

Pada aplikasi lama, semua ini ditulis di file XML: bean `ComboPooledDataSource`, `LocalSessionFactoryBean`, `HibernateTransactionManager`, `<tx:annotation-driven/>`, `<context:component-scan>`, dan `<mvc:resources>`. Hasilnya sama, hanya bentuknya yang berbeda.
