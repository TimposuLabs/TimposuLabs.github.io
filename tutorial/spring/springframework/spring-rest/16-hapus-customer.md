---
sidebar_position: 16
title: 'Menghapus Customer (DELETE)'
---

## 🎯 Sasaran

| Request | Hasil |
| --- | --- |
| `DELETE /api/customers/{customerId}` | Customer dengan ID itu dihapus. Respons berupa pesan teks |

Dengan ini, **CRUD lengkap** selesai: create (`POST`), read (`GET`), update (`PUT`), dan delete (`DELETE`).

## 💻 Kode

Tambahkan pada `CustomerRestController`:

```java title="rest/CustomerRestController.java (tambahan)"
// DELETE "/customers/{customerId}": hapus customer
@DeleteMapping("/customers/{customerId}")
public String deleteCustomer(@PathVariable int customerId) {

    Customer tempCustomer = customerService.getCustomer(customerId);

    // lempar exception jika customer tidak ada
    if (tempCustomer == null) {
        throw new CustomerNotFoundException("Customer id not found - " + customerId);
    }

    customerService.deleteCustomer(customerId);

    return "Deleted customer id - " + customerId;
}
```

Impor `DeleteMapping` dari `org.springframework.web.bind.annotation`.

| Bagian | Arti |
| --- | --- |
| `@DeleteMapping` | Memetakan request `DELETE` |
| `@PathVariable int customerId` | ID customer dari alamat |
| `getCustomer` lalu cek `null` | Memastikan customer **ada** sebelum dihapus. Jika tidak ada, lempar `CustomerNotFoundException` (dan `@ControllerAdvice` yang menjawab 404) |
| `deleteCustomer` | Menghapus dari database |
| Nilai kembalian `String` | Pesan konfirmasi |

## ▶️ Uji

Pada Postman, pilih method **DELETE** dan isi URL dengan ID di akhir. Pada `curl`:

```bash
curl -i -X DELETE http://localhost:8080/api/customers/1
```

```text title="Output"
HTTP/1.1 200 OK
Content-Type: text/plain;charset=iso-8859-1

Deleted customer id - 1
```

Cek di database: baris dengan ID 1 sudah tidak ada. Hapus satu lagi untuk meyakinkan diri (customer ID 7 yang dibuat pada bab `POST`):

```bash
curl -s -X DELETE http://localhost:8080/api/customers/7
```

```text title="Output"
Deleted customer id - 7
```

Log Hibernate menunjukkan query yang dijalankan:

```text
Hibernate: delete from customer where id=?
```

### Menghapus yang Sudah Terhapus

Penanganan exception tetap berlaku. Hapus customer ID 7 **sekali lagi**, atau ID yang tidak pernah ada:

```bash
curl -i -X DELETE http://localhost:8080/api/customers/7
curl -i -X DELETE http://localhost:8080/api/customers/999
```

```text title="Output"
HTTP/1.1 404 Not Found
Content-Type: application/json

{"status":404,"message":"Customer id not found - 7","timeStamp":1796193144837}

HTTP/1.1 404 Not Found
Content-Type: application/json

{"status":404,"message":"Customer id not found - 999","timeStamp":1796193144895}
```

Menghapus yang tidak ada menghasilkan **404** berupa JSON, bukan galat server, berkat `CustomerNotFoundException` dan advice dari [bab penanganan exception](/spring/springframework/spring-rest/exception-handling-crm).

## 🎉 CRUD Selesai

| Operasi | Method | Alamat | Hasil yang dicoba |
| --- | --- | --- | --- |
| Daftar | `GET` | `/api/customers` | 200 dan array JSON |
| Satu data | `GET` | `/api/customers/{customerId}` | 200 atau 404 |
| Tambah | `POST` | `/api/customers` | 200 dan data dengan ID baru |
| Ubah | `PUT` | `/api/customers` | 200 dan data terbaru |
| Hapus | `DELETE` | `/api/customers/{customerId}` | 200 dan pesan, atau 404 |

Semuanya lewat REST API ke database MySQL.

## ✅ Ringkasan

| Hal | Cara |
| --- | --- |
| Pemetaan | `@DeleteMapping("/customers/{customerId}")` |
| Cek keberadaan | `getCustomer`, lalu lempar `CustomerNotFoundException` bila `null` |
| Menghapus | `customerService.deleteCustomer(customerId)` |
| Respons | Teks konfirmasi atau JSON 404 |
