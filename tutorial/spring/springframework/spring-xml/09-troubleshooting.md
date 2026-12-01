---
sidebar_position: 9
title: 'Troubleshooting dan Ringkasan'
---

## 🔍 Cara Membaca Error Spring

Dengan `mvn -q compile exec:java`, cari baris `[ERROR]` yang memuat `An exception occurred while executing the Java class`. Teks sesudahnya adalah **pesan** dari exception.

Untuk melihat rantai penyebab lengkap beserta nama class exception, tambahkan opsi `-e`:

```bash
mvn -q -e compile exec:java
```

Lalu cari **`Caused by` yang paling bawah**. Contoh dari percobaan, saat `name="lokasi"` salah ketik menjadi `lokasii` (dipendekkan):

```text
Caused by: org.springframework.beans.NotWritablePropertyException: Invalid property 'lokasii' of bean class [com.timposulabs.springdasar.Gudang]: Bean property 'lokasii' is not writable or has an invalid setter method. Did you mean 'lokasi'?
```

Baris paling bawah itu menyebut akar masalahnya, bahkan memberi saran perbaikan. Nama bean dan file yang bermasalah ada pada pesan di atasnya.

## 💥 Error yang Sering Muncul

Potongan pesan berikut berasal dari percobaan dengan Spring 7.1.0. Nama bean dan class menyesuaikan.

| Potongan pesan | Periksa |
| --- | --- |
| `class path resource [hilang.xml] cannot be opened because it does not exist` | Nama file, dan lokasinya di `src/main/resources` |
| `No bean named 'kurirku' available` | `id` pada `getBean` dan di XML, termasuk huruf besar kecil |
| `Cannot find class [...]` | Atribut `class`, nama package harus lengkap |
| `expected to be of type ... but was actually of type ...` | Tipe yang diminta di `getBean` |
| `No default constructor found` | Class membutuhkan parameter, tetapi `<constructor-arg>` tidak ditulis |
| `Cannot resolve reference to bean 'tidakAda'` | Nilai `ref` tidak cocok dengan `id` mana pun |
| `Bean property 'warna' is not writable or has an invalid setter method` | Setter untuk `<property name="...">` |
| `Failed to convert property value ... For input string` | Tipe nilai pada `value` |
| `Could not resolve placeholder` | Key di file properties |
| `Bean name 'kurir' is already used` | Dua bean memakai `id` yang sama |
| `Could not find an init method named` | Nama dan parameter method init |

## 📋 Ringkasan XML

| Kebutuhan | Penulisan |
| --- | --- |
| Daftarkan bean | `<bean id="..." class="..."/>` |
| Constructor injection | `<constructor-arg ref="..."/>` atau `value="..."` |
| Setter injection | `<property name="..." ref="..."/>` atau `value="..."` |
| Muat file properties | `<context:property-placeholder location="classpath:..."/>` |
| Nilai dengan bawaan | `${key:bawaan}` |
| Scope | `scope="singleton"` atau `scope="prototype"` |
| Tunda pembuatan singleton | `lazy-init="true"` |
| Lifecycle | `init-method="..."` dan `destroy-method="..."` |

## 🏋️ Latihan

1. Buat `KurirKapal` dengan constructor injection, lalu pakai tanpa mengubah baris yang memanggil `antar()`.
2. Buat implementasi `PenyediaPromo` kedua, lalu ganti hanya lewat XML.
3. Pindahkan lokasi `Gudang` ke file properties.
4. Jalankan `Gudang` dengan `scope="prototype"`, lalu bandingkan output-nya.

## 🔗 Referensi

* [Dokumentasi resmi: Spring IoC Container](https://docs.spring.io/spring-framework/reference/core/beans.html)
