---
sidebar_position: 4
title: 'Test Lifecycle'
---

Pada materi sebelumnya, baris `new TokoUtils()` diulang di setiap test. JUnit menyediakan **lifecycle method** untuk menampung pekerjaan persiapan dan pembersihan seperti ini.

## 🔄 Anotasi Lifecycle

| Anotasi | Kapan dijalankan | Contoh kegunaan |
| --- | --- | --- |
| `@BeforeEach` | Sebelum **setiap** test | Membuat objek, menyiapkan data uji |
| `@AfterEach` | Sesudah **setiap** test | Membersihkan data uji, melepas resource |
| `@BeforeAll` | **Sekali** sebelum semua test | Menyiapkan resource yang mahal, misalnya koneksi atau server |
| `@AfterAll` | **Sekali** sesudah semua test | Menutup resource tersebut |

## 1️⃣ Memakai `@BeforeEach`

```java
class TokoUtilsTest {

    private TokoUtils toko;

    @BeforeEach
    void siapkan() {
        toko = new TokoUtils();
    }

    @Test
    void hitungTotal() {
        assertEquals(15000, toko.hitungTotal(5000, 3));
    }
}
```

Setiap test sekarang mendapat objek yang **baru dan bersih**, tanpa sisa data dari test lain.

## 2️⃣ Melihat Urutan Eksekusi

Buat class `LifecycleTest` untuk mengamati urutannya:

```java
class LifecycleTest {

    @BeforeAll
    static void sekaliDiAwal() {
        System.out.println("@BeforeAll");
    }

    @BeforeEach
    void sebelumTiapTest() {
        System.out.println("  @BeforeEach");
    }

    @Test
    void testPertama() {
        System.out.println("    testPertama, instance: " + System.identityHashCode(this));
    }

    @Test
    void testKedua() {
        System.out.println("    testKedua, instance: " + System.identityHashCode(this));
    }

    @AfterEach
    void sesudahTiapTest() {
        System.out.println("  @AfterEach");
    }

    @AfterAll
    static void sekaliDiAkhir() {
        System.out.println("@AfterAll");
    }
}
```

Contoh output (angka *instance* akan berbeda di komputer Anda):

```
@BeforeAll
  @BeforeEach
    testKedua, instance: 172794870
  @AfterEach
  @BeforeEach
    testPertama, instance: 1799635803
  @AfterEach
@AfterAll
```

Ada dua hal menarik dari output di atas:

1. `testKedua` berjalan **lebih dulu** daripada `testPertama`. Urutan test tidak mengikuti posisi di kode. Hal ini dibahas pada materi [Urutan Test](/spring/springboot-unit-test/junit-review/urutan-test).
2. Nomor *instance*-nya berbeda. Secara default JUnit membuat **object class test baru untuk setiap method test**.

## ❓ Mengapa `@BeforeAll` Harus `static`?

Karena `@BeforeAll` dan `@AfterAll` dijalankan di level class, bukan milik salah satu instance test. Jika ingin method tersebut tidak `static`, gunakan `@TestInstance(TestInstance.Lifecycle.PER_CLASS)` pada class.

:::warning
Dengan `PER_CLASS`, satu instance dipakai bersama oleh semua test. Nilai field bisa terbawa dari satu test ke test lain, jadi pastikan data di-reset dengan benar.
:::
