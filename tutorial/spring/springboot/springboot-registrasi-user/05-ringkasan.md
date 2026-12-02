---
sidebar_position: 5
title: 'Ringkasan dan Troubleshooting'
---

## 🗺️ Alur Lengkap

```
GET /daftar ──► formulir (token CSRF otomatis)
POST /daftar ──► validasi ──► cek konfirmasi ──► cek username ganda
                    │ ada galat: tampilkan formulir lagi (200)
                    ▼ lolos
              hash password (bcrypt) ──► createUser (users + authorities)
                    ▼
              redirect ke /login?terdaftar ──► login ──► /
```

## 📁 Berkas pada Project

| Berkas | Fungsi |
| --- | --- |
| `config/SecurityConfig.java` | `UserDetailsManager`, `PasswordEncoder`, dan aturan akses |
| `form/RegistrasiForm.java` | Menampung isian dan aturan validasi |
| `controller/RegistrasiController.java` | Menampilkan dan memproses formulir |
| `controller/HalamanController.java` | Halaman `/` dan `/login` |
| `templates/daftar.html`, `login.html`, `beranda.html` | Tampilan |
| `sql/skema-registrasi.sql` | Tabel `users` dan `authorities` |

## 💥 Troubleshooting

| Gejala | Periksa |
| --- | --- |
| Membuka `/daftar` malah dialihkan ke login | `/daftar` belum ada di `permitAll()` |
| Mengirim formulir menghasilkan 302 ke login, data tidak tersimpan | Token CSRF tidak ikut. Pakai `th:action`, bukan `action` biasa |
| `NullPointerException` saat membandingkan password | Pengecekan konfirmasi dijalankan sebelum validasi dasar. Pertahankan pengecekan `hasFieldErrors` |
| Login selalu gagal setelah mendaftar | Password disimpan tanpa di-hash, atau kolom `password` kurang dari 68 karakter |
| `Given that there is no default password encoder configured, each password must have a password encoding prefix` | Password di database tanpa awalan `{bcrypt}`. Selalu pakai `PasswordEncoder.encode` |
| Aplikasi tidak bisa mulai, `Could not resolve placeholder 'DB_PASSWORD'` | Variabel `DB_PASSWORD` belum disetel di terminal yang menjalankan aplikasi |
| Error 500 saat dua orang mendaftar dengan username sama pada waktu bersamaan | Lihat catatan di bawah |
| Pesan galat tidak muncul | Field pada `th:errors` tidak sama dengan nama field di class form |

Yang direproduksi pada percobaan: alur validasi, `302` tanpa token CSRF, login setelah mendaftar, dan hash `{bcrypt}` pada database. Baris troubleshooting lain adalah penyebab umum yang tidak dicoba satu per satu.

## ⚠️ Yang Belum Ditangani

Seri ini sengaja sederhana. Hal-hal yang perlu dipikirkan untuk aplikasi sungguhan, dan **tidak diuji** di sini:

* **Pendaftaran bersamaan.** `userExists` lalu `createUser` bukan satu langkah atomik. Dua permintaan yang sama persis dan bersamaan bisa lolos pemeriksaan keduanya, dan salah satunya gagal di batas `PRIMARY KEY` pada database. Tangani exception tersebut jika aplikasi Anda ramai.
* **Verifikasi email.** Tidak ada konfirmasi email, jadi siapa pun bisa mendaftar dengan data apa saja.
* **Kekuatan password.** Hanya minimal 8 karakter. Aturan lain (huruf besar, angka, daftar password umum) bisa ditambahkan.
* **Pembatasan percobaan** (*rate limiting*) dan **CAPTCHA** untuk mencegah pendaftaran massal.
* **Data tambahan** seperti nama lengkap dan email. Itu butuh **tabel pengguna kustom**, seperti dibahas pada [bab custom table](/spring/springboot/springboot-mvc-security/jdbc-auth-custom-table), karena tabel standar `users` hanya punya `username`, `password`, dan `enabled`.
* **Role.** Semua pengguna baru mendapat `ROLE_USER`. Menjadikan seseorang admin sebaiknya dilakukan terpisah oleh admin, bukan lewat formulir publik.

## 🏋️ Latihan

1. Tambahkan aturan password yang mengandung minimal satu angka, dengan `@Pattern`.
2. Setelah registrasi sukses, buat pengguna langsung **login otomatis**, tanpa mengarahkan ke halaman login.
3. Buat tabel pengguna kustom dengan kolom `email` dan `nama_lengkap`, lalu sesuaikan formulir dan kodenya.
4. Tangani exception pendaftaran bersamaan dengan `try`/`catch`, dan tampilkan `Username sudah dipakai`.
