---
sidebar_position: 1
title: 'IoC dan Dependency Injection'
---

## ⚠️ Masalahnya

Misalkan sebuah controller membuat sendiri objek yang dibutuhkannya:

```java
public class PesananController {

    private final EmailNotifikasi notifikasi = new EmailNotifikasi();
}
```

Kode ini jalan, tetapi:

* Mengganti email dengan SMS berarti **mengubah controller**.
* Controller sulit diuji tanpa ikut menjalankan pengiriman sungguhan.
* Jika `EmailNotifikasi` membutuhkan objek lain, controller juga harus tahu cara merakitnya.

## 🔄 Inversion of Control (IoC)

Dengan **IoC**, urusan membuat dan mengelola objek **dipindahkan** dari kode kita ke pihak lain. Di Spring, pihak itu adalah **Spring container** (`ApplicationContext`). Anggap saja ia pabrik objek.

## 💉 Dependency Injection (DI)

Objek yang dibutuhkan sebuah class disebut **dependency**. Dengan **DI**, dependency **diberikan dari luar**:

```java
public class PesananController {

    private final Notifikasi notifikasi;

    public PesananController(Notifikasi notifikasi) {
        this.notifikasi = notifikasi;
    }
}
```

Controller sekarang hanya tahu *interface* `Notifikasi`. Container yang menentukan dan memberikan implementasinya.

| Tugas container | Konsep |
| --- | --- |
| Membuat dan mengelola objek | Inversion of Control |
| Menyambungkan dependency | Dependency Injection |

## 🫘 Bean

Objek yang dikelola Spring container disebut **bean**. Isinya objek Java biasa. Yang membedakan adalah siapa yang mengelolanya.

## ⚙️ Cara Mengonfigurasi Container

| Cara | Keterangan |
| --- | --- |
| XML | Cara lama, masih bisa ditemui di project lama |
| Anotasi, misalnya `@Component` | Dipakai di sebagian besar seri ini |
| Kode Java dengan `@Bean` | Dibahas di materi [Java Config Bean](/spring/springboot/spring-core/java-config-bean) |

## 🔌 Autowiring

**Autowiring** adalah cara Spring mencari bean yang cocok lalu menyuntikkannya. Pencarian dimulai dari **tipe**, baik class maupun interface. Jika hanya ada satu bean bertipe `Notifikasi`, bean itu yang dipakai. Bagaimana jika ada lebih dari satu? Jawabannya ada di materi [Qualifier](/spring/springboot/spring-core/qualifier).

## ⚖️ Jenis Injection

| Jenis | Kapan dipakai |
| --- | --- |
| **Constructor injection** | Dependency **wajib**. Pilihan utama |
| **Setter injection** | Dependency **opsional** |
| **Field injection** | Tidak disarankan |
