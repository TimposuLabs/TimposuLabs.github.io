---
sidebar_position: 3
title: 'Mengisi dan Membaca Field Private'
---

## 1️⃣ Mengisi Field dengan `setField`

Tambahkan ke `PelangganReflectionTest`:

```java
@BeforeEach
void siapkanData() {
    ReflectionTestUtils.setField(pelanggan, "id", 101L);
    ReflectionTestUtils.setField(pelanggan, "nama", "Aco");
}
```

| Argumen | Contoh | Arti |
| --- | --- | --- |
| Objek target | `pelanggan` | Objek yang field-nya akan diisi |
| Nama field | `"id"` | Nama field persis seperti di class |
| Nilai | `101L` | Nilai baru. Tipenya harus cocok dengan tipe field |

Field `id` bertipe `Long`, sehingga nilainya ditulis `101L`.

Field `nama` sebenarnya punya setter. Ia diisi dengan `setField` hanya untuk menunjukkan bahwa setter **tidak dipakai** sama sekali.

## 2️⃣ Membaca Field dengan `getField`

```java
@Test
void membacaFieldPrivate() {
    assertEquals(101L, (Long) ReflectionTestUtils.getField(pelanggan, "id"));
}
```

`getField` mengakses field secara langsung. Test ini akan tetap berjalan walaupun class tidak memiliki method `getId()`.

:::info
`getField` mengembalikan `Object`. Pada contoh di atas hasilnya di-*cast* ke `Long`, agar tipe yang dibandingkan jelas.
:::

## 3️⃣ Bandingkan dengan Getter

```java
@Test
void getterMelihatNilaiYangSama() {
    assertEquals(101L, pelanggan.getId());
}
```

Nilai yang diisi lewat reflection adalah nilai asli pada objek, sehingga terbaca juga oleh method biasa.

## 📦 Import

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;
```

## 🚨 Jika Nama Field Salah

Misalnya `"id"` salah ditulis menjadi `"idd"`. Kode **tetap bisa dikompilasi**, tetapi test gagal saat dijalankan:

```
java.lang.IllegalArgumentException: Could not find field 'idd' of type [null] on target object ...
```

## 💡 Tidak Wajib Memakai Spring

`ReflectionTestUtils` adalah class utilitas biasa. Ia juga bisa dipakai **tanpa `@SpringBootTest`**, sehingga test berjalan lebih cepat:

```java
@Test
void tanpaSpring() {
    Pelanggan pelanggan = new Pelanggan();

    ReflectionTestUtils.setField(pelanggan, "id", 7L);

    assertEquals(7L, pelanggan.getId());
}
```
