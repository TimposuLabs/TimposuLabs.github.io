---
sidebar_position: 7
title: 'Primary'
---

Cara lain mengatasi banyak kandidat adalah menentukan **bean utama**: "jika tidak ada permintaan khusus, pakai yang ini".

## 1️⃣ Menandai Bean Utama

Hapus `@Qualifier` dari controller, dan gunakan nama parameter netral, yaitu `notifikasi`. Lalu tambahkan `@Primary`:

```java
@Component
@Primary
public class EmailNotifikasi implements Notifikasi {
```

Import: `org.springframework.context.annotation.Primary`.

Hasil `GET /kirim`:

```
Email: Pesanan diterima
```

## ⚠️ Hanya Satu

Jika `SmsNotifikasi` juga diberi `@Primary`, aplikasi gagal start dengan pesan yang memuat:

```
more than one 'primary' bean found among candidates: [emailNotifikasi, smsNotifikasi]
```

Hanya boleh ada **satu** bean utama di antara kandidat untuk satu titik injeksi.

## 🥇 Siapa yang Menang?

Hasil percobaan ketika `EmailNotifikasi` adalah bean utama:

| Kode di controller | Bean yang dipakai |
| --- | --- |
| `Notifikasi notifikasi` | `EmailNotifikasi` (utama) |
| `Notifikasi smsNotifikasi` (nama parameter) | `EmailNotifikasi` (utama) |
| `@Qualifier("smsNotifikasi") Notifikasi notifikasi` | `SmsNotifikasi` |

Urutannya: **`@Qualifier`**, lalu **`@Primary`**, lalu nama parameter.

## ⚖️ Pilih yang Mana?

| | `@Primary` | `@Qualifier` |
| --- | --- | --- |
| Ditulis di | Class implementasi | Tempat injeksi |
| Maknanya | Pilihan bawaan | Pilihan spesifik |
| Cocok jika | Sebagian besar pemakai butuh implementasi yang sama | Pemakai tertentu butuh implementasi tertentu |

Keduanya bisa dipakai bersama: satu pilihan bawaan dengan `@Primary`, lalu `@Qualifier` di tempat yang butuh pengecualian. Jika ingin pilihan yang terlihat langsung di kode pemakai, gunakan `@Qualifier`.
