---
sidebar_position: 5
title: 'Pointcut: Parameter'
---

Bagian parameter pada `execution` juga punya pola.

## ✳️ Pola Parameter

| Pola | Mencocokkan |
| --- | --- |
| `()` | Method **tanpa** parameter |
| `(*)` | Method dengan **tepat satu** parameter bertipe apa pun |
| `(..)` | Method dengan **nol atau lebih** parameter bertipe apa pun |
| `(com.timposulabs.aopdemo.Akun)` | Tepat satu parameter bertipe `Akun` |
| `(com.timposulabs.aopdemo.Akun, ..)` | Parameter pertama `Akun`, lalu nol atau lebih parameter lain |

Untuk class buatan sendiri, tulis **nama lengkap** beserta paketnya.

## 🧩 Class Akun

Buat class `Akun` sederhana, sebagai parameter untuk dicoba:

```java title="Akun.java"
package com.timposulabs.aopdemo;

public class Akun {

    private String nama;
    private String tingkat;

    public Akun() {
    }

    public Akun(String nama, String tingkat) {
        this.nama = nama;
        this.tingkat = tingkat;
    }

    public String getNama() {
        return nama;
    }

    public void setNama(String nama) {
        this.nama = nama;
    }

    public String getTingkat() {
        return tingkat;
    }

    public void setTingkat(String tingkat) {
        this.tingkat = tingkat;
    }

    @Override
    public String toString() {
        return "Akun{nama='" + nama + "', tingkat='" + tingkat + "'}";
    }
}
```

Tambahkan method berparameter pada `AkunDao`, dengan flag `vip` sebagai parameter kedua:

```java title="dao/AkunDao.java"
public void tambahAkun(Akun akun, boolean vip) {
    System.out.println(getClass() + ": MENGERJAKAN DATABASE: menambah akun " + akun.getNama());
}
```

Tambahkan juga import `com.timposulabs.aopdemo.Akun`. Sekarang `AkunDao` punya dua method `tambahAkun`: satu tanpa parameter dan satu dengan dua parameter.

## 🔍 Aspect

```java title="aspect/DemoLoggingAspect.java"
@Aspect
@Component
public class DemoLoggingAspect {

    @Before("execution(* tambah*(com.timposulabs.aopdemo.Akun))")
    public void p1() {
        System.out.println("=====>>> [p1] tambah*(Akun)");
    }

    @Before("execution(* tambah*(com.timposulabs.aopdemo.Akun, boolean))")
    public void p2() {
        System.out.println("=====>>> [p2] tambah*(Akun, boolean)");
    }

    @Before("execution(* tambah*(com.timposulabs.aopdemo.Akun, ..))")
    public void p3() {
        System.out.println("=====>>> [p3] tambah*(Akun, ..)");
    }

    @Before("execution(* tambah*(..))")
    public void p4() {
        System.out.println("=====>>> [p4] tambah*(..)");
    }

    @Before("execution(* com.timposulabs.aopdemo.dao.*.*(..))")
    public void p5() {
        System.out.println("=====>>> [p5] semua method di paket dao");
    }
}
```

Aplikasi utama memanggil empat method:

```java title="Aplikasi.java"
akunDao.tambahAkun();
akunDao.tambahAkun(new Akun("Budi", "Emas"), true);
anggotaDao.tambahAnggota();
anggotaDao.tidur();
```

## 📊 Hasil Percobaan

| Method yang dipanggil | Advice yang berjalan |
| --- | --- |
| `AkunDao.tambahAkun()` | p4, p5 |
| `AkunDao.tambahAkun(akun, true)` | p2, p3, p4, p5 |
| `KeanggotaanDao.tambahAnggota()` | p4, p5 |
| `KeanggotaanDao.tidur()` | p5 |

Perhatikan:

* **p1** `(Akun)` tidak cocok dengan siapa pun. Pola itu menuntut **tepat satu** parameter, sedangkan `tambahAkun(akun, true)` punya dua.
* **p2** cocok persis dengan `(Akun, boolean)`.
* **p3** cocok karena `..` menerima parameter tambahan setelah `Akun`.
* **p4** `(..)` cocok dengan semua method berawalan `tambah`, dengan jumlah parameter berapa pun.
* **p5** memakai `*.*(..)`: **semua class**, **semua method**, **semua parameter** di paket `dao`. Inilah pola yang paling sering dipakai, karena menandai satu lapisan aplikasi.

Pola `execution(* com.timposulabs.aopdemo.dao.*.*(..))` dibaca: return type apa pun, di paket `dao`, class apa pun, method apa pun, parameter apa pun.
