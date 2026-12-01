---
sidebar_position: 1
title: 'Konsep REST, JSON, dan HTTP'
---

## 🌐 REST API

Aplikasi sering perlu saling bertukar data. Misalnya aplikasi toko di ponsel meminta daftar produk ke server. **REST** (*REpresentational State Transfer*) adalah gaya arsitektur yang umum dipakai untuk ini, biasanya di atas HTTP.

* **Tidak terikat bahasa.** Server Java bisa melayani client JavaScript, Swift, Python, dan lainnya.
* **Format data bebas**, tetapi **JSON** paling umum dipakai.

Istilah *REST API*, *RESTful API*, dan *REST web service* sering dipakai bergantian.

## 🧾 JSON

**JSON** (*JavaScript Object Notation*) adalah format teks untuk menyimpan dan bertukar data. Walaupun namanya menyebut JavaScript, JSON bisa dipakai bahasa apa pun.

```json
{
  "id": 7,
  "nama": "Buku Tulis",
  "harga": 5000,
  "tersedia": true,
  "diskon": null,
  "pemasok": {
    "nama": "CV Maju",
    "kota": "Makassar"
  },
  "label": ["sekolah", "kantor"]
}
```

| Tipe | Penulisan |
| --- | --- |
| Object | `{ ... }` berisi pasangan `"nama": nilai` |
| Array | `[ ... ]` |
| String | Selalu memakai tanda kutip ganda |
| Number | Tanpa tanda kutip |
| Boolean | `true` atau `false` |
| Kosong | `null` |

Nama properti **selalu** memakai tanda kutip ganda. Object boleh bersarang.

## 📨 HTTP

Client mengirim **request**, server membalas dengan **response**.

| Bagian | Request | Response |
| --- | --- | --- |
| Baris awal | Method dan path | Versi protokol dan **status code** |
| Header | Informasi tentang request | Informasi tentang response |
| Body | Data yang dikirim (jika ada) | Data balasan (jika ada) |

### Method untuk CRUD

| Method | Operasi umum |
| --- | --- |
| `POST` | **Create**: membuat data baru |
| `GET` | **Read**: membaca data |
| `PUT` | **Update**: mengganti data secara utuh |
| `PATCH` | **Update**: mengubah sebagian data |
| `DELETE` | **Delete**: menghapus data |

### Status Code

| Rentang | Arti | Contoh |
| --- | --- | --- |
| `1xx` | Informasi | `100` |
| `2xx` | Berhasil | `200 OK`, `201 Created`, `204 No Content` |
| `3xx` | Pengalihan | `302` |
| `4xx` | Kesalahan dari sisi client | `400`, `401`, `403`, `404`, `405`, `409`, `415` |
| `5xx` | Kesalahan di server | `500` |

### Content Type

Header `Content-Type` memberi tahu format body, dengan pola `tipe/subtipe`:

| Content Type | Isi |
| --- | --- |
| `text/plain` | Teks biasa |
| `text/html` | HTML |
| `application/json` | JSON |
| `application/xml` | XML |

## 🧰 Alat untuk Mencoba

| Alat | Kegunaan |
| --- | --- |
| Browser | Praktis untuk request `GET` sederhana |
| `curl` | Command line, mendukung semua method |
| Postman | GUI, nyaman untuk mengatur header dan body |

Di Postman, untuk mengirim JSON pilih **Body → raw → JSON**, sehingga header `Content-Type: application/json` diatur otomatis.

Contoh `curl` di seri ini ditulis untuk terminal macOS, Linux, atau **Git Bash**:

```bash
curl -i -X POST http://localhost:8080/api/produk \
  -H 'Content-Type: application/json' \
  -d '{"nama":"Lem","kategori":"alat-tulis","harga":6000,"stok":20}'
```

`-i` menampilkan status dan header response. Aturan tanda kutip di Command Prompt dan PowerShell berbeda, jadi di Windows lebih mudah memakai Git Bash atau Postman.
