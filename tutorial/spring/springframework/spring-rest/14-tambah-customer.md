---
sidebar_position: 14
title: 'Menambah Customer (POST)'
---

## 🎯 Sasaran

| Request | Hasil |
| --- | --- |
| `POST /api/customers` dengan data customer di body | Customer baru tersimpan, respons berisi customer lengkap dengan **ID baru** |

Klien mengirim `firstName`, `lastName`, dan `email`. **ID tidak dikirim**, karena database yang membuatnya. Respons membawa kembali data yang sama, ditambah `id` hasil pembuatan.

## 📥 @RequestBody

Untuk membaca body request, Jackson mengubah JSON menjadi POJO, dan anotasi **`@RequestBody`** mengikat POJO itu ke parameter method:

```java
@PostMapping("/customers")
public Customer addCustomer(@RequestBody Customer theCustomer) {
    ...
}
```

Anda mendapat objek `Customer` yang sudah terisi. Tidak ada kode JSON tingkat rendah. `@PostMapping` memetakan request dengan HTTP method `POST`.

## 🆔 Soal ID

Pada pola ini, ada satu kemungkinan masalah: klien bisa saja ikut mengirim `id` pada JSON. Untuk `POST`, itu harus **diabaikan**, sebab tujuannya membuat customer **baru**, bukan memperbarui yang sudah ada.

Pada kursus, controller memaksa `id` menjadi **nol**. Alasannya, DAO memakai `saveOrUpdate`, yang menganggap ID nol berarti *insert*. Pada seri ini DAO memakai `persist` untuk `id` **`null`**, sehingga controller memaksa `id` menjadi **`null`**:

```java
theCustomer.setId(null);
```

| Pada kursus | Pada seri ini |
| --- | --- |
| `theCustomer.setId(0)` | `theCustomer.setId(null)` |
| DAO: `saveOrUpdate` memutuskan | DAO: `id == null` berarti `persist` (insert), selain itu `merge` (update) |

## 💻 Kode

Tambahkan pada `CustomerRestController`:

```java title="rest/CustomerRestController.java (tambahan)"
// POST "/customers": tambah customer baru
@PostMapping("/customers")
public Customer addCustomer(@RequestBody Customer theCustomer) {

    // jika ada id di JSON, abaikan: paksa jadi insert
    theCustomer.setId(null);

    customerService.saveCustomer(theCustomer);

    return theCustomer;
}
```

Impor yang ditambahkan: `PostMapping` dan `RequestBody` dari `org.springframework.web.bind.annotation`.

Langkahnya: paksa `id` kosong, minta service menyimpan, lalu kembalikan customer. Setelah `persist`, objek yang sama sudah memiliki `id` baru, dan itulah yang dikembalikan ke klien.

## 📮 Mengirim JSON

Agar controller mau memproses JSON, klien **harus** mengirim header `Content-Type: application/json`.

Pada **Postman**, empat pengaturannya:

1. Pilih method **POST**.
2. Isi URL: `http://localhost:8080/api/customers`.
3. Buka tab **Body**, pilih **raw**.
4. Pada daftar tipe di sebelah kanan, pilih **JSON** (`application/json`).

Postman lalu otomatis mengirim headernya. Keempat pengaturan itu penting.

Pada **curl**:

```bash
curl -i -X POST http://localhost:8080/api/customers \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Maria","lastName":"Gomez","email":"maria@timposulabs.com"}'
```

## ▶️ Uji

```text title="Output"
HTTP/1.1 200 OK
Content-Type: application/json

{"email":"maria@timposulabs.com","firstName":"Maria","id":6,"lastName":"Gomez"}
```

Respons memuat customer yang sama, dengan **`id` 6**, yaitu ID yang dibuat database. Cek di MySQL:

```sql
select * from web_customer_tracker.customer;
```

Baris `6 Maria Gomez` ada di sana.

### Mengirim `id` pada POST

Percobaan lain: mengirim `id` yang sudah dipakai (`1`) pada `POST`, untuk customer baru bernama Juan Perez.

```bash
curl -s -X POST http://localhost:8080/api/customers \
  -H "Content-Type: application/json" \
  -d '{"id":1,"firstName":"Juan","lastName":"Perez","email":"juan@timposulabs.com"}'
```

```text title="Output"
{"email":"juan@timposulabs.com","firstName":"Juan","id":7,"lastName":"Perez"}
```

`id` yang dikirim (`1`) **diabaikan**, dan customer baru dibuat dengan ID berikutnya, yaitu 7. Customer dengan ID 1 tetap David Adams. Itulah gunanya baris `setId(null)`.

## 🚨 Heads Up: Galat 405 *Method Not Allowed*

Kursus punya satu lecture singkat tentang galat **HTTP 405** (Method Not Allowed) pada tahap ini. Lecture itu tidak memiliki *caption*, sehingga isinya tidak diikuti di sini. Yang bisa dicatat dari percobaan sendiri:

| Percobaan | Hasil |
| --- | --- |
| `POST /api/customers/1` (alamat hanya menerima `GET` dan `DELETE`) | Pesan `Request method 'POST' is not supported` |
| `POST /api/customers` **tanpa** header `Content-Type: application/json` | Pesan `Content-Type 'application/x-www-form-urlencoded' is not supported` |
| `POST` dengan JSON rusak, misalnya `{rusak` | Pesan `JSON parse error: Unexpected character ...` |

Ketiganya berbentuk JSON galat dengan kode **400**, karena handler catch-all dari bab sebelumnya menangkapnya. Pesan pertama berasal dari exception yang secara bawaan menghasilkan **405**. Itulah contoh yang dibahas di [bab `@ControllerAdvice`](/spring/springframework/spring-rest/controlleradvice): catch-all menyamaratakan kode status. Bila Anda menemui 405, periksa **method dan alamat** yang dipakai.

## ✅ Ringkasan

| Hal | Cara |
| --- | --- |
| Pemetaan | `@PostMapping("/customers")` |
| Membaca body | `@RequestBody Customer theCustomer` |
| Paksa insert | `theCustomer.setId(null)` |
| Menyimpan | `customerService.saveCustomer(theCustomer)` |
| Header klien | `Content-Type: application/json` |
