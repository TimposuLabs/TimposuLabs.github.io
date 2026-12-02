---
sidebar_position: 9
title: 'Menghapus Peserta'
---

## ⚠️ Mengapa Bukan Link Biasa?

Kursus lama menghapus data lewat tautan `GET`, misalnya `/customer/delete?customerId=3`. Cara itu **tidak aman**:

* Browser, mesin pencari, dan *prefetch* bisa membuka tautan `GET` tanpa sepengetahuan pengguna.
* Halaman lain bisa memicu penghapusan hanya dengan memasang gambar atau tautan ke alamat itu.

Prinsipnya: **`GET` hanya untuk membaca**. Perubahan data memakai `POST`.

## 🗑️ Tombol Hapus

Di `daftar-peserta.jsp`, tambahkan formulir kecil di dalam sel `Aksi`, setelah tautan Ubah:

```html
<form class="sebaris" method="post" action="<c:url value='/peserta/hapus'/>"
      onsubmit="return confirm('Hapus peserta ini?');">
    <input type="hidden" name="id" value="${p.id}">
    <button type="submit" class="tautan">Hapus</button>
</form>
```

* Tombol diberi gaya `tautan`, sehingga tampil seperti tautan biasa.
* `onsubmit` menampilkan kotak konfirmasi. Jika pengguna memilih batal, formulir tidak dikirim.

## 🎮 Method hapus

```java title="controller/PesertaController.java"
@PostMapping("/hapus")
public String hapus(@RequestParam("id") int id) {
    pesertaService.hapus(id);
    return "redirect:/peserta/daftar";
}
```

Pada percobaan, mengirim `POST` menghasilkan:

```text title="Output terminal"
Hibernate: select p1_0.id,... from peserta p1_0 where p1_0.id=?
Hibernate: delete from peserta where id=?
```

Sedangkan membuka `/peserta/hapus?id=3` lewat `GET` ditolak dengan **HTTP 405** (*Method Not Allowed*), dan data tidak berubah. Itulah gunanya membatasi metode dengan `@PostMapping`.

## 🛡️ Masih Ada Celah

Dengan `POST` saja, halaman jahat tetap bisa membuat formulir yang mengirim `POST` ke aplikasi Anda saat pengguna masuk. Serangan itu disebut **CSRF**. Aplikasi sungguhan membutuhkan perlindungan CSRF dan login, yang dibahas pada materi Spring Security.

:::info Dua langkah di DAO
Method `hapus` di DAO mencari object dengan `find` dulu, karena `remove` hanya menerima object yang dikelola. Jika `id` tidak ditemukan, tidak ada yang dihapus dan tidak terjadi error.
:::
