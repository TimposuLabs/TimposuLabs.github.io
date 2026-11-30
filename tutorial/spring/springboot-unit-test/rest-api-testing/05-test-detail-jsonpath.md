---
sidebar_position: 5
title: 'Detail Anggota dan JsonPath'
---

## 🔴 Red

```java
@Test
void detailAnggota() throws Exception {
    mockMvc.perform(get("/api/anggota/{id}", 1))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value(1))
            .andExpect(jsonPath("$.nama").value("Aco"))
            .andExpect(jsonPath("$.totalBelanja").value(265000))
            .andExpect(jsonPath("$.daftarTransaksi", hasSize(3)))
            .andExpect(jsonPath("$.daftarTransaksi[?(@.kategori == 'BUKU')].jumlah",
                    contains(50000)));
}

@Test
void detailAnggotaYangTidakAda() throws Exception {
    mockMvc.perform(get("/api/anggota/{id}", 0))
            .andExpect(status().isNotFound())
            .andExpect(jsonPath("$.pesan").value("Anggota tidak ditemukan"));
}

@Test
void idBukanAngka() throws Exception {
    mockMvc.perform(get("/api/anggota/{id}", "abc"))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.status").value(400));
}
```

## 🟢 Green

```java
@GetMapping("/anggota/{id}")
public RingkasanAnggota detail(@PathVariable("id") int id) {
    return layananTransaksi.ringkasan(id)
            .orElseThrow(() -> new DataTidakDitemukanException("Anggota tidak ditemukan"));
}
```

`ringkasan()` mengembalikan `Optional`, sehingga kasus data tidak ditemukan cukup diubah menjadi exception dengan `orElseThrow`.

:::note
Demi ringkasnya contoh, record `RingkasanAnggota` dikembalikan langsung, dan di dalamnya masih ada entity `Transaksi`. Pada aplikasi nyata, buat juga DTO untuk transaksi, dengan alasan yang sama seperti `AnggotaResponse`.
:::

## 🔎 Mengapa Memakai Filter?

Ekspresi ini mencari transaksi berdasarkan **isinya**, bukan posisinya:

```
$.daftarTransaksi[?(@.kategori == 'BUKU')].jumlah
```

Query pengambilan transaksi tidak menentukan urutan, sehingga `$.daftarTransaksi[0]` **tidak dijamin** selalu transaksi yang sama.

Hasil filter selalu berupa **daftar**, walaupun hanya satu yang cocok. Karena itu dipakai `contains(50000)`, bukan `value(50000)`.

:::tip
Saat test JsonPath gagal, tambahkan `.andDo(print())` untuk melihat JSON yang sebenarnya dikirim.
:::
