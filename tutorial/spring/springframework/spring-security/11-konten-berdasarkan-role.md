---
sidebar_position: 11
title: 'Menampilkan Konten Berdasarkan Role'
---

## 🤔 Masalah

Halaman `/pemimpin` dan `/sistem` sudah dikunci. Tetapi mengapa `john` masih **melihat tautan** ke halaman itu di beranda? Ia seorang karyawan biasa. Menampilkan tautan yang pasti ditolak membingungkan, dan membocorkan informasi.

Solusinya: tampilkan konten sesuai role, dengan tag **`security:authorize`**.

```html
<security:authorize access="hasRole('MANAJER')">
    ... hanya tampil untuk MANAJER ...
</security:authorize>
```

Semua yang ada **di dalam** tag hanya ditampilkan bagi pengguna yang memenuhi syarat.

## 🧩 Halaman Beranda

```html title="webapp/WEB-INF/view/beranda.jsp"
<security:authorize access="hasRole('MANAJER')">
    <!-- tautan ini hanya untuk MANAJER -->
    <p>
        <a href="${pageContext.request.contextPath}/pemimpin">Info untuk para pemimpin</a>
        (Retret kepemimpinan ke Brasil)
    </p>
</security:authorize>

<security:authorize access="hasRole('ADMIN')">
    <p>
        <a href="${pageContext.request.contextPath}/sistem">Info untuk admin</a>
        (Pelayaran liburan tim admin)
    </p>
</security:authorize>
```

Komentar HTML ikut diletakkan **di dalam** tag, dengan sengaja. Komentar kadang membocorkan petunjuk, jadi jangan sampai ikut terkirim ke pengguna yang tidak berwenang.

## 🔍 Dihilangkan, Bukan Disembunyikan

Isi tag **tidak disembunyikan dengan CSS**, melainkan **tidak disertakan** pada HTML yang dikirim. Pengguna yang mahir tidak bisa mengintipnya lewat *view source*, karena kodenya tidak pernah sampai ke browser.

## ▶️ Hasil Percobaan

Teks yang tampil pada beranda:

| Pengguna | Teks tambahan pada beranda |
| --- | --- |
| `john` | Tidak ada tautan khusus |
| `mary` | "Info untuk para pemimpin" |
| `susan` | "Info untuk admin" |

## ⚠️ Ini Bukan Pengganti Pembatasan URL

Tag ini hanya mengatur **tampilan**. Pengguna tetap bisa mengetik alamat `/pemimpin` secara langsung. Perlindungan yang sebenarnya adalah aturan `requestMatchers(...).hasRole(...)` pada [bab sebelumnya](/spring/springframework/spring-security/membatasi-akses-berdasarkan-role). Pakai **keduanya**: aturan di server untuk keamanan, dan tag ini untuk pengalaman pengguna.

Ekspresi pada `access` lebih kaya daripada `hasRole`. Misalnya `hasAnyRole('MANAJER','ADMIN')` atau `isAuthenticated()`.
