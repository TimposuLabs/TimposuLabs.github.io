---
sidebar_position: 9
title: 'Urutan Test'
---

:::warning
Unit test yang baik **tidak bergantung pada urutan**. Setiap test harus bisa lulus jika dijalankan sendiri maupun dalam urutan acak.
:::

Secara default, urutan test di JUnit bersifat **tetap tetapi sengaja tidak mudah ditebak**, sehingga tidak boleh diandalkan. Mengatur urutan tetap berguna, misalnya agar laporan lebih rapi atau test dikelompokkan berdasarkan fitur.

## 📌 Pilihan `MethodOrderer`

Atur lewat `@TestMethodOrder` di level class:

| MethodOrderer | Urutan berdasarkan |
| --- | --- |
| `MethodOrderer.MethodName` | Nama method |
| `MethodOrderer.DisplayName` | Nama tampilan |
| `MethodOrderer.Random` | Acak |
| `MethodOrderer.OrderAnnotation` | Nilai pada anotasi `@Order` |

## 1️⃣ Urutan dengan `@Order`

**Angka terkecil dijalankan lebih dulu**, dan angka negatif diperbolehkan.

```java
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
class UrutanTest {

    @Test
    @Order(20)
    void bayar() {
        System.out.println("urutan: bayar");
    }

    @Test
    @Order(-5)
    void login() {
        System.out.println("urutan: login");
    }

    @Test
    void tanpaOrder() {
        System.out.println("urutan: tanpaOrder");
    }

    @Test
    @Order(10)
    void pilihBarang() {
        System.out.println("urutan: pilihBarang");
    }
}
```

Output:

```
urutan: login
urutan: pilihBarang
urutan: bayar
urutan: tanpaOrder
```

* Method tanpa `@Order` mendapat nilai default `Order.DEFAULT` (`Integer.MAX_VALUE / 2`). Karena itu ia berada setelah method dengan angka kecil, tetapi **sebelum** method yang diberi angka lebih besar dari nilai default tersebut.
* Hindari nilai `@Order` yang sama, karena urutan di antara method tersebut tidak boleh diandalkan.

## 2️⃣ Urutan Acak

```java
@TestMethodOrder(MethodOrderer.Random.class)
class TokoUtilsTest {
    // ...
}
```

Cara ini bagus untuk **membuktikan test tidak saling bergantung**. Jalankan beberapa kali. Jika ada test yang kadang gagal, kemungkinan ada data yang dipakai bersama.

:::info
JUnit juga dapat mengurutkan **class** test, menerima `MethodOrderer` buatan sendiri, dan mengatur urutan default lewat file `junit-platform.properties`.
:::
