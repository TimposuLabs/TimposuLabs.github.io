---
sidebar_position: 5
title: 'Assertions pada Spring Bean'
---

Setelah bean berhasil di-*inject*, cara mengujinya sama dengan yang sudah dipelajari pada [JUnit Review](/spring/springboot-unit-test/junit-review/assertions-dasar).

Tambahkan method berikut ke `TokoApplicationTest`.

## 1️⃣ `assertEquals` dan `assertNotEquals`

```java
@Test
void totalBelanja() {
    assertEquals(150000, layanan.hitungTotal(pelanggan.getBelanja()));
}

@Test
void totalBelanjaBukanNol() {
    assertNotEquals(0, layanan.hitungTotal(pelanggan.getBelanja()));
}
```

Data belanja disiapkan di `@BeforeEach`: `50000 + 25000 + 75000 = 150000`.

:::tip
`assertEquals` pada contoh pertama jauh lebih kuat daripada `assertNotEquals`. "Bukan nol" tetap lulus walaupun hasilnya salah, misalnya `999`. Jika nilai yang benar sudah diketahui, periksa nilai tersebut.
:::

## 2️⃣ `assertTrue` dan `assertFalse`

```java
@Test
void perbandinganBelanja() {
    assertTrue(layanan.lebihBesar(90000, 75000), "90000 harus lebih besar");
    assertFalse(layanan.lebihBesar(75000, 90000), "75000 tidak lebih besar");
    assertFalse(layanan.lebihBesar(75000, 75000), "Nilai sama bukan lebih besar");
}
```

Baris terakhir menguji nilai **batas**.

## 3️⃣ `assertNotNull`

```java
@Test
void dataBelanjaTidakNull() {
    assertNotNull(layanan.cekNull(pelanggan.getBelanja()));
}
```

## 4️⃣ `assertAll`

Beberapa pemeriksaan yang saling berkaitan bisa dikelompokkan, sehingga semua kegagalan dilaporkan sekaligus:

```java
@Test
void totalDanRataRata() {
    assertAll("Ringkasan belanja",
            () -> assertEquals(150000, layanan.hitungTotal(pelanggan.getBelanja())),
            () -> assertEquals(50000.0, layanan.hitungRataRata(pelanggan.getBelanja()), 0.001));
}
```

Untuk membandingkan bilangan desimal (`double`), berikan **delta** atau batas toleransi (`0.001`), karena perhitungan desimal bisa memiliki selisih yang sangat kecil.

## 📦 Import

```java
import static org.junit.jupiter.api.Assertions.assertAll;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
```

:::tip
Sama seperti sebelumnya, **pastikan test bisa gagal**. Ubah sementara salah satu nilai harapan, jalankan test, lalu kembalikan lagi.
:::
