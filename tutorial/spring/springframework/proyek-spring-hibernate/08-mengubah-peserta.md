---
sidebar_position: 8
title: 'Mengubah Peserta'
---

Mengubah data memakai **formulir yang sama** dengan menambah, hanya saja formulirnya sudah terisi.

## 🔗 Tautan Ubah

Di `daftar-peserta.jsp`, tambahkan kolom `Aksi` pada baris judul:

```html
<th>Aksi</th>
```

Lalu satu sel pada setiap baris, di dalam `<c:forEach>`:

```html
<td>
    <c:url var="linkUbah" value="/peserta/ubah">
        <c:param name="id" value="${p.id}"/>
    </c:url>
    <a href="${linkUbah}">Ubah</a>
</td>
```

`<c:param>` menyusun parameter dan melakukan *encoding* otomatis. Hasilnya, misalnya, `/peserta/ubah?id=1`.

## 🎮 Method ubah

```java title="controller/PesertaController.java"
@GetMapping("/ubah")
public String ubah(@RequestParam("id") int id, Model model) {
    Peserta peserta = pesertaService.cariById(id);
    if (peserta == null) {
        return "redirect:/peserta/daftar";
    }
    model.addAttribute("peserta", peserta);
    return "form-peserta";
}
```

Object `Peserta` dari database dikirim ke formulir, sehingga kolomnya **terisi** (*prepopulate*). Kolom tersembunyi `id` ikut terisi.

Jika `id` tidak ada, misalnya karena pengguna mengetik alamat sembarangan, pada percobaan controller mengalihkan kembali ke daftar tanpa error.

## 💾 Menyimpan Perubahan

Tidak ada kode baru. `POST /peserta/simpan` yang sama menangani keduanya, dan `merge` membedakan lewat `id`:

| Kondisi | `id` | SQL |
| --- | --- | --- |
| Peserta baru | `null` | `insert` |
| Peserta lama | Terisi | `select`, lalu `update` |

```text title="Output terminal saat mengubah"
Hibernate: select p1_0.id,... from peserta p1_0 where p1_0.id=?
Hibernate: update peserta set email=?,nama_belakang=?,nama_depan=? where id=?
```

`select` muncul karena `merge` mengambil kondisi terkini dari database sebelum menyalin nilai dari formulir.

:::warning Hati-hati dengan kolom yang tidak ada di formulir
`merge` menyalin **semua** property object kiriman formulir. Jika `Peserta` punya kolom lain yang tidak ada di formulir, misalnya tanggal daftar, nilainya di object kiriman adalah `null`, dan **akan menimpa** nilai di database.

Untuk entity seperti itu, ambil dulu object dari database, salin hanya field yang boleh diubah, lalu simpan. Pola ini lebih aman, dan lebih tepat dilakukan di service.
:::

Setelah disimpan, controller mengalihkan ke daftar, dan perubahan langsung terlihat.
