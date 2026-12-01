---
sidebar_position: 10
title: 'Lifecycle Bean'
---

## 🔁 Perjalanan Sebuah Bean

1. Objek dibuat (constructor).
2. Dependency disuntikkan.
3. Spring melakukan pemrosesan internal.
4. **Method inisialisasi** kita dijalankan.
5. Bean siap dipakai.
6. Saat container ditutup, **method pembersihan** kita dijalankan.

Langkah 4 dan 6 adalah tempat menambahkan kode sendiri, misalnya membuka dan menutup koneksi, file, atau socket.

## 1️⃣ `@PostConstruct` dan `@PreDestroy`

`KoneksiGudang.java`:

```java
package com.timposulabs.core;

import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import org.springframework.stereotype.Component;

@Component
public class KoneksiGudang {

    public KoneksiGudang() {
        System.out.println("1. Constructor");
    }

    @PostConstruct
    public void buka() {
        System.out.println("2. @PostConstruct: membuka koneksi");
    }

    @PreDestroy
    public void tutup() {
        System.out.println("3. @PreDestroy: menutup koneksi");
    }
}
```

Nama method bebas. Perannya ditentukan oleh anotasi. Perhatikan package-nya adalah `jakarta.annotation`.

## 2️⃣ Hasil

Saat aplikasi start:

```
1. Constructor
2. @PostConstruct: membuka koneksi
```

Saat aplikasi dihentikan secara normal:

```
3. @PreDestroy: menutup koneksi
```

:::warning
`@PreDestroy` tidak berjalan jika proses dimatikan paksa, misalnya dengan `kill -9`, atau saat komputer kehilangan daya. Tombol berhenti di sebagian IDE juga bisa mematikan paksa. Jika pesannya tidak muncul, coba jalankan lewat terminal lalu tekan `Ctrl + C`.
:::

:::tip
Mengapa tidak menaruh semuanya di constructor? Saat `@PostConstruct` dipanggil, semua injeksi sudah selesai, termasuk lewat setter dan field. Di dalam constructor, injeksi jenis tersebut belum terjadi.
:::

## ⚠️ Catatan untuk Prototype

Tambahkan `@Scope("prototype")` pada `KoneksiGudang`, lalu buat class yang memintanya:

```java
@Component
public class Pemakai {

    public Pemakai(KoneksiGudang koneksi) {
    }
}
```

Import `@Scope`: `org.springframework.context.annotation.Scope`.

Hasilnya, pesan `1` dan `2` muncul, tetapi pesan `3` **tidak pernah muncul**, walaupun aplikasi dihentikan secara normal.

| Callback | Singleton | Prototype |
| --- | --- | --- |
| Inisialisasi | Dipanggil | Dipanggil |
| Pembersihan | Dipanggil | **Tidak dipanggil** |

Untuk prototype, Spring membuat dan menyerahkan objeknya, lalu tidak mengelolanya lagi. **Kode pemakai** yang harus melepaskan resource-nya.

:::note
Tanpa class `Pemakai`, tidak ada pesan sama sekali, karena prototype baru dibuat saat diminta.
:::

Setelah percobaan, hapus `Pemakai` dan `@Scope` tersebut.
