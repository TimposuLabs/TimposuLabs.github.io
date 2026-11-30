---
sidebar_position: 3
title: 'Kategori Lain dan Validasi'
---

## 1️⃣ Semua Kategori dengan `@EnumSource`

Daripada menyalin test untuk tiap kategori, gunakan [parameterized test](/spring/springboot-unit-test/test-driven-development/parameterized-test). Ganti `catatTransaksiBaru` dengan:

```java
@ParameterizedTest
@EnumSource(Kategori.class)
void catatTransaksiBaru(Kategori kategori) {
    assertTrue(layananTransaksi.catat(1, kategori.name(), 25000));

    assertEquals(2, repository.findByAnggotaIdAndKategori(1, kategori).size());
}
```

Test dijalankan **3 kali**. Kategori yang ditambahkan ke enum akan ikut diuji. Test tersebut akan gagal sampai data contoh untuk kategori baru juga disiapkan.

## 2️⃣ Aturan Validasi

| Aturan | Nilai yang diterima |
| --- | --- |
| Jumlah | 1 sampai 10.000.000 |
| Anggota | Harus terdaftar |
| Kategori | Harus ada di enum `Kategori` |

Jika aturan dilanggar, `catat()` mengembalikan `false` dan **tidak menyimpan data**.

### 🔴 Red

```java
@ParameterizedTest(name = "anggota={0}, kategori={1}, jumlah={2}")
@CsvSource({
        "1,  BUKU,    0",
        "1,  BUKU,    -5000",
        "1,  BUKU,    10000001",
        "99, BUKU,    25000",
        "1,  MAKANAN, 25000"
})
void transaksiTidakValidDitolak(int anggotaId, String kategori, int jumlah) {
    assertFalse(layananTransaksi.catat(anggotaId, kategori, jumlah));

    assertEquals(3, repository.count(), "Tidak boleh ada data baru");
}
```

Test gagal. Data dengan jumlah tidak valid masih diterima, dan kategori `MAKANAN` membuat `Kategori.valueOf()` melempar exception.

### 🟢 Green

```java
private static final int JUMLAH_MAKSIMAL = 10_000_000;

public boolean catat(int anggotaId, String kategori, int jumlah) {
    if (jumlah <= 0 || jumlah > JUMLAH_MAKSIMAL) {
        return false;
    }
    if (!anggotaRepository.existsById(anggotaId)) {
        return false;
    }
    Optional<Kategori> hasil = cariKategori(kategori);
    if (hasil.isEmpty()) {
        return false;
    }
    transaksiRepository.save(new Transaksi(anggotaId, hasil.get(), jumlah));
    return true;
}

private Optional<Kategori> cariKategori(String nama) {
    for (Kategori kategori : Kategori.values()) {
        if (kategori.name().equals(nama)) {
            return Optional.of(kategori);
        }
    }
    return Optional.empty();
}
```

## 3️⃣ Jangan Lupa Nilai Batas yang Valid

Test di atas hanya membuktikan nilai yang **salah** ditolak. Pastikan juga nilai tepat di batas **diterima**:

```java
@ParameterizedTest
@ValueSource(ints = {1, 10_000_000})
void jumlahDiBatasDiterima(int jumlah) {
    assertTrue(layananTransaksi.catat(1, "BUKU", jumlah));
}
```

Tanpa test ini, kesalahan menulis `>=` pada pengecekan jumlah maksimal tidak akan ketahuan.

## 📦 Import Tambahan pada Test

```java
import static org.junit.jupiter.api.Assertions.assertFalse;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.EnumSource;
import org.junit.jupiter.params.provider.ValueSource;
```
