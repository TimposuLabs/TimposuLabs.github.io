---
sidebar_position: 3
title: 'Component Scanning'
---

Bagaimana Spring menemukan `EmailNotifikasi`? Lewat **component scanning**: Spring memindai package, lalu mendaftarkan class yang diberi `@Component` atau turunannya, misalnya `@Service`, `@Repository`, `@Controller`, dan `@RestController`.

## 📌 Titik Awal Pemindaian

`@SpringBootApplication` sudah memuat `@ComponentScan`. Secara bawaan, yang dipindai adalah **package class utama beserta semua sub-package-nya**.

```
com.timposulabs
├── core                       ← package class utama
│   ├── CoreApplication        ✅
│   ├── rest/…                 ✅ sub-package
│   └── notifikasi/…           ✅ sub-package
└── pesan/…                    ❌ di luar core
```

Nama sub-package bebas. Yang penting posisinya berada di bawah package class utama.

## 💥 Percobaan: Di Luar Package

Pindahkan `EmailNotifikasi` ke package `com.timposulabs.pesan`, lalu tambahkan `import com.timposulabs.core.Notifikasi;`. Aplikasi gagal start:

```
Parameter 0 of constructor in com.timposulabs.core.NotifikasiController required a bean of type 'com.timposulabs.core.Notifikasi' that could not be found.
```

Cara membaca pesan ini: constructor `NotifikasiController` membutuhkan bean bertipe `Notifikasi` pada **parameter pertama** (dihitung dari `0`), tetapi tidak ada satu pun.

## 🛠️ `scanBasePackages`

Package yang dipindai bisa ditentukan sendiri:

```java
@SpringBootApplication(scanBasePackages = {
        "com.timposulabs.core",
        "com.timposulabs.pesan"
})
public class CoreApplication {
    // method main tetap sama
}
```

Aplikasi bisa start kembali.

:::warning
Setelah `scanBasePackages` diisi, daftar itu **menggantikan** package bawaan. Karena itu `com.timposulabs.core` tetap harus ditulis.
:::

:::info
`scanBasePackages` hanya mengatur *component scan*. Pemindaian entity dan repository JPA diatur secara terpisah.
:::

:::tip
Struktur yang paling sederhana adalah menaruh semua class di bawah package class utama. Kembalikan `EmailNotifikasi` ke `com.timposulabs.core` dan hapus `scanBasePackages` sebelum lanjut.
:::

## ✅ Daftar Periksa Bean Tidak Ditemukan

1. Apakah class sudah diberi `@Component` atau turunannya?
2. Apakah class berada di package yang dipindai?
3. Jika dibuat lewat `@Bean`, apakah class konfigurasinya ikut dipindai?
