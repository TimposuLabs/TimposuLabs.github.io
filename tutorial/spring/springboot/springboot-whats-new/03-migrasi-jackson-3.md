---
sidebar_position: 3
title: 'Migrasi: Jackson 3'
---

**Jackson 3** adalah library JSON bawaan Spring Boot 4. Jika Anda hanya mengembalikan object dari controller, kodenya tidak berubah. Namun **perilakunya bisa berbeda**.

## 📦 Package Berubah, Kecuali Anotasi

| Bagian | Jackson 2 | Jackson 3 |
| --- | --- | --- |
| Inti dan databind | `com.fasterxml.jackson...` | `tools.jackson...` |
| **Anotasi** | `com.fasterxml.jackson.annotation` | **tetap sama** |

```java
import com.fasterxml.jackson.annotation.JsonProperty;   // tidak berubah
import tools.jackson.databind.json.JsonMapper;           // berubah
```

:::warning
Jangan mengganti semua `com.fasterxml.jackson` secara otomatis. Import anotasi seperti `@JsonProperty` **harus tetap**.
:::

## 🔧 JsonMapper

Spring Boot 4 menyediakan bean `JsonMapper`. Injeksikan lewat constructor:

```java
private final JsonMapper jsonMapper;

public ProdukRestController(JsonMapper jsonMapper) {
    this.jsonMapper = jsonMapper;
}
```

Menurut panduan migrasi, mendefinisikan bean `ObjectMapper` **tidak lagi menggantikan** mapper bawaan. Definisikan bean `JsonMapper` jika ingin menggantinya.

`JacksonException` di Jackson 3 adalah turunan `RuntimeException`, sehingga tidak lagi wajib ditulis di `throws` atau ditangkap.

Contoh PATCH dengan `JsonMapper` ada di materi [PATCH](/spring/springboot/springboot-rest-crud/patch).

## ⚠️ Perilaku yang Berbeda

Hasil percobaan pada aplikasi yang sama, dengan dan tanpa mode kompatibilitas. Request memakai record berikut:

```java
public record Masuk(String nama, int stok) {}
```

| Percobaan | Bawaan Spring Boot 4 | `use-jackson2-defaults=true` |
| --- | --- | --- |
| `stok` tidak dikirim | **`400`** | `200`, `stok` menjadi `0` |
| `"stok": null` | **`400`** | `200`, `stok` menjadi `0` |
| Ada field tak dikenal | `200`, diabaikan | **`400`** |
| Ada teks sisa setelah JSON | `400` | `200` |

Untuk `stok` yang bernilai `null`, log menampilkan:

```text
Cannot map `null` into type `int`
```

Jika field memang boleh kosong, gunakan `Integer`, lalu putuskan nilainya di kode atau dengan [validasi](/spring/springboot/springboot-rest-crud/pesan-validasi).

## 🔠 Urutan Field

Class biasa dengan getter yang dideklarasikan berurutan `judul`, `tahun`, `penulis`, `id`:

```text title="Bawaan Spring Boot 4"
{"id":1,"judul":"Bumi Manusia","penulis":"Pramoedya","tahun":1980}
```

Secara bawaan, field **diurutkan menurut abjad**. Pada mode kompatibilitas, urutannya berbeda. Record pada percobaan lain tetap mengikuti urutan komponennya.

Client yang benar tidak bergantung pada urutan field JSON. Namun test yang membandingkan **teks** JSON bisa gagal.

## 🩹 Mode Kompatibilitas

```properties
spring.jackson.use-jackson2-defaults=true
```

Property ini membuat `JsonMapper` Jackson 3 memakai pengaturan yang **mendekati** Jackson 2 pada Spring Boot 3. "Mendekati" bukan berarti sama persis. Pada percobaan di atas, mode ini menolak field tak dikenal. **Uji API Anda**, jangan hanya menyalakan property ini.

Panduan migrasi juga menyebut modul `spring-boot-jackson2` untuk tetap memakai Jackson 2. Modul tersebut sudah ditandai *deprecated* dan akan dihapus, sehingga hanya cocok sebagai solusi sementara.

:::note
Panduan migrasi juga mencatat perubahan nama beberapa property `spring.jackson.*` dan beberapa class Jackson milik Spring Boot. Periksa daftarnya jika project Anda mengubah konfigurasi JSON.
:::
