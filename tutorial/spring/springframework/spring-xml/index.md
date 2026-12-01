---
sidebar_position: 2
---

# Spring dengan Konfigurasi XML

## 🤔 Apa yang Dipelajari?

Dua fungsi utama **Spring container**:

1. **Inversion of Control (IoC)**: membuat dan mengelola object.
2. **Dependency Injection (DI)**: menyambungkan object dengan object lain yang dibutuhkannya.

Di seri ini keduanya diatur lewat **file XML**.

## 📜 Mengapa Belajar XML?

Spring bisa dikonfigurasi dengan **XML**, **anotasi**, atau **kode Java**. XML adalah cara yang paling awal dan banyak ditemui pada aplikasi lama. Untuk project baru, anotasi dan konfigurasi Java umumnya lebih dipilih.

Mempelajari XML tetap berguna: Anda bisa merawat aplikasi lama, dan konfigurasinya memperlihatkan dengan gamblang apa yang dilakukan container.

## ✍️ Materi

1. Inversion of Control.
2. Spring container dan bean pertama.
3. Constructor injection.
4. Setter injection.
5. Menyuntikkan nilai.
6. Nilai dari file properties.
7. Bean scope.
8. Lifecycle bean.
9. Troubleshooting.

## 📚 Studi Kasus

Kita membuat **layanan kurir**. Aplikasi harus bisa mengganti jenis kurir, misalnya motor atau mobil, tanpa mengubah kode yang memakainya.

## 💻 Persiapan

Siapkan project `spring-dasar` dari [Project Pertama dengan Maven](/spring/springframework/spring-overview/project-pertama). `pom.xml` tidak perlu diubah.

* File Java ditaruh di `src/main/java/com/timposulabs/springdasar/`.
* File XML dan properties ditaruh di `src/main/resources/`. Buat folder ini jika belum ada.

Setiap bab dijalankan dengan perintah yang sama:

```bash
mvn -q compile exec:java
```

Kode di seri ini dicoba dengan Spring Framework **7.1.0**.
