---
sidebar_position: 15
title: 'Mengubah Customer (PUT)'
---

## 🎯 Sasaran

| Request | Hasil |
| --- | --- |
| `PUT /api/customers` dengan data customer **termasuk `id`** | Customer dengan ID itu diperbarui, respons berisi data terbaru |

Klien mengirim `id` untuk memberi tahu **customer mana** yang diubah, ditambah data barunya (`firstName`, `lastName`, `email`). Server mengembalikan data yang sama sebagai konfirmasi.

## 💻 Kode

Tambahkan pada `CustomerRestController`:

```java title="rest/CustomerRestController.java (tambahan)"
// PUT "/customers": ubah customer yang sudah ada
@PutMapping("/customers")
public Customer updateCustomer(@RequestBody Customer theCustomer) {

    customerService.saveCustomer(theCustomer);

    return theCustomer;
}
```

Impor `PutMapping` dari `org.springframework.web.bind.annotation`.

Berbeda dengan `POST`, di sini `id` **tidak** dikosongkan. Karena `id` terisi, DAO mengambil jalur **`merge`** (update). Itu sebabnya `id` pada JSON wajib benar.

## ▶️ Uji

Sebelum diubah, customer ID 1 adalah David Adams. Ubah menjadi Daniel Vega:

```bash
curl -s -X PUT http://localhost:8080/api/customers \
  -H "Content-Type: application/json" \
  -d '{"id":1,"firstName":"Daniel","lastName":"Vega","email":"daniel@timposulabs.com"}'
```

```text title="Output"
{"email":"daniel@timposulabs.com","firstName":"Daniel","id":1,"lastName":"Vega"}
```

Respons hanya menggemakan data yang dikirim. Pembuktiannya ada di database:

```bash
curl -s http://localhost:8080/api/customers/1
```

```text title="Output"
{"email":"daniel@timposulabs.com","firstName":"Daniel","id":1,"lastName":"Vega"}
```

Dan SQL dari Hibernate pada log Jetty:

```text
Hibernate: update customer set email=?,first_name=?,last_name=? where id=?
```

Pada Postman, caranya sama dengan `POST`: pilih method **PUT**, **Body**, **raw**, **JSON**, dan pastikan `id` ada pada JSON.

## 🔬 Kasus Tepi

Kursus tidak membahas ini, tetapi layak diketahui. Hasil percobaan:

| Percobaan | Hasil |
| --- | --- |
| `PUT` dengan `id` yang **tidak ada** (misalnya `999`) | **400** dengan pesan `Row was already updated or deleted by another transaction for entity [...Customer with id '999']`. Tidak ada data baru yang dibuat |
| `PUT` **tanpa** `id` | **200**, dan customer baru **dibuat** (`id` 8 pada percobaan). `PUT` tanpa `id` bertingkah seperti `POST` |

Kedua hal itu konsekuensi dari DAO kita: `id` kosong berarti *insert*, `id` ada berarti *update*. Pada aplikasi sungguhan, Anda mungkin ingin menolak `PUT` tanpa `id`, atau mengembalikan 404 jika `id`-nya tidak ada. Itu bisa ditambahkan di controller memakai pola `CustomerNotFoundException` yang sama.

:::tip Latihan
Ubah `updateCustomer` agar melempar `CustomerNotFoundException` bila customer dengan `id` tersebut tidak ada, dan agar menolak `id` yang kosong.
:::

## ✅ Ringkasan

| Hal | Cara |
| --- | --- |
| Pemetaan | `@PutMapping("/customers")` |
| Membaca body | `@RequestBody Customer theCustomer` |
| Menyimpan | `customerService.saveCustomer(theCustomer)`. `id` terisi, jadi hasilnya update |
| Yang wajib di JSON | `id` customer yang diubah |
