---
sidebar_position: 4
title: 'Mengamankan Konfigurasi Test'
---

Sebelum menghubungkan aplikasi ke MySQL, **konfigurasi test harus diamankan** lebih dulu.

## 🚨 Bahayanya

Tidak semua class test di project ini memakai `@TestPropertySource`. Contohnya:

* `TokoApplicationTest`
* `LayananStokSpringTest`
* `AnggotaControllerMockTest`
* `PelangganReflectionTest`

Class tersebut memakai konfigurasi **aplikasi utama**. Jika konfigurasi utama diarahkan ke MySQL, **test ikut tersambung ke database tersebut**.

Dalam percobaan dengan URL MySQL yang sengaja dibuat tidak bisa dihubungi, test pada keempat class itu gagal dengan `Communications link failure`. Jika servernya **bisa** dihubungi, test akan berjalan terhadap database asli, bersama pengaturan `ddl-auto` yang berlaku.

:::warning
Test yang menjalankan `DELETE` atau memakai `ddl-auto=create-drop` dapat **menghapus data** jika mengarah ke database yang salah.
:::

## ✅ Solusi: Konfigurasi Bawaan untuk Test

Buat file `src/test/resources/config/application.properties`:

```properties
spring.datasource.url=jdbc:h2:mem:toko-default
spring.datasource.username=sa
spring.datasource.password=
spring.jpa.hibernate.ddl-auto=create-drop
```

File ini berlaku untuk **semua test** tanpa anotasi tambahan.

### Mengapa di Folder `config`?

| Lokasi | Pengaruh terhadap file utama |
| --- | --- |
| `src/test/resources/application.properties` | **Menutupi** file utama. Property lain hilang |
| `src/test/resources/config/application.properties` | **Digabung**, dan nilainya lebih diprioritaskan |

Dengan folder `config`, property seperti `toko.nama` tetap terbaca dari file utama, sedangkan koneksi database ditimpa. Nilai dari `@TestPropertySource` tetap memiliki prioritas lebih tinggi, sehingga class yang memakai `application-integrasi.properties` tidak berubah.

Dengan file ini, seluruh 60 test lulus walaupun konfigurasi utama mengarah ke MySQL.

## 💡 Alternatif: Profil `test`

Spring juga menyediakan **profile**. Buat file `src/test/resources/application-test.properties`, lalu aktifkan pada class test:

```java
@SpringBootTest
@ActiveProfiles("test")
class ContohTest {
}
```

File `application-test.properties` **ditambahkan** di atas `application.properties` saat profil `test` aktif.

| | Folder `config` | `@ActiveProfiles("test")` |
| --- | --- | --- |
| **Berlaku** | Otomatis untuk semua test | Hanya class yang diberi anotasi |
| **Risiko lupa** | Rendah | Class tanpa anotasi kembali memakai konfigurasi utama |

:::tip
Untuk **pengaman**, gunakan cara yang berlaku otomatis. Profil tetap berguna untuk pengaturan khusus yang memang ingin dipilih per class.
:::

:::info
Konfigurasi dari luar, seperti *environment variable* `SPRING_DATASOURCE_URL`, memiliki prioritas lebih tinggi daripada file `application.properties`, termasuk yang berada di folder `config`. Nilai dari `@TestPropertySource` tetap mengalahkannya. Pastikan variabel semacam itu tidak aktif di terminal atau server CI saat menjalankan test.
:::
