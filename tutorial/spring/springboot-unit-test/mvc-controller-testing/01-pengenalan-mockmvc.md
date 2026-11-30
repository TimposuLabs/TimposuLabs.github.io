---
sidebar_position: 1
title: 'Pengenalan MockMvc'
---

## 🤔 Bagaimana Menguji Controller?

Controller menerima **HTTP request** dan menghasilkan **HTTP response**. Memanggil method controller secara langsung tidak menguji hal penting seperti URL, HTTP method, binding parameter, atau status response.

Yang perlu kita lakukan:

* Mengirim request ke controller.
* Memeriksa **status**, **nama view**, **model**, dan isi halaman.

## 🧰 MockMvc

**MockMvc** adalah dukungan testing dari Spring untuk mengirim request tiruan ke Spring MVC. Request diproses oleh mekanisme Spring MVC yang sebenarnya, tetapi **tanpa menjalankan server**.

```
Test  ->  MockMvc  ->  DispatcherServlet  ->  Controller
```

:::info
Karena tidak ada server sungguhan, MockMvc tidak menguji hal yang bergantung pada server atau jaringan. Pengujian tampilan di browser, termasuk JavaScript, juga tidak termasuk.
:::

## 📌 Langkah-Langkah

1. Tambahkan `@AutoConfigureMockMvc` pada class test.
2. *Inject* `MockMvc`.
3. Kirim request dengan `perform()`.
4. Tentukan harapan dengan `andExpect()`.
5. Jika perlu, ambil hasilnya dengan `andReturn()` lalu lakukan assertion tambahan.

## 🎯 Studi Kasus

Kita membuat halaman web untuk fitur anggota dari materi [Database Integration Testing](/spring/springboot-unit-test/database-integration-testing/konfigurasi-h2):

| Request | Fungsi |
| --- | --- |
| `GET /anggota` | Menampilkan daftar anggota |
| `POST /anggota` | Mendaftarkan anggota baru |
| `POST /anggota/{id}/hapus` | Menghapus anggota |

:::tip
Dasar-dasar controller dan Thymeleaf dibahas pada seri [Spring Boot MVC](/spring/springboot/springboot-mvc/springboot-thymeleaf).
:::
