---
sidebar_position: 2
title: 'Menambah Transaksi lewat HTTP'
---

## 🔴 Red

Tambahkan test untuk skenario **berhasil**:

```java
@Test
void tambahTransaksi() throws Exception {
    mockMvc.perform(post("/anggota/{id}/transaksi", 1)
                    .param("kategori", "BUKU")
                    .param("jumlah", "25000"))
            .andExpect(status().is3xxRedirection())
            .andExpect(redirectedUrl("/anggota/1"));

    assertEquals(2, repository.findByAnggotaIdAndKategori(1, Kategori.BUKU).size());
}
```

Test gagal karena endpoint belum ada:

```
Range for response status value 404 expected:<REDIRECTION> but was:<CLIENT_ERROR>
```

:::note
Status `404` di sini berasal dari Spring, karena belum ada mapping untuk URL tersebut. Bedakan dengan `404` yang sengaja dikirim aplikasi ketika data tidak ditemukan.
:::

## 🔴 Test untuk Skenario Gagal

```java
@Test
void tambahTransaksiUntukAnggotaYangTidakAda() throws Exception {
    mockMvc.perform(post("/anggota/{id}/transaksi", 0)
                    .param("kategori", "BUKU")
                    .param("jumlah", "25000"))
            .andExpect(status().isNotFound())
            .andExpect(view().name("tidak-ditemukan"));

    assertEquals(3, repository.count());
}

@ParameterizedTest(name = "kategori={0}, jumlah={1}")
@CsvSource({
        "BUKU,    0",
        "MAKANAN, 25000"
})
void tambahTransaksiTidakValid(String kategori, String jumlah) throws Exception {
    mockMvc.perform(post("/anggota/{id}/transaksi", 1)
                    .param("kategori", kategori)
                    .param("jumlah", jumlah))
            .andExpect(status().isBadRequest())
            .andExpect(view().name("tidak-valid"));

    assertEquals(3, repository.count());
}

@Test
void jumlahBukanAngka() throws Exception {
    mockMvc.perform(post("/anggota/{id}/transaksi", 1)
                    .param("kategori", "BUKU")
                    .param("jumlah", "abc"))
            .andExpect(status().isBadRequest());

    assertEquals(3, repository.count());
}
```

Setiap skenario gagal juga memeriksa bahwa **tidak ada data baru** yang tersimpan.

## 🟢 Green

Tambahkan ke `DetailAnggotaController`:

```java
@PostMapping("/anggota/{id}/transaksi")
public String tambah(@PathVariable("id") int id,
                     @RequestParam("kategori") String kategori,
                     @RequestParam("jumlah") int jumlah,
                     HttpServletResponse response) {
    if (!layananAnggota.terdaftar(id)) {
        return tidakDitemukan(response);
    }
    if (!layananTransaksi.catat(id, kategori, jumlah)) {
        response.setStatus(HttpStatus.BAD_REQUEST.value());
        return "tidak-valid";
    }
    return "redirect:/anggota/" + id;
}
```

Import:

```java
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
```

`templates/tidak-valid.html`:

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <title>Tidak Valid</title>
</head>
<body>
    <h2>Data transaksi tidak valid</h2>
    <a th:href="@{/anggota}">Kembali</a>
</body>
</html>
```

Semua test lulus ✅.

## 🤔 Mengapa `abc` Tidak Perlu Kode Tambahan?

Parameter `jumlah` bertipe `int`. Jika teks tidak bisa diubah menjadi angka, **Spring menolaknya dengan `400`** sebelum method controller dijalankan. Karena itu test `jumlahBukanAngka` tidak memeriksa nama view `tidak-valid`.

## ⚖️ Status yang Dipakai

| Kondisi | Status |
| --- | --- |
| Anggota tidak ada | `404 Not Found` |
| Data yang dikirim tidak valid | `400 Bad Request` |
| Berhasil | *Redirect* (`3xx`) |

Urutan pemeriksaan di controller menentukan status yang diterima: keberadaan anggota diperiksa **lebih dulu**.
