---
sidebar_position: 10
title: 'Pencarian dan Pengurutan'
---

Fitur tambahan yang di kursus ada pada sesi tanya jawab. Pengguna bisa mengetik kata untuk menyaring nama, dan mengklik judul kolom untuk mengurutkan.

## 📦 DAO

Gantikan `cariSemua()` dengan `cari(kata, urut)`:

```java title="dao/PesertaDao.java"
List<Peserta> cari(String kata, String urut);
```

```java title="dao/PesertaDaoImpl.java"
private static final Set<String> KOLOM_URUT = Set.of("namaDepan", "namaBelakang", "email");

@Override
public List<Peserta> cari(String kata, String urut) {
    String kolom = (urut != null && KOLOM_URUT.contains(urut)) ? urut : "namaBelakang";
    var session = sessionFactory.getCurrentSession();

    if (kata == null || kata.isBlank()) {
        return session
                .createSelectionQuery("from Peserta p order by p." + kolom, Peserta.class)
                .getResultList();
    }

    return session
            .createSelectionQuery(
                    "from Peserta p "
                            + "where lower(p.namaDepan) like :kata "
                            + "or lower(p.namaBelakang) like :kata "
                            + "order by p." + kolom,
                    Peserta.class)
            .setParameter("kata", "%" + kata.trim().toLowerCase() + "%")
            .getResultList();
}
```

Tambahkan import `java.util.Set`.

## 🧱 Dua Cara Menyusun Query

| Bagian | Cara | Alasan |
| --- | --- | --- |
| Kata pencarian | **Parameter** `:kata` | Nilai dari pengguna tidak pernah menjadi bagian perintah query |
| Nama kolom urut | **Daftar putih** (`KOLOM_URUT`) | Parameter tidak bisa dipakai untuk nama kolom |

Nama kolom untuk `order by` tidak bisa berupa parameter, jadi disisipkan sebagai teks. Karena itu nilai dari pengguna **harus dicocokkan dengan daftar yang diizinkan** dulu. Nilai yang tidak dikenal diganti dengan `namaBelakang`.

Pada percobaan, `?urut=id; drop table peserta` hanya menghasilkan daftar berurutan biasa, dan tabelnya aman. Kata `' or 1=1 --` dianggap sebagai teks pencarian biasa, sehingga tidak ada baris yang cocok.

:::danger Jangan menyambung teks dari pengguna ke query
Jangan pernah menulis `"... where nama = '" + kata + "'"`. Itulah **SQL injection**. Selalu pakai parameter untuk nilai, dan daftar putih untuk nama kolom.
:::

## 🪤 Jebakan: Set.of dan null

`Set.of(...).contains(null)` melempar `NullPointerException`. Saat parameter `urut` tidak dikirim, nilainya `null`, sehingga pemeriksaan `urut != null` di depan **wajib**. Pada percobaan, tanpa pemeriksaan itu halaman daftar langsung error 500 pada kunjungan pertama, yang tidak membawa parameter apa pun.

## 🔧 Service dan Controller

Ubah `PesertaService` dan `PesertaServiceImpl` menjadi:

```java
List<Peserta> cari(String kata, String urut);
```

```java
@Override
@Transactional(readOnly = true)
public List<Peserta> cari(String kata, String urut) {
    return pesertaDao.cari(kata, urut);
}
```

Di controller, method `daftar` menerima dua parameter opsional:

```java title="controller/PesertaController.java"
@GetMapping("/daftar")
public String daftar(
        @RequestParam(required = false) String kata,
        @RequestParam(required = false) String urut,
        Model model) {
    model.addAttribute("daftarPeserta", pesertaService.cari(kata, urut));
    model.addAttribute("kata", kata);
    return "daftar-peserta";
}
```

`required = false` membuat parameter boleh tidak ada. Nama parameter diambil dari nama variabel, karena `pom.xml` mengaktifkan `<parameters>true</parameters>`. `kata` dikirim kembali ke view agar kotak pencarian tetap terisi.

## 🖼️ Halaman Daftar Lengkap

Berikut `daftar-peserta.jsp` versi akhir, berisi semua fitur:

```html title="webapp/WEB-INF/views/daftar-peserta.jsp"
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<!DOCTYPE html>
<html>
<head>
    <title>Daftar Peserta</title>
    <link rel="stylesheet" href="<c:url value='/resources/css/style.css'/>">
</head>
<body>
    <div class="wadah">
        <h1>Daftar Peserta</h1>

        <a class="tombol" href="<c:url value='/peserta/tambah'/>">Tambah Peserta</a>

        <form class="cari" method="get" action="<c:url value='/peserta/daftar'/>">
            <input type="text" name="kata" value="<c:out value='${kata}'/>" placeholder="Cari nama">
            <button type="submit" class="tombol">Cari</button>
        </form>

        <table>
            <tr>
                <c:url var="urutDepan" value="/peserta/daftar">
                    <c:param name="kata" value="${kata}"/>
                    <c:param name="urut" value="namaDepan"/>
                </c:url>
                <c:url var="urutBelakang" value="/peserta/daftar">
                    <c:param name="kata" value="${kata}"/>
                    <c:param name="urut" value="namaBelakang"/>
                </c:url>
                <th><a href="${urutDepan}">Nama Depan</a></th>
                <th><a href="${urutBelakang}">Nama Belakang</a></th>
                <th>Email</th>
                <th>Aksi</th>
            </tr>
            <c:forEach var="p" items="${daftarPeserta}">
                <tr>
                    <td><c:out value="${p.namaDepan}"/></td>
                    <td><c:out value="${p.namaBelakang}"/></td>
                    <td><c:out value="${p.email}"/></td>
                    <td>
                        <c:url var="linkUbah" value="/peserta/ubah">
                            <c:param name="id" value="${p.id}"/>
                        </c:url>
                        <a href="${linkUbah}">Ubah</a>

                        <form class="sebaris" method="post" action="<c:url value='/peserta/hapus'/>"
                              onsubmit="return confirm('Hapus peserta ini?');">
                            <input type="hidden" name="id" value="${p.id}">
                            <button type="submit" class="tautan">Hapus</button>
                        </form>
                    </td>
                </tr>
            </c:forEach>
        </table>
    </div>
</body>
</html>
```

Dua hal yang perlu dicatat:

* Judul kolom menjadi tautan yang membawa `kata` dan `urut`, sehingga mengurutkan tidak menghapus hasil pencarian.
* Kotak pencarian memakai `<c:out>`. Pada percobaan, masukan `"><b>` tampil sebagai teks di dalam kotak, tidak merusak halaman.

## 🧪 Hasil Percobaan

Dengan data contoh yang ditambah beberapa peserta:

| Alamat | Hasil |
| --- | --- |
| `/peserta/daftar` | Semua, urut nama belakang |
| `/peserta/daftar?urut=namaDepan` | Semua, urut nama depan |
| `/peserta/daftar?kata=AN` | Baris yang namanya memuat `an`, tanpa membedakan huruf besar kecil |

:::note Karakter % dan _
Pada `like`, `%` dan `_` berarti "karakter apa saja". Pada percobaan, pencarian `%` menampilkan **semua** baris. Untuk pencarian nama itu tidak berbahaya, tetapi jika perilaku ini tidak diinginkan, *escape* kedua karakter itu sebelum dikirim ke query.
:::
