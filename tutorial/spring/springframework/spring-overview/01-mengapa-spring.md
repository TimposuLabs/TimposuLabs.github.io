---
sidebar_position: 1
title: 'Mengapa Spring?'
---

## 🏛️ Latar Belakang: J2EE

**J2EE** (kemudian bernama Java EE, sekarang **Jakarta EE**) adalah kumpulan spesifikasi untuk aplikasi Java skala perusahaan: Servlet, JSP, web service, messaging, dan lainnya.

Salah satu bagiannya, **Enterprise JavaBeans (EJB)**, pada versi-versi awal dikenal **rumit**:

* Satu komponen membutuhkan beberapa class dan interface.
* Banyak konfigurasi XML.
* Sulit diuji tanpa application server.

## 🌱 Lahirnya Spring

Menurut dokumentasi resminya, Spring muncul pada **2003** sebagai jawaban atas kerumitan spesifikasi J2EE awal.

Gagasan utamanya: komponen aplikasi cukup berupa **POJO** (*Plain Old Java Object*), yaitu class Java biasa yang tidak wajib mewarisi class atau mengimplementasikan interface khusus milik framework.

## 🎯 Apa yang Ditawarkan?

| Tujuan | Caranya |
| --- | --- |
| Pengembangan yang ringan | Memakai class Java biasa |
| Komponen yang longgar keterikatannya | **Dependency Injection**: ketergantungan diberikan dari luar |
| Menghindari kode berulang untuk urusan lintas bagian | **AOP** dan layanan deklaratif, misalnya transaksi |
| Mengurangi *boilerplate* | Class pembantu, misalnya untuk JDBC dan messaging |

### Contoh Keterikatan

Tanpa Dependency Injection, class membuat sendiri apa yang dibutuhkannya:

```java
public class LayananPesanan {
    private final PengirimEmail pengirim = new PengirimEmail();
}
```

Untuk mengganti email dengan SMS, class ini harus diubah. Dengan Dependency Injection, kebutuhannya diterima dari luar:

```java
public class LayananPesanan {
    private final PengirimPesan pengirim;

    public LayananPesanan(PengirimPesan pengirim) {
        this.pengirim = pengirim;
    }
}
```

`PengirimPesan` adalah interface. Spring bisa bertugas membuat object dan menyambungkannya.

## ⚖️ Spring dan Jakarta EE

Keduanya **bukan lawan mutlak**. Versi Java EE yang lebih baru sudah jauh lebih sederhana daripada J2EE awal, dan juga memiliki dependency injection. Spring sendiri **memakai sebagian spesifikasi Jakarta EE**, misalnya Servlet dan JPA, tanpa mengadopsi seluruh platformnya.

Pilihan di dunia kerja biasanya ditentukan oleh kebutuhan project dan keahlian tim. Banyak konsep yang bisa dipindahkan dari yang satu ke yang lain.

## 🔗 Referensi

* [Spring Framework Overview](https://docs.spring.io/spring-framework/reference/overview.html)
