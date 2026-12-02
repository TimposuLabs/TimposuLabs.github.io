---
sidebar_position: 14
title: 'Ringkasan dan Troubleshooting'
---

## 🗺️ Jenis Advice

| Advice | Kapan | Bisa membaca hasil | Bisa membaca exception | Bisa mengganti hasil |
| --- | --- | --- | --- | --- |
| `@Before` | Sebelum | Tidak | Tidak | Tidak |
| `@AfterReturning` | Setelah sukses | Ya (`returning`) | Tidak | Mengubah isi, bukan mengganti object |
| `@AfterThrowing` | Setelah exception | Tidak | Ya (`throwing`) | Tidak |
| `@After` | Selalu, seperti `finally` | Tidak | Tidak | Tidak |
| `@Around` | Sebelum dan sesudah | Ya | Ya, lewat `try-catch` | **Ya** |

## 🎯 Contekan Pointcut

| Ekspresi | Arti |
| --- | --- |
| `execution(public void tambahAkun())` | Method itu, tanpa parameter, di class mana pun |
| `execution(* tambah*())` | Berawalan `tambah`, return type apa pun, tanpa parameter |
| `execution(* tambah*(..))` | Berawalan `tambah`, parameter apa pun |
| `execution(* tambah*(com.x.Akun, ..))` | Parameter pertama bertipe `Akun` |
| `execution(* com.x.dao.*.*(..))` | Semua method di semua class pada paket `dao` |
| `paketDao() && !(getter() \|\| setter())` | Gabungan dengan `&&`, `\|\|`, dan `!` |

## 🆚 Rangkuman Perilaku yang Diuji

| Hal | Hasil percobaan |
| --- | --- |
| Beberapa advice pada method yang sama dalam **satu aspect** | Urutan tidak terjamin |
| Beberapa aspect dengan `@Order` | Angka lebih kecil berjalan lebih dulu |
| `@After` dibanding `@AfterReturning` dan `@AfterThrowing` | `@After` berjalan setelahnya |
| `@AfterThrowing` | Exception tetap sampai ke pemanggil |
| `@Around` yang menangkap exception | Pemanggil tidak tahu ada exception |

## 💥 Troubleshooting

| Gejala | Periksa |
| --- | --- |
| Advice tidak pernah berjalan, tanpa error | `@EnableAspectJAutoProxy` ada? Aspect berupa `@Component` dan berada di paket yang dipindai? Pointcut benar-benar cocok? |
| Advice tidak berjalan pada **pemanggilan dari dalam class yang sama** | Lihat bagian *Pemanggilan dari Dalam Class* di bawah |
| Advice tidak berjalan pada object buatan `new` | Lihat bagian *Harus Bean Spring* di bawah |
| `NoSuchBeanDefinitionException: No qualifying bean of type '...Impl'` | Lihat bagian *Proxy dan Interface* di bawah |
| Controller tidak tercatat di aplikasi web | Aspect ada di konteks yang berbeda. Lihat [bab 13](/spring/springframework/aop/aop-di-aplikasi-web) |
| `package org.aspectj.lang.annotation does not exist` saat kompilasi | Dependency `aspectjweaver` belum ditambahkan |
| Urutan advice berubah-ubah | Pisahkan ke aspect berbeda dan beri `@Order` |
| `@AfterReturning` mengubah data tanpa diduga | Dokumentasikan, atau pindahkan logikanya ke tempat yang terlihat |

## 🔁 Pemanggilan dari Dalam Class

Tambahkan method yang memanggil `tambahAkun()` dari **dalam class yang sama**:

```java title="dao/AkunDao.java"
public void tambahBanyak() {
    System.out.println(getClass() + ": tambahBanyak() memanggil this.tambahAkun()");
    this.tambahAkun();
}
```

Dengan aspect dari [bab 3](/spring/springframework/aop/aspect-pertama-before) aktif, lalu `akunDao.tambahBanyak()` dipanggil dari luar:

```text title="Output"
class com.timposulabs.aopdemo.dao.AkunDao: tambahBanyak() memanggil this.tambahAkun()
class com.timposulabs.aopdemo.dao.AkunDao: MENGERJAKAN DATABASE: menambah akun
```

Tidak ada baris `@Before`, padahal `tambahAkun()` dipanggil. Sebabnya: advice dijalankan oleh **proxy**, sedangkan `this.tambahAkun()` memanggil object asli secara langsung dan **melewati proxy**. Ini batasan Spring AOP yang berbasis proxy.

Solusinya: pindahkan method yang ingin diberi advice ke bean lain, lalu panggil lewat bean itu.

## 🫥 Harus Bean Spring

Pada percobaan, `new AkunDao().tambahAkun()` **tidak** menjalankan advice. Spring AOP hanya berlaku untuk bean yang dibuat Spring, karena hanya bean itu yang dibungkus proxy. Ini salah satu perbedaan dengan AspectJ, yang bisa menenun aspect ke object Java biasa.

## 🪞 Proxy dan Interface

Spring membuat proxy dengan dua cara. Bean yang **mengimplementasikan interface** dibungkus dengan proxy dari interface itu, sedangkan bean tanpa interface dibungkus dengan proxy subclass.

Misalkan ada `Notifikasi` (interface) dan `NotifikasiImpl` (class), dengan aspect yang mengenai `kirim()`:

```java
context.getBean(NotifikasiImpl.class);
```

```text title="Output"
org.springframework.beans.factory.NoSuchBeanDefinitionException: No qualifying bean of type 'com.timposulabs.aopdemo.service.NotifikasiImpl' available
```

Proxy-nya bertipe `Notifikasi`, bukan `NotifikasiImpl`. Solusi:

* **Ambil lewat interface**: `context.getBean(Notifikasi.class)` dan pada pemanggilnya `Notifikasi notifikasi`. Pada percobaan, advice berjalan.
* Atau paksa proxy berbasis class: `@EnableAspectJAutoProxy(proxyTargetClass = true)`. Dengan opsi ini, `getBean(NotifikasiImpl.class)` berhasil pada percobaan.

Itu sebabnya pada proyek peserta, controller menyuntikkan `PesertaService` (interface), bukan `PesertaServiceImpl`.

## ✅ Praktik yang Baik

* Gunakan aspect **secukupnya**. Aplikasi yang penuh aspect sulit diikuti.
* Sepakati dalam tim siapa yang membuat dan memasang aspect.
* Pakai pointcut yang **sempit**. Pointcut terlalu luas membuat aspect berjalan di tempat yang tidak diduga.
* Beri nama pointcut yang menjelaskan maksudnya, dan kelola di satu tempat.
* Pilih jenis advice yang **paling lemah** yang cukup untuk kebutuhan. Pakai `@Before` untuk mencatat, dan simpan `@Around` untuk kebutuhan yang memang membutuhkan kendali penuh.
* Jangan mencatat data sensitif.
* Jika kebutuhan melampaui kemampuan Spring AOP, pertimbangkan AspectJ.

## 🏋️ Latihan

1. Buat aspect yang mencatat durasi **setiap method service** pada proyek peserta, dengan `@Around`.
2. Buat aspect validasi sederhana: tolak pemanggilan `hapus` pada service jika `id` kurang dari 1, dengan melempar exception dari `@Before`.
3. Tambahkan aspect yang menghitung berapa kali setiap method DAO dipanggil, lalu cetak jumlahnya saat aplikasi berhenti.
4. Pasang `@Order` agar aspect validasi berjalan **sebelum** aspect logging.

## ➡️ Selanjutnya

Materi berikutnya pada kursus ini adalah **Maven**, alat build yang sudah Anda pakai sepanjang seri ini. Setelah itu, **Spring Security**.
