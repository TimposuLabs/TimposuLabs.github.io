---
sidebar_position: 6
title: 'Qualifier'
---

## 1️⃣ Tambah Implementasi Kedua

`SmsNotifikasi.java`:

```java
package com.timposulabs.core;

import org.springframework.stereotype.Component;

@Component
public class SmsNotifikasi implements Notifikasi {

    @Override
    public String kirim(String pesan) {
        return "SMS: " + pesan;
    }
}
```

Jalankan aplikasi. Hasilnya gagal start (path class dipersingkat):

```
Parameter 0 of constructor in com.timposulabs.core.NotifikasiController required a single bean, but 2 were found:
	- emailNotifikasi: defined in ...
	- smsNotifikasi: defined in ...
```

Ada dua kandidat, dan Spring tidak mau menebak.

:::warning
Jika implementasi baru tidak muncul di daftar, periksa apakah `@Component` sudah ditulis.
:::

## 2️⃣ `@Qualifier`

Sebutkan bean yang diinginkan:

```java
public NotifikasiController(@Qualifier("smsNotifikasi") Notifikasi notifikasi) {
    this.notifikasi = notifikasi;
}
```

Import: `org.springframework.beans.factory.annotation.Qualifier`.

Hasil `GET /kirim`:

```
SMS: Pesanan diterima
```

## 🏷️ Nama Bean

Untuk class ber-`@Component`, nama bean bawaan adalah **nama class dengan huruf pertama kecil**: `SmsNotifikasi` menjadi `smsNotifikasi`.

:::note
Jika **dua huruf pertama** nama class kapital, misalnya `SMSNotifikasi`, nama beannya tetap `SMSNotifikasi`.
:::

Nama bean bisa ditentukan sendiri:

```java
@Component("pos")
public class SmsNotifikasi implements Notifikasi {
```

Lalu dipanggil dengan `@Qualifier("pos")`.

Jika nama pada `@Qualifier` tidak dimiliki kandidat mana pun, aplikasi gagal start. Pesannya menampilkan `@Qualifier` yang dipakai pada bagian *"The injection point has the following annotations"*.

## 3️⃣ Dengan Setter Injection

```java
@Autowired
public void setNotifikasi(@Qualifier("smsNotifikasi") Notifikasi notifikasi) {
    this.notifikasi = notifikasi;
}
```

## 🔎 Nama Parameter Juga Bisa Menentukan

Pada project dengan `spring-boot-starter-parent`, kode berikut **berhasil** tanpa `@Qualifier`:

```java
public NotifikasiController(Notifikasi smsNotifikasi) {
    this.notifikasi = smsNotifikasi;
}
```

Jika ada beberapa kandidat dan tidak ada petunjuk lain, Spring mencocokkan **nama parameter** dengan nama bean. Ini membutuhkan opsi compiler `-parameters`, yang sudah diaktifkan oleh parent tersebut.

:::warning
Jangan jadikan ini cara utama. Mengganti nama variabel bisa mengubah bean yang disuntikkan, atau membuat aplikasi gagal start. Gunakan `@Qualifier` agar pilihannya terlihat jelas.
:::
