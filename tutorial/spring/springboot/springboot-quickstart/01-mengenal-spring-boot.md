---
sidebar_position: 1
title: 'Mengenal Spring Boot'
---

## 🤔 Masalah yang Diselesaikan

[Spring Framework](/spring/springframework) sangat lengkap, tetapi menyiapkan aplikasi web hanya dengan Spring Framework butuh banyak keputusan:

* Library apa saja yang dibutuhkan, dan versi mana yang saling cocok?
* Komponen apa yang harus dikonfigurasi agar request bisa diproses?
* Server apa yang dipakai, dan bagaimana cara memasang aplikasinya?

**Spring Boot** menjawabnya dengan menyediakan pengaturan bawaan yang masuk akal. Kita cukup mengubah bagian yang memang berbeda.

## 🧩 Tiga Fitur Inti

| Fitur | Manfaat |
| --- | --- |
| **Starter** | Satu dependency membawa sekumpulan library yang saling cocok |
| **Auto-configuration** | Komponen dikonfigurasi otomatis berdasarkan library di *classpath* dan properti yang diisi |
| **Server tertanam** | Server (bawaan: Tomcat) menjadi bagian dari aplikasi, sehingga cukup dijalankan dengan `java -jar` |

## ⚙️ Contoh Auto-configuration

Saat starter web ditambahkan, Spring Boot melihat library web di *classpath*, lalu menyiapkan server Tomcat, komponen Spring MVC, dan konversi objek Java ke JSON. Untuk semua itu, kita tidak perlu menulis konfigurasi sendiri.

Auto-configuration juga bisa **mengalah** pada konfigurasi kita. Pada materi [Mengamankan Actuator](/spring/springboot/springboot-quickstart/mengamankan-actuator), kita membuat aturan keamanan sendiri, lalu aturan itu menggantikan aturan bawaan.

## ❓ Salah Paham yang Sering Terjadi

* **Spring Boot bukan pengganti Spring.** Di dalamnya tetap Spring Framework.
* **Spring Boot tidak menulis logika aplikasi kita.** Yang diotomatisasi adalah konfigurasi umum.
* **Server tertanam bukan hanya untuk development.** File JAR yang sama bisa dijalankan di server.
