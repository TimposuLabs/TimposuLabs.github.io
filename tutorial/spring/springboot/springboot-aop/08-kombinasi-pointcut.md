---
sidebar_position: 8
title: 'Menggabungkan Pointcut'
---

Kita ingin memberi advice pada semua method repository, **kecuali getter dan setter**.

## 🔗 Operator Logika

| Operator | Artinya |
| --- | --- |
| `&&` | Keduanya harus cocok |
| `\|\|` | Salah satu cocok |
| `!` | Kebalikan |

## ➕ Tambah Getter dan Setter

```java title="repository/BukuRepository.java"
package com.timposulabs.perpustakaan.repository;

import com.timposulabs.perpustakaan.model.Buku;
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
}
```

## 🧱 Susun dari Bagian Kecil

```java title="aspect/LoggingAspect.java"
package com.timposulabs.perpustakaan.aspect;

import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.annotation.Pointcut;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class LoggingAspect {

    @Pointcut("execution(* com.timposulabs.perpustakaan.repository.*.*(..))")
    private void lapisanRepository() {}

    @Pointcut("execution(* com.timposulabs.perpustakaan.repository.*.get*(..))")
    private void getter() {}

    @Pointcut("execution(* com.timposulabs.perpustakaan.repository.*.set*(..))")
    private void setter() {}

    @Pointcut("lapisanRepository() && !(getter() || setter())")
    private void repositoryTanpaAksesor() {}

    @Before("repositoryTanpaAksesor()")
    public void catatLog() {
        System.out.println(">> Log");
    }
}
```

Isi runner:

```java title="Isi runner"
bukuRepository.tambah();
bukuRepository.setLokasi("Rak B");
bukuRepository.getLokasi();
anggotaRepository.tambah();
```

```text title="Output"
>> Log
  [BukuRepository] tambah()
  [BukuRepository] setLokasi()
  [BukuRepository] getLokasi()
>> Log
  [AnggotaRepository] tambah()
```

`setLokasi` dan `getLokasi` **tetap dijalankan**, hanya tidak diberi advice.

:::note
Pola `get*` dan `set*` hanya melihat **awalan nama**. Method bisnis yang kebetulan bernama `getLaporanBulanan` juga akan dikecualikan.
:::
