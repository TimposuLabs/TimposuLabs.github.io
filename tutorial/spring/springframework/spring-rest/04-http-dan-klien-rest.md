---
sidebar_position: 4
title: 'HTTP dan Klien REST'
---

## 🔀 HTTP Method dan CRUD

REST paling umum dipakai lewat **HTTP**, sehingga method HTTP dipakai untuk operasi CRUD:

| HTTP method | Operasi CRUD | Arti |
| --- | --- | --- |
| `POST` | Create | Membuat entitas baru |
| `GET` | Read | Membaca daftar entitas, atau satu entitas |
| `PUT` | Update | Mengubah entitas yang sudah ada |
| `DELETE` | Delete | Menghapus entitas |

Seluruh proyek CRM pada bab 11 sampai 16 mengikuti tabel ini.

## 📨 Pesan Request

Klien mengirim *HTTP request message* ke server. Pesan ini punya tiga bagian:

| Bagian | Isi |
| --- | --- |
| **Request line** | Perintah HTTP: `GET`, `POST`, `DELETE`, dan lainnya |
| **Header** | *Metadata* request, yaitu informasi tambahan |
| **Body** | Isi pesan. Jika menambah entitas, datanya ada di sini sebagai JSON |

## 📩 Pesan Response

Server membalas dengan *HTTP response message*, juga tiga bagian:

| Bagian | Isi |
| --- | --- |
| **Response line** | Protokol server dan **kode status** (200, 404, 500, ...) |
| **Header** | *Metadata* respons, misalnya tipe konten dan panjang data |
| **Body** | Isi pesan. Misalnya daftar customer dalam JSON atau XML |

### Kode Status

| Rentang | Arti | Contoh |
| --- | --- | --- |
| 100-an | Informasi | |
| 200-an | Sukses | `200` OK |
| 300-an | Pengalihan | |
| 400-an | Kesalahan klien | `401` perlu autentikasi, `404` tidak ditemukan |
| 500-an | Kesalahan server | `500` internal server error |

## 🏷️ Tipe MIME

Format isi pesan dijelaskan oleh **tipe MIME** (*Multipurpose Internet Mail Extension*), dengan sintaks `tipe/subtipe`:

| MIME type | Arti |
| --- | --- |
| `text/html` | HTML. Browser merender tag-nya |
| `text/plain` | Teks biasa. Browser menampilkannya apa adanya |
| `application/json` | Data JSON |
| `application/xml` | Data XML |

Pada REST, tipe yang paling sering Anda temui adalah `application/json`. Klien membaca tipe ini untuk tahu cara memproses datanya.

## 🧰 Klien REST

Untuk menguji REST API kita butuh alat yang bisa mengirim request HTTP dan menampilkan responsnya. Pilihannya banyak:

| Alat | Jenis |
| --- | --- |
| **Postman** | Aplikasi dengan antarmuka grafis. Dipakai pada kursus, dan sangat umum di proyek nyata |
| **curl** | Alat baris perintah |
| Browser | Cukup untuk request `GET` sederhana |

Untuk `GET` sederhana, browser dan Postman setara. Untuk yang lebih lanjut, Postman jauh lebih nyaman: mengirim JSON lewat `POST` atau `PUT`, mengatur *content type*, mengirim header, dan autentikasi.

### Postman

Kursus memberi tugas: pasang Postman dari get.postman.com (ada paket gratis), pilih versi sesuai sistem operasi Anda. Langkah memasangnya sederhana dan tidak dibahas.

Dua hal yang akan Anda lakukan berulang kali di Postman:

* **Request `GET`/`DELETE`**: pilih method pada daftar di kiri kolom URL, isi URL, tekan **Send**.
* **Request `POST`/`PUT`**: pilih method, isi URL, buka tab **Body**, pilih **raw**, lalu pilih jenis **JSON** (`application/json`). Pengaturan ini membuat Postman mengirim header `Content-Type: application/json`.

### curl

Seri ini mengujinya dengan `curl`, supaya hasilnya bisa disalin dan ditampilkan di artikel. Padanannya:

```bash
# GET
curl -i http://localhost:8080/api/customers

# POST dengan body JSON
curl -i -X POST http://localhost:8080/api/customers \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Maria","lastName":"Gomez","email":"maria@timposulabs.com"}'
```

| Opsi `curl` | Fungsi |
| --- | --- |
| `-i` | Tampilkan header respons (termasuk kode status) |
| `-X POST` | Pilih HTTP method |
| `-H "Content-Type: application/json"` | Atur header request |
| `-d '...'` | Isi body request |

:::info Catatan
Langkah Postman pada bab ini mengikuti penjelasan kursus. Yang benar-benar dijalankan dan dicatat hasilnya pada seri ini adalah perintah `curl`.
:::

## ✅ Ringkasan

* `POST`, `GET`, `PUT`, `DELETE` untuk create, read, update, delete.
* Request dan response sama-sama punya baris awal, header, dan body.
* Kode status 2xx sukses, 4xx salah di klien, 5xx salah di server.
* `application/json` adalah tipe MIME untuk data JSON.
* Untuk menguji: Postman atau `curl`.
