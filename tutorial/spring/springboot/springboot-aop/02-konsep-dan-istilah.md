---
sidebar_position: 2
title: 'Konsep dan Istilah AOP'
---

## 📖 Istilah Penting

| Istilah | Artinya |
| --- | --- |
| **Aspect** | Class yang berisi kode cross-cutting |
| **Advice** | Method di dalam aspect: **apa** yang dijalankan dan **kapan** |
| **Join point** | Titik dalam program yang bisa disisipi advice. Pada Spring AOP: **eksekusi method** |
| **Pointcut** | Aturan untuk memilih join point: advice berlaku **di mana** |
| **Target** | Object asli yang method-nya diberi advice |
| **Proxy** | Object pembungkus yang menjalankan advice lalu meneruskan panggilan ke target |
| **Weaving** | Proses menghubungkan aspect dengan kode target |

## ⏱️ Jenis Advice

| Anotasi | Dijalankan |
| --- | --- |
| `@Before` | Sebelum method |
| `@AfterReturning` | Setelah method **berhasil** |
| `@AfterThrowing` | Setelah method **melempar exception** |
| `@After` | Setelah method selesai, **berhasil atau gagal** (seperti `finally`) |
| `@Around` | **Membungkus** method: sebelum dan sesudah |

## 🪞 Cara Kerja: Proxy

Spring AOP tidak mengubah isi class Anda. Saat aplikasi berjalan, Spring membuat **proxy** dan memberikannya kepada pemakai bean.

```
Pemanggil ──▶ [ Proxy ] ──▶ advice ──▶ [ Target (object asli) ]
```

Pemanggil menulis kode seperti biasa dan tidak tahu ada proxy. Gambaran ini penting, karena [keterbatasan Spring AOP](/spring/springboot/springboot-aop/keterbatasan-proxy) berasal dari sini.

## ⚖️ Spring AOP dan AspectJ

**AspectJ** adalah framework AOP yang lengkap. **Spring AOP** lebih sederhana dan memakai sebagian dari AspectJ, yaitu anotasi (`@Aspect`) dan bahasa pointcut.

| | Spring AOP | AspectJ |
| --- | --- | --- |
| Join point | Hanya eksekusi method | Method, constructor, field, dan lainnya |
| Berlaku untuk | **Bean** yang dikelola Spring | Object Java apa pun |
| Weaving | Saat aplikasi berjalan, lewat proxy | Saat compile, setelah compile, atau saat class dimuat |
| Pengaturan | Sederhana | Butuh langkah tambahan |

Mulailah dengan **Spring AOP**. Pertimbangkan weaving AspectJ hanya jika kebutuhan Anda melampaui batasannya.

:::note
Di seri ini, library AspectJ dipakai untuk anotasi dan bahasa pointcut. Yang menjalankan advice tetap **proxy Spring**.
:::
