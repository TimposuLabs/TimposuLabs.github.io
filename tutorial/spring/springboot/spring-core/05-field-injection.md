---
sidebar_position: 5
title: 'Field Injection'
---

Pada **field injection**, anotasi diletakkan langsung di field:

```java
@RestController
public class NotifikasiController {

    @Autowired
    private Notifikasi notifikasi;

    @GetMapping("/kirim")
    public String kirim() {
        return notifikasi.kirim("Pesanan diterima");
    }
}
```

Aplikasi tetap bekerja. Spring mengisi field `private` tersebut lewat **Java Reflection**, tanpa constructor atau setter.

## 👎 Mengapa Tidak Disarankan?

* **Sulit diuji.** Dengan `new NotifikasiController()`, tidak ada cara biasa untuk memasukkan tiruan. Kita butuh Spring, Mockito, atau reflection.
* **Dependency tersembunyi.** Kebutuhan class tidak terlihat dari constructor.
* **Field tidak bisa `final`.**
* **Class terlalu mudah membengkak.** Menambah dependency cukup dua baris, sehingga sulit menyadari class sudah memikul terlalu banyak tugas.

## 📖 Mengapa Tetap Dipelajari?

Field injection banyak muncul di project dan artikel lama, jadi kita perlu bisa membacanya. Untuk kode baru, gunakan constructor injection.

:::tip
Di class **test**, `@Autowired` pada field masih umum dipakai. Lihat seri [Spring Boot Unit Test](/spring/springboot-unit-test).
:::

Sebelum lanjut, kembalikan `NotifikasiController` ke versi [constructor injection](/spring/springboot/spring-core/constructor-injection).
