---
sidebar_position: 12
title: 'Mengambil Data Customer (GET)'
---

## 🎯 Sasaran

| Request | Hasil |
| --- | --- |
| `GET /api/customers` | Daftar semua customer sebagai JSON |
| `GET /api/customers/{customerId}` | Satu customer berdasarkan ID |

Kita hanya menambah **satu class baru** di depan service yang sudah ada: `CustomerRestController`.

## 1️⃣ Daftar Customer

Langkahnya: buat controller, *inject* `CustomerService`, lalu tambahkan pemetaan `GET /customers`.

Buat package `com.timposulabs.crmrest.rest` untuk controller REST:

```java title="rest/CustomerRestController.java"
package com.timposulabs.crmrest.rest;

import com.timposulabs.crmrest.entity.Customer;
import com.timposulabs.crmrest.service.CustomerService;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class CustomerRestController {

    // inject customer service
    @Autowired
    private CustomerService customerService;

    // endpoint "/customers": daftar customer
    @GetMapping("/customers")
    public List<Customer> getCustomers() {
        return customerService.getCustomers();
    }
}
```

Pekerjaannya cukup mendelegasikan ke `customerService`. Jackson mengubah daftar `Customer` menjadi array JSON.

### Uji

```bash
curl -s http://localhost:8080/api/customers
```

```json title="Output"
[
  {"email":"david@timposulabs.com","firstName":"David","id":1,"lastName":"Adams"},
  {"email":"max@timposulabs.com","firstName":"Maxwell","id":5,"lastName":"Dixon"},
  {"email":"john@timposulabs.com","firstName":"John","id":2,"lastName":"Doe"},
  {"email":"mary@timposulabs.com","firstName":"Mary","id":4,"lastName":"Public"},
  {"email":"ajay@timposulabs.com","firstName":"Ajay","id":3,"lastName":"Rao"}
]
```

(Output aslinya satu baris. Di sini diberi jeda baris agar mudah dibaca.)

Datanya berasal dari **database**, dan terurut menurut nama belakang karena query DAO memakai `order by lastName`. Pada log Jetty terlihat SQL dari Hibernate:

```text
Hibernate: select c1_0.id,c1_0.email,c1_0.first_name,c1_0.last_name from customer c1_0 order by c1_0.last_name
```

Membandingkan dengan `select * from customer` di MySQL membuktikan datanya sama persis. Browser dan Postman menghasilkan isi yang sama.

Untuk kemudahan, `index.jsp` sudah punya tautan **Get all customers** ke `/api/customers`.

## 2️⃣ Satu Customer

Tambahkan method ini pada controller yang sama:

```java title="rest/CustomerRestController.java (tambahan)"
// endpoint "/customers/{customerId}": satu customer
@GetMapping("/customers/{customerId}")
public Customer getCustomer(@PathVariable int customerId) {
    return customerService.getCustomer(customerId);
}
```

Tambahkan impor `org.springframework.web.bind.annotation.PathVariable`. `@PathVariable` mengikat `customerId` dari alamat ke parameter method, seperti pada [bab sebelumnya](/spring/springframework/spring-rest/path-variable).

```bash
curl -s http://localhost:8080/api/customers/1
curl -s http://localhost:8080/api/customers/4
```

```json title="Output"
{"email":"david@timposulabs.com","firstName":"David","id":1,"lastName":"Adams"}
{"email":"mary@timposulabs.com","firstName":"Mary","id":4,"lastName":"Public"}
```

ID `1` adalah David Adams dan ID `4` adalah Mary Public, sesuai isi tabel.

## 💥 Mencoba Merusaknya

Sekarang data yang buruk:

```bash
curl -i http://localhost:8080/api/customers/9999
curl -i http://localhost:8080/api/customers/abcd
```

| Alamat | Kode | Isi |
| --- | --- | --- |
| `/api/customers/9999` | **200** | **Kosong** |
| `/api/customers/abcd` | **400** | Halaman HTML `Bad Request` |

### ID Tidak Ada: Respons Kosong

Hasilnya mengejutkan: kode **200** dengan isi kosong. Penyebabnya, `customerService.getCustomer(9999)` mengembalikan **`null`** ketika ID tidak ada di database. Jackson menulis `null` sebagai **body kosong**, bukan sebagai galat.

Ini tidak diinginkan. Klien yang menerima `200` mengira permintaannya berhasil. Yang pantas dikembalikan adalah **404** dengan pesan galat berbentuk JSON, misalnya *customer id 9999 tidak ditemukan*.

### ID Bukan Angka: Halaman HTML

Untuk `abcd`, konversi teks ke `int` gagal. Hasilnya halaman HTML galat, sama seperti pada contoh student.

Dua kasus ini ditangani pada bab berikutnya: **melempar exception** bila customer `null`, dan menambah **exception handler** (termasuk catch-all) dengan `@ControllerAdvice`. Kode yang sama dengan [bab penanganan exception](/spring/springframework/spring-rest/exception-handling).

## ✅ Ringkasan

| Hal | Cara |
| --- | --- |
| Controller REST | `@RestController` dan `@RequestMapping("/api")` |
| Mengakses service | `@Autowired private CustomerService` |
| Daftar | `@GetMapping("/customers")` |
| Satu data | `@GetMapping("/customers/{customerId}")` dan `@PathVariable` |
| Masalah | ID tidak ada menghasilkan `200` kosong. ID tidak valid menghasilkan HTML galat |
