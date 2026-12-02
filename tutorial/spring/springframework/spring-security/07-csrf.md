---
sidebar_position: 7
title: 'CSRF'
---

## 🕵️ Apa itu CSRF?

**CSRF** (*Cross-Site Request Forgery*, biasa dibaca "sea-surf") adalah serangan ketika **situs jahat menipu Anda** agar menjalankan aksi pada aplikasi web yang sedang Anda pakai dan sudah login.

Contoh:

* Anda login ke aplikasi bank, lalu tertipu mengirim uang ke orang lain.
* Anda login ke toko online, lalu tertipu membeli barang yang tidak diinginkan.

Browser otomatis menyertakan cookie sesi pada setiap request ke situs yang bersangkutan, termasuk request yang dipicu halaman jahat. Aplikasi pun mengira request itu sah.

## 🛡️ Pertahanan: Token

Cara bertahan: sisipkan **data otentikasi tambahan**, berupa token acak, pada **setiap formulir HTML**. Pada request berikutnya, aplikasi memeriksa token itu sebelum memprosesnya. Situs jahat tidak mengetahui token tersebut, sehingga request palsunya ditolak.

```
1. Aplikasi mengirim formulir + token acak khusus sesi Anda
2. Anda mengirim formulir: cookie sesi + token
3. Aplikasi memeriksa token: cocok? proses : tolak
```

**Spring Security melindungi dari CSRF secara bawaan.** Kuncinya hanya satu: formulir harus membawa tokennya.

## ✅ Cara 1: Tag form:form

Tag `<form:form>` dari Spring MVC **menambahkan token secara otomatis**. Itulah alasan seri ini memakainya.

```html
<form:form action="${pageContext.request.contextPath}/proses-login" method="POST">
    ...
</form:form>
```

Hasilnya pada HTML yang diterima browser:

```html
<form id="command" action="/proses-login" method="POST">
    ...
    <input type="hidden" name="_csrf" value="Oz66_zRTJVGsypVGW..." />
</form>
```

Token itu dibuat acak untuk sesi Anda. Tidak ada yang perlu Anda tulis.

## ✍️ Cara 2: Menambahkan Manual

Jika Anda memakai tag `<form>` HTML biasa, Spring tidak menambahkan token. Tambahkan sendiri:

```html
<form action="${pageContext.request.contextPath}/logout" method="POST">
    <input type="hidden" name="${_csrf.parameterName}" value="${_csrf.token}" />
    <input type="submit" value="Logout" />
</form>
```

| Ekspresi | Isi |
| --- | --- |
| `${_csrf.parameterName}` | Nama parameter token. Pada percobaan nilainya `_csrf` |
| `${_csrf.token}` | Nilai token, diacak untuk setiap sesi |

Pada percobaan, halaman seperti itu menghasilkan input tersembunyi `_csrf` yang berisi token panjang, dan `POST /logout` dengan token tersebut berhasil (302 ke `/tampilkan-login?logout`).

## 🧪 Apa yang Terjadi Tanpa Token?

| Percobaan | Hasil |
| --- | --- |
| `POST /proses-login` tanpa token | **403** |
| `POST /logout` tanpa token | **403** |
| `POST /logout` dengan token yang benar | Berhasil |

Itulah kegagalan yang akan Anda lihat jika memakai `<form>` biasa tanpa token, atau jika lupa memakai `form:form`: login atau logout tiba-tiba ditolak dengan 403.

:::warning Jangan menonaktifkan CSRF begitu saja
Banyak contoh di internet menyarankan `http.csrf(csrf -> csrf.disable())` agar form "langsung jalan". Itu menghilangkan pertahanan, bukan menyelesaikan masalah. Biarkan CSRF aktif untuk aplikasi berbasis browser dan sesi.

Untuk **API tanpa sesi** yang memakai token di header, seperti pada [bab JWT](/spring/springframework/spring-security/jwt), mematikan CSRF memang wajar. Alasannya: CSRF memanfaatkan cookie yang dikirim browser otomatis, dan API itu tidak memakai cookie.
:::
