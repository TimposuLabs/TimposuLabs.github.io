---
sidebar_position: 6
title: 'Prototype Bean'
---

## ⚖️ Singleton vs Prototype

| Scope | Perilaku |
| --- | --- |
| **Singleton** (default) | Satu instance dalam satu Application Context, dipakai bersama |
| **Prototype** | Instance **baru** setiap kali bean diminta |

Bean `Pelanggan` didaftarkan dengan scope prototype di `TokoApplication`:

```java
@Bean
@Scope(ConfigurableBeanFactory.SCOPE_PROTOTYPE)
Pelanggan pelanggan() {
    return new Pelanggan();
}
```

## 1️⃣ Mengakses Application Context

Untuk meminta instance baru, *inject* `ApplicationContext` ke class test:

```java
@Autowired
private ApplicationContext context;
```

Tambahkan import:

```java
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertSame;

import org.springframework.context.ApplicationContext;
```

## 2️⃣ Pelanggan Tanpa Data Belanja

```java
@Test
@DisplayName("Pelanggan baru belum punya data belanja")
void pelangganBaru() {
    Pelanggan baru = context.getBean("pelanggan", Pelanggan.class);
    baru.setNama("Ade");
    baru.setEmail("ade@example.com");

    assertEquals("Ade", baru.getNama());
    assertEquals("ade@example.com", baru.getEmail());
    assertTrue(baru.getBelanja().isEmpty());
}
```

Walaupun `@BeforeEach` sudah menambahkan data belanja ke field `pelanggan`, objek `baru` tetap kosong karena merupakan instance yang berbeda.

## 3️⃣ Membuktikan Scope Bean

```java
@Test
void pelangganAdalahPrototype() {
    Pelanggan baru = context.getBean("pelanggan", Pelanggan.class);

    assertNotSame(pelanggan, baru);
}

@Test
void layananAdalahSingleton() {
    assertSame(layanan, context.getBean(LayananBelanja.class));
}
```

* `Pelanggan`: setiap `getBean()` menghasilkan objek **berbeda**.
* `LayananBelanja`: selalu **objek yang sama**.

## ✅ Jalankan Semua Test

```bash
mvn clean test
```

```
Tests run: 9, Failures: 0, Errors: 0, Skipped: 0
```

## 💡 Mengapa Data Belanja Tidak Menumpuk?

`@BeforeEach` memanggil `addAll()` sebelum setiap test, tetapi totalnya tetap `150000`. Penyebabnya:

1. JUnit membuat **instance class test baru** untuk setiap method (lihat [Test Lifecycle](/spring/springboot-unit-test/junit-review/lifecycle)).
2. Spring meng-*inject* instance test baru tersebut.
3. Karena `Pelanggan` ber-scope prototype, setiap injeksi mendapat objek `Pelanggan` **baru**.

:::warning
Jika `Pelanggan` diubah menjadi singleton, objek yang sama dipakai oleh semua test. Daftar belanja akan terus bertambah, sehingga test yang memeriksa total bisa gagal.

Hal yang sama juga berlaku untuk `@TestInstance(PER_CLASS)`: satu instance test dipakai bersama, jadi field-nya tidak di-*inject* ulang untuk tiap method.
:::
