---
sidebar_position: 11
title: '@AfterReturning'
---

`@AfterReturning` berjalan setelah method **selesai tanpa exception**, dan bisa membaca nilai kembaliannya.

## ➕ Method Pencarian

Tambahkan dua method `cariSemua` ke `BukuRepository`. Parameter `gagal` dipakai untuk **mensimulasikan error** di bab berikutnya.

```java title="repository/BukuRepository.java"
package com.timposulabs.perpustakaan.repository;

import com.timposulabs.perpustakaan.model.Buku;
import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Repository;

@Repository
public class BukuRepository {

    private String lokasi = "Rak A";

    public void tambah() {
        System.out.println("  [BukuRepository] tambah()");
    }

    public void tambah(Buku buku, boolean referensi) {
        System.out.println("  [BukuRepository] tambah(buku, referensi)");
    }

    public boolean tambahStok() {
        System.out.println("  [BukuRepository] tambahStok()");
        return true;
    }

    public String getLokasi() {
        System.out.println("  [BukuRepository] getLokasi()");
        return lokasi;
    }

    public void setLokasi(String lokasi) {
        System.out.println("  [BukuRepository] setLokasi()");
        this.lokasi = lokasi;
    }

    public List<Buku> cariSemua() {
        return cariSemua(false);
    }

    public List<Buku> cariSemua(boolean gagal) {
        if (gagal) {
            throw new IllegalStateException("Koneksi katalog terputus");
        }
        return new ArrayList<>(List.of(
                new Buku("Laskar Pelangi", "Andrea Hirata"),
                new Buku("Bumi Manusia", "Pramoedya Ananta Toer")));
    }
}
```

## 📥 Membaca Hasil

```java title="aspect/HasilAspect.java"
package com.timposulabs.perpustakaan.aspect;

import com.timposulabs.perpustakaan.model.Buku;
import java.util.List;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class HasilAspect {

    @AfterReturning(
            pointcut = "execution(* com.timposulabs.perpustakaan.repository.BukuRepository.cariSemua(..))",
            returning = "hasil")
    public void setelahCari(JoinPoint joinPoint, List<Buku> hasil) {
        System.out.println(">> " + joinPoint.getSignature().toShortString()
                + " menghasilkan " + hasil);
    }
}
```

Nilai `returning = "hasil"` **harus sama** dengan nama parameter `hasil`.

Isi runner:

```java title="Isi runner"
System.out.println("Di runner : " + bukuRepository.cariSemua());
```

```text title="Output"
>> BukuRepository.cariSemua() menghasilkan [Laskar Pelangi (Andrea Hirata), Bumi Manusia (Pramoedya Ananta Toer)]
Di runner : [Laskar Pelangi (Andrea Hirata), Bumi Manusia (Pramoedya Ananta Toer)]
```

:::note Mengapa advice hanya sekali?
`cariSemua()` memanggil `cariSemua(true/false)`, dan keduanya cocok dengan pointcut. Panggilan kedua terjadi **di dalam object yang sama**, sehingga tidak melewati proxy. Penjelasannya ada di [keterbatasan proxy](/spring/springboot/springboot-aop/keterbatasan-proxy).
:::

## 🔎 Tipe Parameter Ikut Menyaring

Tipe parameter `returning` menentukan kecocokan. Pada percobaan, parameter bertipe `String` untuk method yang mengembalikan `List<Buku>` membuat advice **tidak dijalankan**, tanpa error. Gunakan `Object` untuk menerima tipe apa pun.

Jika method melempar exception, `@AfterReturning` **tidak berjalan**.

## ✏️ Mengubah Isi Hasil

Karena advice menerima **object yang sama** dengan yang akan diterima pemanggil, isinya bisa diubah. Ganti isi method `setelahCari`:

```java
for (Buku buku : hasil) {
    buku.setJudul(buku.getJudul().toUpperCase());
}
```

```text title="Output setelah diubah"
Di runner : [LASKAR PELANGI (Andrea Hirata), BUMI MANUSIA (Pramoedya Ananta Toer)]
```

Yang **tidak bisa**: mengganti object hasilnya. Menulis `hasil = ...` di dalam advice hanya mengganti variabel lokal. Pada percobaan dengan nilai `String`, pemanggil tetap menerima nilai asli. Untuk mengganti nilai kembalian, gunakan [`@Around`](/spring/springboot/springboot-aop/around).

:::warning
Mengubah data lewat aspect membuat perilaku aplikasi **membingungkan**. Developer yang membaca `cariSemua()` tidak akan menemukan kode yang mengubah judul. Gunakan dengan sangat hati-hati dan dokumentasikan.
:::
