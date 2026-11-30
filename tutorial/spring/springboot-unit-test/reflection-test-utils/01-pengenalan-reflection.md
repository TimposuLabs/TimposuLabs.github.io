---
sidebar_position: 1
title: 'Pengenalan ReflectionTestUtils'
---

## 🤔 Masalahnya

Anggota class yang `private` tidak bisa diakses dari class test. Padahal ada kalanya test membutuhkannya, misalnya:

* **Field ID tanpa setter**, seperti ID pada entity JPA yang diisi oleh database.
* **Field yang diisi lewat injeksi** (misalnya `@Autowired` atau `@Value`) dan ingin diisi manual pada test tanpa Spring.
* **Method `private`** yang berisi logika dan ingin diperiksa, terutama pada kode lama (*legacy*) yang tidak boleh diubah.

Mengubah `private` menjadi `public` hanya demi test berarti mengubah kode aplikasi dan membuka akses ke class lain.

## 🧰 `ReflectionTestUtils`

Spring menyediakan class `org.springframework.test.util.ReflectionTestUtils`. Class ini memakai **Java Reflection** untuk mengakses anggota yang tidak `public`. Ia sudah tersedia lewat `spring-boot-starter-test`.

| Method | Kegunaan |
| --- | --- |
| `setField(objek, "namaField", nilai)` | Mengisi field |
| `getField(objek, "namaField")` | Membaca field |
| `invokeMethod(objek, "namaMethod", argumen...)` | Memanggil method |

## ⚖️ Gunakan Seperlunya

Menguji anggota `private` masih menjadi **perdebatan** di kalangan developer.

| Risiko | Penjelasan |
| --- | --- |
| **Rapuh** | Nama field dan method ditulis sebagai teks. Jika namanya diganti, compiler tidak memberi tahu, dan test baru gagal saat dijalankan. |
| **Terikat detail internal** | Test bisa gagal saat refactor, walaupun perilaku aplikasinya tetap benar. |
| **Tanda desain** | Jika method `private` sangat rumit hingga perlu diuji sendiri, mungkin logikanya lebih cocok dipindah ke class terpisah. |

:::tip
Utamakan menguji **perilaku lewat method `public`**. Pakai `ReflectionTestUtils` hanya jika ada alasan yang jelas, misalnya mengisi ID tanpa setter atau menguji kode lama yang tidak boleh diubah.
:::
