---
sidebar_position: 5
title: 'Encapsulation'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu melindungi data dengan access modifier dan method.
:::

## 📌 Pengertian Encapsulation
Encapsulation adalah konsep dalam OOP yang digunakan untuk **membungkus data (attribute) dan method dalam satu class**, serta membatasi akses langsung ke data tersebut.

Tujuannya:
- Melindungi data (data hiding)
- Mengontrol akses
- Menjaga integritas data

## 🔐 Access Modifier

Access modifier digunakan untuk mengatur tingkat akses suatu class, method, atau attribute. Class tingkat atas hanya bisa `public` atau default.

### 🔹`private`
Hanya bisa diakses dalam class yang sama.

```java
class User {
    private String nama;
}
```

### 🔹`protected`
Bisa diakses dalam package yang sama, dan oleh subclass di package lain melalui pewarisan.

```java
class User {
    protected String nama;
}
```

### 🔹`public`
Bisa diakses dari mana saja.

```java
class User {
    public String nama;
}
```

### 🔹default (tanpa modifier)
Hanya bisa diakses dalam package yang sama.

```java
class User {
    String nama;
}
```


### 📊 Ringkasan Akses Anggota Class

| Modifier | Class yang sama | Package yang sama | Subclass di package lain | Class lain di package lain |
| --- | :---: | :---: | :---: | :---: |
| `private` | ✅ | ❌ | ❌ | ❌ |
| default | ✅ | ✅ | ❌ | ❌ |
| `protected` | ✅ | ✅ | ✅ (lewat pewarisan) | ❌ |
| `public` | ✅ | ✅ | ✅ | ✅ |

Tabel ini mengasumsikan class yang memiliki anggota tersebut juga dapat diakses. Pengelompokan class ke package dibahas pada materi [Package dan Import](/java/java-dasar/package-import).

## 🔁 Getter dan Setter

Getter dan Setter digunakan untuk mengakses dan mengubah nilai attribute private.

```java
class User {
    private String nama;

    // getter
    public String getNama() {
        return nama;
    }

    // setter
    public void setNama(String nama) {
        this.nama = nama;
    }
}
```

## 🔧 Contoh Implementasi Encapsulation

```java
class User {
    private String nama;

    public void setNama(String nama) {
        this.nama = nama;
    }

    public String getNama() {
        return nama;
    }
}

public class Main {
    public static void main(String[] args) {
        User user = new User();
        user.setNama("Ucup");

        System.out.println(user.getNama());
    }
}
```

📌 Output:
```
Ucup
```

## 🛡️ Validasi: Alasan Utama Encapsulation

Getter dan setter tanpa aturan belum banyak melindungi data. Method yang **bermakna** dapat menjaga agar object selalu dalam keadaan valid.

```java
class Rekening {
    private long saldo;

    public long getSaldo() {
        return saldo;
    }

    public void setor(long jumlah) {
        if (jumlah <= 0) {
            throw new IllegalArgumentException("Jumlah harus lebih dari 0");
        }
        saldo += jumlah;
    }

    public boolean tarik(long jumlah) {
        if (jumlah <= 0 || jumlah > saldo) {
            return false;
        }
        saldo -= jumlah;
        return true;
    }
}

public class Main {
    public static void main(String[] args) {
        Rekening rekening = new Rekening();
        rekening.setor(100_000);

        System.out.println(rekening.tarik(150_000));
        System.out.println(rekening.tarik(40_000));
        System.out.println(rekening.getSaldo());
    }
}
```

📌 Output:
```text
false
true
60000
```

Tidak ada `setSaldo()`, sehingga saldo hanya bisa berubah lewat aturan `setor` dan `tarik`. Contoh ini sederhana dan belum menangani *overflow* atau akses bersamaan. `throw` dibahas pada materi [Exception Handling](./09-exception-handling.md).

## 🚀 Keuntungan Encapsulation

- Data lebih aman (tidak bisa diakses langsung)
- Kontrol penuh terhadap perubahan data
- Kode lebih terstruktur
- Mudah maintenance
- Mendukung prinsip OOP lainnya

## 🧠 Best Practice dalam Encapsulation

- Gunakan `private` untuk attribute
- Sediakan getter atau setter hanya jika diperlukan
- Validasi data di constructor dan method yang mengubah data
- Hindari expose field secara langsung
- Gunakan immutable object jika memungkinkan

## Latihan

1. Tambahkan method `transfer` pada contoh `Rekening`. Pastikan aturannya tetap terjaga.
2. Buat class `Nilai` yang hanya menerima angka 0 sampai 100.

## Ringkasan

Buat data `private`, lalu sediakan hanya akses yang diperlukan dan selalu menjaga data tetap valid.

## 🎯 Penutup

Encapsulation adalah konsep penting dalam OOP untuk menjaga keamanan dan integritas data, serta membuat kode lebih rapi dan terstruktur.
