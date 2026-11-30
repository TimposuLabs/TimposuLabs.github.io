---
sidebar_position: 1
title: 'Pengenalan REST API Testing'
---

## 🤔 Apa Bedanya dengan MVC Biasa?

Controller halaman web mengembalikan **nama view**. Sebaliknya, `@RestController` mengembalikan **data**, umumnya berupa JSON.

Alat yang dipakai tetap [MockMvc](/spring/springboot-unit-test/mvc-controller-testing/pengenalan-mockmvc), tetapi yang diperiksa berbeda:

| Controller halaman | REST controller |
| --- | --- |
| Status | Status |
| Nama view dan model | **Content type** |
| Isi HTML | **Isi JSON** |

## 🔎 JsonPath

**JsonPath** adalah cara mengambil bagian tertentu dari JSON. Library ini sudah ikut dalam `spring-boot-starter-test`.

Misalnya untuk JSON berikut:

```json
{
  "id": 1,
  "nama": "Aco",
  "daftarTransaksi": [
    { "id": 1, "kategori": "BUKU", "jumlah": 50000 },
    { "id": 2, "kategori": "ALAT_TULIS", "jumlah": 15000 }
  ]
}
```

| Ekspresi | Hasil |
| --- | --- |
| `$` | Seluruh JSON (elemen *root*) |
| `$.nama` | `"Aco"` |
| `$.daftarTransaksi` | Seluruh array transaksi |
| `$.daftarTransaksi[0].jumlah` | `50000` |
| `$.daftarTransaksi[?(@.kategori == 'BUKU')].jumlah` | **Daftar** jumlah dari transaksi berkategori `BUKU` |

Jika JSON berupa array, `$[0]` mengambil elemen pertama.

## 🎯 Studi Kasus

Kita membuat REST API untuk anggota dan transaksi, memakai service yang sudah teruji:

| Request | Fungsi | Berhasil |
| --- | --- | --- |
| `GET /api/anggota` | Daftar anggota | `200` |
| `POST /api/anggota` | Mendaftarkan anggota | `201` |
| `GET /api/anggota/{id}` | Detail dan ringkasan belanja | `200` |
| `DELETE /api/anggota/{id}` | Menghapus anggota | `204` |
| `POST /api/anggota/{id}/transaksi` | Menambah transaksi | `201` |
| `DELETE /api/transaksi/{id}` | Menghapus transaksi | `204` |
