---
sidebar_position: 5
title: 'Ringkasan dan Troubleshooting'
---

## 🗺️ Padanan XML, Anotasi, dan Java

| Kebutuhan | XML | Anotasi atau Java |
| --- | --- | --- |
| Daftarkan bean | `<bean>` | `@Component` atau `@Bean` |
| Pindai package | `<context:component-scan>` | `@ComponentScan` |
| Sambungkan dependency | `<constructor-arg>`, `<property>` | `@Autowired`, constructor, atau parameter `@Bean` |
| Pilih satu dari beberapa | `ref` | `@Qualifier` atau `@Primary` |
| Muat properties | `<context:property-placeholder>` | `@PropertySource` |
| Suntikkan nilai | `value="..."` | `@Value` |
| Scope | `scope="..."` | `@Scope` |
| Init dan destroy | `init-method`, `destroy-method` | `@PostConstruct`, `@PreDestroy`, atau `@Bean(initMethod, destroyMethod)` |
| Container | `ClassPathXmlApplicationContext` | `AnnotationConfigApplicationContext` |

## 💥 Troubleshooting

| Gejala atau pesan | Periksa |
| --- | --- |
| `No bean named '...' available` | Nama bean, termasuk [aturan nama bawaan](/spring/springframework/spring-anotasi/component-scanning). Pastikan class berada di package yang dipindai |
| `expected single matching bean but found 2` | Tambahkan [`@Qualifier` atau `@Primary`](/spring/springframework/spring-anotasi/qualifier-dan-primary) |
| `expected at least 1 bean which qualifies as autowire candidate` | Class belum diberi `@Component`, tidak terpindai, atau nama pada `@Qualifier` salah |
| `No default constructor found` | Ada beberapa constructor tanpa `@Autowired` |
| `Lifecycle annotation requires a no-arg method` | Hapus parameter pada method `@PostConstruct` atau `@PreDestroy` |
| `package jakarta.annotation does not exist` | Tambahkan dependency `jakarta.annotation-api` |
| Init dan destroy tidak jalan, tanpa error | Periksa apakah import-nya masih `javax.annotation` |
| Nilai berisi teks `${...}` | Key atau file properties belum dimuat. Lihat [properties](/spring/springframework/spring-java-config/properties) |
| Object yang diharapkan sama ternyata berbeda | Method `@Bean` dipanggil pada class tanpa [proxy](/spring/springframework/spring-java-config/cara-kerja-bean) |

Gunakan `mvn -q -e compile exec:java` untuk melihat rantai `Caused by`.

## 🏋️ Latihan

1. Buat `KurirPesawat` tanpa anotasi, lalu daftarkan dengan `@Bean`.
2. Gabungkan `@ComponentScan` dan `@Bean` dalam `KurirConfig`, lalu selesaikan jika muncul dua kandidat.
3. Ubah `kurirKapal()` agar menerima dependency lewat parameter.
4. Aktifkan pemeriksaan placeholder, lalu sengaja salah ketik sebuah key.

## 🎉 Selanjutnya

Anda sudah mengenal tiga cara mengonfigurasi Spring container. Pada [Spring Boot](/spring/springboot), konsep bean dan dependency injection yang sama dipakai, dengan banyak konfigurasi yang disiapkan otomatis.

## 🔗 Referensi

* [Dokumentasi resmi: Java-based Container Configuration](https://docs.spring.io/spring-framework/reference/core/beans/java.html)
