---
sidebar_position: 1
title: 'Pengenalan Spring Boot Test'
---

Pada materi sebelumnya, objek yang diuji kita buat sendiri dengan `new`. Pada aplikasi Spring Boot, banyak objek dibuat dan dihubungkan oleh **Spring**. Saat mengujinya, kita sering membutuhkan:

* Akses ke **Spring Application Context**.
* **Dependency Injection** di dalam class test.
* Akses ke nilai pada **`application.properties`**.
* Objek tiruan (*mock*) dan dukungan untuk menguji web atau REST API (dibahas pada materi lanjutan).

## 🧰 `@SpringBootTest`

Anotasi `@SpringBootTest` membuat test **memuat Application Context** aplikasi. Setelah itu, class test bisa memakai fitur Spring seperti biasa:

| Kebutuhan | Cara |
| --- | --- |
| Mengambil bean | `@Autowired` |
| Membaca property | `@Value("${nama.property}")` |
| Mengakses context secara langsung | `@Autowired ApplicationContext context` |

Contoh singkat:

```java
@SpringBootTest
class ContohTest {

    @Autowired
    private LayananBelanja layanan;

    @Value("${toko.nama}")
    private String namaToko;

    @Test
    void layananTersedia() {
        assertNotNull(layanan);
    }
}
```

## ⚖️ Kapan Memakai `@SpringBootTest`?

Memuat Application Context membutuhkan waktu. Untuk class yang tidak memerlukan Spring, test biasa dengan `new` jauh lebih cepat dan sederhana. Pakailah `@SpringBootTest` ketika yang ingin diuji memang melibatkan Spring, misalnya konfigurasi, properties, atau hubungan antar bean.

:::info
`@SpringBootTest` memuat context aplikasi dengan bean aslinya, sehingga test seperti ini lebih dekat ke **integration test** daripada unit test murni.
:::

## 🎯 Studi Kasus

Kita akan menguji aplikasi toko kecil yang terdiri dari:

| Class | Peran |
| --- | --- |
| `Pelanggan` | Model berisi nama, email, dan daftar nilai belanja |
| `LayananBelanja` | Component untuk menghitung dan memeriksa data belanja |
| `TokoApplication` | Class utama Spring Boot, sekaligus mendaftarkan bean `Pelanggan` |
