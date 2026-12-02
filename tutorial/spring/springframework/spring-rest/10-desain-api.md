---
sidebar_position: 10
title: 'Desain API'
---

Sebelum membangun proyek CRM, kita rancang dulu API-nya. Pada proyek nyata, pertanyaan awalnya: **siapa yang akan memakai API ini, dan bagaimana mereka memakainya?** Desain mengikuti kebutuhan itu.

## 🗺️ Proses Desain

1. Tinjau **kebutuhan** API.
2. Tentukan **resource** (entitas) utama.
3. Tentukan **aksi** pada resource itu dengan **HTTP method**.

## 1️⃣ Tinjau Kebutuhan

Bayangkan email dari atasan: *"Buat REST API untuk sistem CRM kita."* Ini sistem yang sama dengan aplikasi CRM sebelumnya, tetapi kini disajikan lewat REST, bukan Spring MVC. Kliennya harus bisa:

* mengambil **daftar customer**,
* mengambil **satu customer** berdasarkan ID,
* **menambah** customer baru,
* **mengubah** customer,
* **menghapus** customer.

Itu berarti dukungan CRUD penuh.

## 2️⃣ Tentukan Resource Utama

Cari **kata benda yang paling menonjol** pada kebutuhan. Di sini jelas: **customer**.

Konvensinya memakai bentuk **jamak**: `customers`. Jadi alamat dasarnya:

```
/api/customers
```

Konvensi jamak bukan aturan wajib, tetapi umum dipakai.

## 3️⃣ Aksi Lewat HTTP Method

| HTTP method | Alamat | Aksi |
| --- | --- | --- |
| `POST` | `/api/customers` | Membuat customer baru |
| `GET` | `/api/customers` | Mengambil daftar customer |
| `GET` | `/api/customers/{customerId}` | Mengambil satu customer |
| `PUT` | `/api/customers` | Mengubah customer |
| `DELETE` | `/api/customers/{customerId}` | Menghapus customer |

`{customerId}` adalah *path variable* (atau *path parameter*), dibahas pada [bab `@PathVariable`](/spring/springframework/spring-rest/path-variable). Untuk `POST` dan `PUT`, data customer dikirim sebagai **JSON di body request**.

## 🚫 Anti-pattern

Jangan menaruh **aksi (kata kerja)** di alamat:

| ❌ Jangan | ✅ Gunakan |
| --- | --- |
| `/api/customersList` | `GET /api/customers` |
| `/api/addCustomer` | `POST /api/customers` |
| `/api/updateCustomer` | `PUT /api/customers` |
| `/api/deleteCustomer` | `DELETE /api/customers/{customerId}` |

Alamat hanya menyebut **nama resource**. Aksinya dibawa oleh **HTTP method**. Itulah praktik terbaik pada proyek nyata.

## 🌐 API Nyata dari Perusahaan Lain

Pola yang sama dipakai API besar.

### PayPal: Invoicing

| Operasi | Method |
| --- | --- |
| Membuat invoice | `POST` |
| Daftar invoice | `GET` |
| Satu invoice (dengan ID invoice) | `GET` |
| Mengubah invoice (dengan ID invoice) | `PUT` |
| Menghapus invoice (dengan ID invoice) | `DELETE` |

### GitHub: Repositories

| Operasi | Method dan alamat |
| --- | --- |
| Membuat repository | `POST /user/repos` |
| Daftar repository | `GET /user/repos` |
| Satu repository | `GET /repos/:owner/:repo` |
| Menghapus repository | `DELETE /repos/:owner/:repo` |

Penulisan `:owner` dan `:repo` adalah gaya lain untuk path variable, setara dengan kurung kurawal.

### Salesforce: Industries API

Salesforce satu bidang dengan CRM kita: ambil semua *individual* dengan `GET`, ambil satu dengan `GET` plus ID, buat dengan `POST`, ubah dengan `PUT`.

Satu perbedaan kecil: Salesforce memakai nama **tunggal** (`individual`), bukan jamak. Konvensi jamak tidak mutlak, dan tiap API boleh sedikit berbeda. Pola umumnya tetap sama: **resource di alamat, aksi di HTTP method**.

## ✅ Ringkasan

* Mulai dari kebutuhan, lalu cari kata benda utama sebagai **resource**.
* Gunakan nama **jamak** untuk alamat: `/api/customers`.
* Gunakan **HTTP method** untuk aksi: `POST`, `GET`, `PUT`, `DELETE`.
* Jangan menaruh kata kerja di alamat.

Pada bab-bab berikutnya, kita mewujudkan desain ini menjadi kode.
