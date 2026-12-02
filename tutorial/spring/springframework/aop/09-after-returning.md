---
sidebar_position: 9
title: '@AfterReturning'
---

`@AfterReturning` berjalan **setelah method selesai dengan sukses**, tanpa exception. Di sini Anda bisa membaca, bahkan mengubah, hasil yang dikembalikan.

## 🧰 Kegunaan

* **Logging** hasil, untuk keperluan debug atau audit.
* **Pasca-proses data**: memformat hasil ke format standar, atau memperkaya datanya.

## 🛠️ Langkah

1. Siapkan method yang mengembalikan data.
2. Panggil method itu dari aplikasi utama.
3. Tambahkan advice `@AfterReturning`.

## 1️⃣ Method yang Mengembalikan Data

Tambahkan pada `AkunDao`:

```java title="dao/AkunDao.java"
public List<Akun> cariAkun() {
    List<Akun> hasil = new ArrayList<>();
    hasil.add(new Akun("Madu", "Platinum"));
    hasil.add(new Akun("Luki", "Emas"));
    hasil.add(new Akun("Daffa", "Perak"));
    return hasil;
}
```

Tambahkan import `java.util.ArrayList` dan `java.util.List`.

## 2️⃣ Advice

```java title="aspect/DemoLoggingAspect.java"
package com.timposulabs.aopdemo.aspect;

import com.timposulabs.aopdemo.Akun;
import java.util.List;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class DemoLoggingAspect {

    @AfterReturning(
            pointcut = "execution(* com.timposulabs.aopdemo.dao.AkunDao.cariAkun())",
            returning = "hasil")
    public void setelahMengembalikanAkun(JoinPoint joinPoint, List<Akun> hasil) {
        System.out.println("\n=====>>> Menjalankan @AfterReturning pada method: " + joinPoint.getSignature());
        System.out.println("=====>>> hasil: " + hasil);
    }
}
```

| Atribut | Arti |
| --- | --- |
| `pointcut` | Method yang dituju. Sekarang berupa atribut bernama, karena ada atribut lain |
| `returning` | Nama **parameter advice** yang akan menampung nilai kembalian |

Nama pada `returning = "hasil"` harus **sama** dengan nama parameter method advice.

## 3️⃣ Aplikasi Utama

```java title="Aplikasi.java"
List<Akun> akun = akunDao.cariAkun();
System.out.println("\nProgram utama menerima: " + akun);
```

## ✏️ Mengubah Hasil

Karena advice menerima **referensi** ke list yang sama dengan yang akan diterima pemanggil, perubahannya ikut terlihat. Contoh: mengubah nama setiap akun menjadi huruf besar.

```java
@AfterReturning(
        pointcut = "execution(* com.timposulabs.aopdemo.dao.AkunDao.cariAkun())",
        returning = "hasil")
public void setelahMengembalikanAkun(JoinPoint joinPoint, List<Akun> hasil) {
    System.out.println("\n=====>>> Menjalankan @AfterReturning pada method: " + joinPoint.getSignature());
    System.out.println("=====>>> hasil: " + hasil);

    // mengubah data sebelum sampai ke pemanggil
    for (Akun akun : hasil) {
        akun.setNama(akun.getNama().toUpperCase());
    }
    System.out.println("=====>>> hasil setelah diubah: " + hasil);
}
```

```text title="Output"
=====>>> Menjalankan @AfterReturning pada method: List com.timposulabs.aopdemo.dao.AkunDao.cariAkun()
=====>>> hasil: [Akun{nama='Madu', tingkat='Platinum'}, Akun{nama='Luki', tingkat='Emas'}, Akun{nama='Daffa', tingkat='Perak'}]
=====>>> hasil setelah diubah: [Akun{nama='MADU', tingkat='Platinum'}, Akun{nama='LUKI', tingkat='Emas'}, Akun{nama='DAFFA', tingkat='Perak'}]

Program utama menerima: [Akun{nama='MADU', tingkat='Platinum'}, Akun{nama='LUKI', tingkat='Emas'}, Akun{nama='DAFFA', tingkat='Perak'}]
```

Program utama menerima nama berhuruf besar, padahal `AkunDao` tidak mengubah apa pun.

## ⚠️ Berhati-hatilah

* Mengubah data dari dalam aspect bersifat **tersembunyi**. Siapa pun yang membaca `AkunDao` tidak akan menduga datanya berubah. Pakai hanya jika memang perlu, dan dokumentasikan.
* Anda bisa **mengubah isi** object atau list, tetapi **tidak bisa mengganti** object yang dikembalikan dengan object lain. Untuk itu, pakai [`@Around`](/spring/springframework/aop/around).
* Advice ini **tidak berjalan jika method melempar exception**. Untuk kasus itu, pakai [`@AfterThrowing`](/spring/springframework/aop/after-throwing).
