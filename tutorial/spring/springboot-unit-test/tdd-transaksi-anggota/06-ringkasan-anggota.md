---
sidebar_position: 6
title: 'Ringkasan Belanja Anggota'
---

Fitur terakhir mengumpulkan **data anggota, daftar transaksi, dan total belanja** dalam satu objek.

## 1️⃣ Record untuk Hasil

```java
package com.timposulabs.toko;

import java.util.List;

public record RingkasanAnggota(
        int id,
        String nama,
        String email,
        List<Transaksi> daftarTransaksi,
        int totalBelanja) {
}
```

## 🔴 Red

```java
@Test
void ringkasanAnggota() {
    RingkasanAnggota ringkasan = layananTransaksi.ringkasan(1).orElseThrow();

    assertAll("Ringkasan anggota",
            () -> assertEquals(1, ringkasan.id()),
            () -> assertEquals("Aco", ringkasan.nama()),
            () -> assertEquals("aco@example.com", ringkasan.email()),
            () -> assertEquals(3, ringkasan.daftarTransaksi().size()),
            () -> assertEquals(265000, ringkasan.totalBelanja()));
}

@Test
void ringkasanAnggotaYangTidakAda() {
    assertTrue(layananTransaksi.ringkasan(0).isEmpty());
}
```

Tambahkan `import static org.junit.jupiter.api.Assertions.assertAll;`.

Total yang diharapkan ditulis sebagai angka pasti: `50000 + 15000 + 200000 = 265000`.

## 🟢 Green

Perhitungan total memakai `LayananBelanja` yang sudah ada. Tambahkan sebagai dependensi `LayananTransaksi`:

```java
private final LayananBelanja layananBelanja;

public LayananTransaksi(AnggotaRepository anggotaRepository,
                        TransaksiRepository transaksiRepository,
                        LayananBelanja layananBelanja) {
    this.anggotaRepository = anggotaRepository;
    this.transaksiRepository = transaksiRepository;
    this.layananBelanja = layananBelanja;
}
```

```java
@Transactional(readOnly = true)
public Optional<RingkasanAnggota> ringkasan(int anggotaId) {
    return anggotaRepository.findById(anggotaId).map(anggota -> {
        List<Transaksi> daftar = transaksiRepository.findByAnggotaId(anggotaId);
        int total = layananBelanja.hitungTotal(
                daftar.stream().map(Transaksi::getJumlah).toList());
        return new RingkasanAnggota(
                anggotaId, anggota.getNama(), anggota.getEmail(), daftar, total);
    });
}
```

Import pada service: `java.util.List` dan `java.util.Optional`.

Karena memakai `map()` pada `Optional`, kasus anggota tidak ditemukan **otomatis menghasilkan `Optional` kosong**.

:::info
Jika data diambil dengan `orElseThrow()` tanpa penanganan, test `ringkasanAnggotaYangTidakAda` gagal dengan `NoSuchElementException: No value present`.
:::

## ✅ Jalankan Semua Test

```bash
mvn clean test
```

```
Tests run: 50, Failures: 0, Errors: 0, Skipped: 0
```

Hasil tersebut terdiri dari 35 test dari materi sebelumnya dan 15 eksekusi test pada `LayananTransaksiTest`.

## 🎉 Rangkuman

| Pelajaran | Penerapan |
| --- | --- |
| Test lebih dulu | Setiap fitur dimulai dari test yang gagal |
| Assertion yang spesifik | Memeriksa jumlah dan isi, bukan hanya keberadaan data |
| Edge case | Nilai batas, data tidak ada, dan input tidak valid |
| Data pembanding | Anggota kedua untuk menangkap penghapusan berlebihan |
| `Optional` | Menyatakan data yang mungkin tidak ditemukan |
