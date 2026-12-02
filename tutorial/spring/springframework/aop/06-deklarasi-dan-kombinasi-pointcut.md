---
sidebar_position: 6
title: 'Deklarasi dan Kombinasi Pointcut'
---

## 😕 Masalah: Pointcut yang Diulang

Pada bab sebelumnya, setiap advice menulis ekspresinya sendiri. Jika dua advice memakai pointcut yang sama, menyalin ekspresi itu merepotkan: mengubahnya berarti mengubah semua salinan.

Solusinya: **deklarasikan pointcut sekali**, lalu pakai di banyak advice.

## 1️⃣ Mendeklarasikan Pointcut

```java title="aspect/DemoLoggingAspect.java"
@Pointcut("execution(* com.timposulabs.aopdemo.dao.*.*(..))")
private void paketDao() {
}
```

`@Pointcut` dipasang pada sebuah method **kosong**. Nama method-nya menjadi **nama pointcut**, dan isinya tidak dipakai.

## 2️⃣ Memakainya pada Advice

```java
@Before("paketDao()")
public void sebelumMethodDao() {
    System.out.println("\n=====>>> Menjalankan @Before pada method DAO");
}

@Before("paketDao()")
public void catatAnalitikApi() {
    System.out.println("=====>>> Mencatat analitik API");
}
```

Kedua advice memakai pointcut yang sama. Mengubah `paketDao()` cukup di satu tempat.

## 🔗 Mengombinasikan Pointcut

Pointcut bisa digabung dengan operator logika:

| Operator | Arti |
| --- | --- |
| `&&` | **Dan**: kedua pointcut harus cocok |
| `\|\|` | **Atau**: salah satu cocok |
| `!` | **Bukan**: kebalikannya |

**Kasus**: terapkan advice ke semua method DAO, **kecuali** getter dan setter. Getter dan setter terlalu sering dipanggil dan tidak menarik untuk dicatat.

Tambahkan getter dan setter pada `AkunDao`:

```java title="dao/AkunDao.java"
private String nama;
private String kodeLayanan;

public String getNama() {
    System.out.println(getClass() + ": getNama()");
    return nama;
}

public void setNama(String nama) {
    System.out.println(getClass() + ": setNama()");
    this.nama = nama;
}

public String getKodeLayanan() {
    System.out.println(getClass() + ": getKodeLayanan()");
    return kodeLayanan;
}

public void setKodeLayanan(String kodeLayanan) {
    System.out.println(getClass() + ": setKodeLayanan()");
    this.kodeLayanan = kodeLayanan;
}
```

Lalu aspect-nya:

```java title="aspect/DemoLoggingAspect.java"
@Aspect
@Component
public class DemoLoggingAspect {

    @Pointcut("execution(* com.timposulabs.aopdemo.dao.*.*(..))")
    private void paketDao() {
    }

    @Pointcut("execution(* com.timposulabs.aopdemo.dao.*.get*(..))")
    private void getter() {
    }

    @Pointcut("execution(* com.timposulabs.aopdemo.dao.*.set*(..))")
    private void setter() {
    }

    @Pointcut("paketDao() && !(getter() || setter())")
    private void paketDaoTanpaGetterSetter() {
    }

    @Before("paketDaoTanpaGetterSetter()")
    public void sebelumMethodDao() {
        System.out.println("\n=====>>> Menjalankan @Before pada method DAO");
    }

    @Before("paketDaoTanpaGetterSetter()")
    public void catatAnalitikApi() {
        System.out.println("=====>>> Mencatat analitik API");
    }
}
```

Baca `paketDao() && !(getter() || setter())` sebagai: *semua method DAO, tetapi bukan getter maupun setter.*

## ▶️ Uji

```java title="Aplikasi.java"
akunDao.tambahAkun();
akunDao.setNama("foobar");
akunDao.getNama();
anggotaDao.tambahAnggota();
```

```text title="Output"
-- tambahAkun()
=====>>> Mencatat analitik API
=====>>> Menjalankan @Before pada method DAO
class com.timposulabs.aopdemo.dao.AkunDao: MENGERJAKAN DATABASE: menambah akun

-- setNama()
class com.timposulabs.aopdemo.dao.AkunDao: setNama()

-- getNama()
class com.timposulabs.aopdemo.dao.AkunDao: getNama()

-- anggotaDao.tambahAnggota()
=====>>> Mencatat analitik API
=====>>> Menjalankan @Before pada method DAO
class com.timposulabs.aopdemo.dao.KeanggotaanDao: MENGERJAKAN DATABASE: menambah anggota
```

(Baris `-- ...` hanyalah judul yang dicetak program uji.) `tambahAkun()` dan `tambahAnggota()` terkena advice, sedangkan `setNama()` dan `getNama()` tidak.

Perhatikan urutan pada output: `catatAnalitikApi` berjalan **lebih dulu** daripada `sebelumMethodDao`, padahal ditulis setelahnya. Dua advice pada pointcut yang sama tidak punya urutan yang terjamin. Cara mengaturnya dibahas pada [bab berikutnya](/spring/springframework/aop/urutan-aspect).

## 🌍 Pointcut yang Dipakai Bersama

`private` cukup selama pointcut dipakai di aspect yang sama. Untuk dipakai oleh **beberapa aspect**, jadikan `public` dan letakkan di class tersendiri, seperti pada bab berikutnya.
