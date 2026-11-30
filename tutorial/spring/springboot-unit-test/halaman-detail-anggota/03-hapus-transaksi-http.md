---
sidebar_position: 3
title: 'Menghapus Transaksi lewat HTTP'
---

Seperti pada penghapusan anggota, transaksi dihapus dengan **`POST`**, bukan `GET`.

## 🔴 Red

```java
@Test
void hapusTransaksiLewatHttp() throws Exception {
    assertTrue(repository.findById(1).isPresent(), "Data awal harus ada");

    mockMvc.perform(post("/transaksi/{id}/hapus", 1))
            .andExpect(status().is3xxRedirection())
            .andExpect(redirectedUrl("/anggota/1"));

    assertTrue(repository.findById(1).isEmpty());
}

@Test
void hapusTransaksiYangTidakAdaLewatHttp() throws Exception {
    mockMvc.perform(post("/transaksi/{id}/hapus", 0))
            .andExpect(status().isNotFound())
            .andExpect(view().name("tidak-ditemukan"));

    assertEquals(3, repository.count());
}
```

## 🟢 Green

```java
@PostMapping("/transaksi/{id}/hapus")
public String hapus(@PathVariable("id") int id, HttpServletResponse response) {
    Optional<Integer> anggotaId = layananTransaksi.hapus(id);
    if (anggotaId.isEmpty()) {
        return tidakDitemukan(response);
    }
    return "redirect:/anggota/" + anggotaId.get();
}
```

Inilah gunanya `hapus()` mengembalikan `Optional<Integer>`: ID anggota dipakai untuk kembali ke halaman detail pemiliknya, dan `Optional` kosong menjadi `404`.

## ✅ Jalankan Semua Test

```bash
mvn clean test
```

```
Tests run: 60, Failures: 0, Errors: 0, Skipped: 0
```

Hasil tersebut terdiri dari 50 test dari materi sebelumnya dan 10 eksekusi test pada `DetailAnggotaControllerTest`.

## 🖥️ Coba di Browser

```bash
mvn spring-boot:run
```

Buka http://localhost:8080/anggota, daftarkan anggota, lalu klik namanya. Tambah dan hapus beberapa transaksi, dan perhatikan total serta rata-ratanya berubah.

:::note
Selama masih memakai H2 di memori, **semua data hilang** saat aplikasi dihentikan. H2 memang praktis untuk testing. Untuk menyimpan data secara permanen, gunakan database seperti MySQL.
:::

:::warning
Contoh ini **belum memiliki login**. Siapa pun yang bisa mengakses aplikasi dapat menghapus transaksi milik siapa saja. Aplikasi nyata memerlukan autentikasi dan otorisasi, misalnya dengan [Spring Security](/spring/springboot/springboot-mvc-security/init-project).
:::
