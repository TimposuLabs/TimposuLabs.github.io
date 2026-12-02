---
sidebar_position: 9
---

# AOP (Aspect-Oriented Programming)

## 🤔 Apa itu AOP?

Logging, pemeriksaan keamanan, dan transaksi dibutuhkan di banyak tempat, tetapi bukan inti dari logika bisnis. Menulisnya berulang di setiap class membuat kode kotor dan sulit diubah. **AOP** memisahkan logika semacam itu ke satu tempat, lalu menerapkannya ke banyak method lewat konfigurasi.

Spring memakai AOP di balik layar untuk `@Transactional`, yang sudah Anda pakai pada [proyek Spring MVC dan Hibernate](/spring/springframework/proyek-spring-hibernate/service-dan-transaksi).

## ✍️ Materi

1. Masalah yang diselesaikan AOP.
2. Istilah AOP, Spring AOP, dan AspectJ.
3. Aspect pertama dengan `@Before`.
4. Pointcut: nama method dan return type.
5. Pointcut: parameter.
6. Deklarasi dan kombinasi pointcut.
7. Mengatur urutan aspect.
8. Membaca argumen dengan `JoinPoint`.
9. `@AfterReturning`.
10. `@AfterThrowing`.
11. `@After`.
12. `@Around`.
13. AOP di aplikasi web.
14. Ringkasan dan troubleshooting.

## 📚 Studi Kasus

Project mandiri dengan `AkunDao`, `KeanggotaanDao`, dan `LayananRamalanLalulintas`, lalu diterapkan pada proyek **manajemen peserta** dari seri sebelumnya.

## 💻 Prasyarat

* [Spring dengan Anotasi](/spring/springframework/spring-anotasi)
* [Spring dengan Konfigurasi Java](/spring/springframework/spring-java-config)
* [Proyek Spring MVC dan Hibernate](/spring/springframework/proyek-spring-hibernate), untuk bab 13.

Kode dicoba dengan Spring Framework **7.1.0** dan AspectJ Weaver **1.9.27**.
