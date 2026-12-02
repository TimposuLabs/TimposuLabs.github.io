---
sidebar_position: 2
title: 'Istilah AOP, Spring AOP, dan AspectJ'
---

## 📖 Istilah

| Istilah | Arti |
| --- | --- |
| **Aspect** | Modul kode untuk logika lintas bidang. Berupa class Java |
| **Advice** | **Tindakan** yang dijalankan, dan **kapan** dijalankan |
| **Join point** | **Titik** saat eksekusi program tempat advice bisa diterapkan |
| **Pointcut** | Ekspresi yang menentukan **di mana** advice diterapkan |
| **Weaving** | Menghubungkan aspect ke object target sehingga menjadi *advised object* |

Semua istilah ini akan Anda pakai langsung pada bab-bab berikutnya.

## 🧭 Jenis Advice

| Advice | Dijalankan |
| --- | --- |
| `@Before` | **Sebelum** method berjalan |
| `@AfterReturning` | Setelah method **berhasil** selesai |
| `@AfterThrowing` | Setelah method **melempar exception** |
| `@After` | Setelah method selesai, **berhasil atau gagal**. Seperti blok `finally` |
| `@Around` | **Sebelum dan sesudah** method, dengan kendali penuh |

## 🧵 Jenis Weaving

| Jenis | Waktu | Catatan |
| --- | --- | --- |
| Compile-time | Saat kompilasi | Cepat, butuh langkah kompilasi tambahan |
| Post-compile | Setelah kompilasi | |
| Load-time | Saat class dimuat | |
| Runtime | Saat program berjalan | Yang dipakai Spring AOP. Paling lambat, tetapi selisihnya kecil |

## 🆚 Spring AOP dan AspectJ

Dua kerangka AOP utama untuk Java.

| | Spring AOP | AspectJ |
| --- | --- | --- |
| Cara kerja | **Proxy**, weaving saat runtime | Weaving saat kompilasi, setelah kompilasi, atau saat load |
| Join point | **Hanya method** | Method, constructor, dan field |
| Berlaku untuk | Hanya **bean** yang dibuat Spring | Object Java biasa apa pun |
| Kinerja | Ada biaya kecil | Lebih cepat |
| Kompleksitas | Sederhana | Sintaks pointcut cepat menjadi rumit |

Spring AOP adalah implementasi AOP yang **ringan**, tetapi cukup untuk kebutuhan umum aplikasi enterprise. Saran umum: **mulailah dengan Spring AOP**. Jika kebutuhan Anda melampaui batasnya, misalnya perlu join point pada constructor atau field, baru pindah ke AspectJ. Perpindahannya mudah karena Spring AOP memakai anotasi AspectJ.

## 🧩 Mengapa Tetap Perlu AspectJ?

Walaupun memakai Spring AOP, project tetap butuh JAR **AspectJ Weaver**. Spring AOP meminjam **anotasi** dan beberapa **class** dari AspectJ, misalnya `@Aspect`, `@Before`, dan bahasa pointcut-nya. Hanya sebagian AspectJ yang dipakai, bukan seluruhnya.

## 🗺️ Rencana Seri Ini

1. Membuat aspect dengan kode Java sungguhan.
2. Mengembangkan setiap jenis advice.
3. Membuat pointcut, dari yang sederhana hingga lanjutan.
4. Menerapkan semuanya ke proyek manajemen peserta.

## 🔗 Referensi

* [Dokumentasi Spring AOP](https://docs.spring.io/spring-framework/reference/core/aop.html)
* [AspectJ](https://eclipse.dev/aspectj/)
