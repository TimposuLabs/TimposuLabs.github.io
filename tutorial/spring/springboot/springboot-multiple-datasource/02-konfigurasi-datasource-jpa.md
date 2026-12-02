---
sidebar_position: 2
title: 'Konfigurasi DataSource dan JPA'
---

## 🎯 Sasaran

Dua class konfigurasi, satu per database. Strukturnya **identik**, hanya nama, package, dan penanda `@Primary` yang berbeda.

## 1️⃣ Database Pertama: Peserta (Primary)

```java title="config/PesertaDbConfig.java"
package com.timposulabs.multids.config;

import javax.sql.DataSource;
import jakarta.persistence.EntityManagerFactory;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.jdbc.autoconfigure.DataSourceProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.orm.jpa.JpaTransactionManager;
import org.springframework.orm.jpa.LocalContainerEntityManagerFactoryBean;
import org.springframework.orm.jpa.vendor.HibernateJpaVendorAdapter;
import org.springframework.transaction.PlatformTransactionManager;

@Configuration
@EnableJpaRepositories(
		basePackages = "com.timposulabs.multids.peserta",
		entityManagerFactoryRef = "pesertaEntityManagerFactory",
		transactionManagerRef = "pesertaTransactionManager")
public class PesertaDbConfig {

	@Bean
	@Primary
	@ConfigurationProperties("app.datasource.peserta")
	public DataSourceProperties pesertaDataSourceProperties() {
		return new DataSourceProperties();
	}

	@Bean
	@Primary
	public DataSource pesertaDataSource(
			@Qualifier("pesertaDataSourceProperties") DataSourceProperties properties) {
		return properties.initializeDataSourceBuilder().build();
	}

	@Bean
	@Primary
	public LocalContainerEntityManagerFactoryBean pesertaEntityManagerFactory(
			@Qualifier("pesertaDataSource") DataSource dataSource) {
		LocalContainerEntityManagerFactoryBean emf = new LocalContainerEntityManagerFactoryBean();
		emf.setDataSource(dataSource);
		emf.setPackagesToScan("com.timposulabs.multids.peserta");
		emf.setJpaVendorAdapter(new HibernateJpaVendorAdapter());
		emf.setPersistenceUnitName("peserta");
		return emf;
	}

	@Bean
	@Primary
	public PlatformTransactionManager pesertaTransactionManager(
			@Qualifier("pesertaEntityManagerFactory") EntityManagerFactory entityManagerFactory) {
		return new JpaTransactionManager(entityManagerFactory);
	}
}
```

### Bagian demi bagian

| Bagian | Penjelasan |
| --- | --- |
| `@EnableJpaRepositories` | Memindai repository **hanya** di package `...peserta`, dan memakai `EntityManagerFactory` serta `TransactionManager` yang disebut namanya |
| `DataSourceProperties` + `@ConfigurationProperties("app.datasource.peserta")` | Membaca `app.datasource.peserta.url`, `.username`, dan `.password` |
| `initializeDataSourceBuilder().build()` | Membuat `DataSource`. Secara bawaan berupa **HikariCP** |
| `LocalContainerEntityManagerFactoryBean` | Membuat `EntityManagerFactory`. `setPackagesToScan` menentukan entity mana yang milik database ini |
| `HibernateJpaVendorAdapter` | Memilih Hibernate sebagai implementasi JPA |
| `JpaTransactionManager` | Mengelola transaksi untuk `EntityManagerFactory` tadi |
| `@Qualifier` | Memilih bean secara eksplisit, supaya tidak tertukar saat ada dua bean bertipe sama |
| `@Primary` | Menandai bean **bawaan** jika ada dua kandidat |

:::info Beda dari Spring Boot 3
Pada Boot 4, `DataSourceProperties` berada di package **`org.springframework.boot.jdbc.autoconfigure`**. Pada Boot 3 letaknya `org.springframework.boot.autoconfigure.jdbc`. Jika `import` Anda tidak ditemukan, itu penyebab paling mungkin.
:::

## 2️⃣ Database Kedua: Kursus

Hampir sama, tetapi **tanpa `@Primary`**:

```java title="config/KursusDbConfig.java"
package com.timposulabs.multids.config;

import javax.sql.DataSource;
import jakarta.persistence.EntityManagerFactory;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.jdbc.autoconfigure.DataSourceProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.orm.jpa.JpaTransactionManager;
import org.springframework.orm.jpa.LocalContainerEntityManagerFactoryBean;
import org.springframework.orm.jpa.vendor.HibernateJpaVendorAdapter;
import org.springframework.transaction.PlatformTransactionManager;

@Configuration
@EnableJpaRepositories(
		basePackages = "com.timposulabs.multids.kursus",
		entityManagerFactoryRef = "kursusEntityManagerFactory",
		transactionManagerRef = "kursusTransactionManager")
public class KursusDbConfig {

	@Bean
	@ConfigurationProperties("app.datasource.kursus")
	public DataSourceProperties kursusDataSourceProperties() {
		return new DataSourceProperties();
	}

	@Bean
	public DataSource kursusDataSource(
			@Qualifier("kursusDataSourceProperties") DataSourceProperties properties) {
		return properties.initializeDataSourceBuilder().build();
	}

	@Bean
	public LocalContainerEntityManagerFactoryBean kursusEntityManagerFactory(
			@Qualifier("kursusDataSource") DataSource dataSource) {
		LocalContainerEntityManagerFactoryBean emf = new LocalContainerEntityManagerFactoryBean();
		emf.setDataSource(dataSource);
		emf.setPackagesToScan("com.timposulabs.multids.kursus");
		emf.setJpaVendorAdapter(new HibernateJpaVendorAdapter());
		emf.setPersistenceUnitName("kursus");
		return emf;
	}

	@Bean
	public PlatformTransactionManager kursusTransactionManager(
			@Qualifier("kursusEntityManagerFactory") EntityManagerFactory entityManagerFactory) {
		return new JpaTransactionManager(entityManagerFactory);
	}
}
```

## 🎯 Mengapa Hanya Satu yang @Primary?

Spring butuh jawaban atas pertanyaan: *"Jika tidak disebut, pakai yang mana?"* Beberapa komponen mengambil `DataSource` atau `TransactionManager` **tanpa menyebut nama**, termasuk `@Transactional` biasa. Pada percobaan, aplikasi bisa mulai tanpa `@Primary` (karena semua injeksi kita sudah memakai `@Qualifier`), tetapi `@Transactional` yang tidak menyebut nama langsung gagal pada saat dipanggil:

```text
NoUniqueBeanDefinitionException: No qualifying bean of type 'org.springframework.transaction.TransactionManager'
available: expected single matching bean but found 2: kursusTransactionManager,pesertaTransactionManager
```

Karena itu, tandai **satu** database sebagai bawaan dengan `@Primary`. Pilih yang paling sering dipakai.

## 🧩 Bagaimana Repository Tahu Database yang Mana?

Tidak ada kode tambahan di repository. Pemisahannya semata-mata **berdasarkan package**:

| Package | Dipindai oleh | Memakai |
| --- | --- | --- |
| `...multids.peserta` | `@EnableJpaRepositories` di `PesertaDbConfig` | EMF dan TM peserta |
| `...multids.kursus` | `@EnableJpaRepositories` di `KursusDbConfig` | EMF dan TM kursus |

Jadi **entity dan repository untuk database yang sama harus berada di package yang sama**, dan terpisah dari package database lain. Jika entity `Kursus` ditaruh di package `peserta`, ia akan dicari di database peserta.

Bab berikutnya mengisi package tersebut dan mengujinya.
