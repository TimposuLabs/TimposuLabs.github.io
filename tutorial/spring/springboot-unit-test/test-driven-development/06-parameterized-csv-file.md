---
sidebar_position: 6
title: 'Parameterized Test dengan File CSV'
---

Jika datanya banyak, kode test akan penuh dengan data. Pindahkan data tersebut ke **file CSV**.

## 1️⃣ Buat File Data

Buat folder `src/test/resources`, lalu tambahkan file `data-uji-kecil.csv`:

```csv
angka,hasil
1,1
2,2
3,Fizz
4,4
5,Buzz
6,Fizz
7,7
8,8
9,Fizz
10,Buzz
11,11
12,Fizz
13,13
14,14
15,FizzBuzz
```

## 2️⃣ Tambahkan Test

Tambahkan ke `FizzBuzzParameterTest`, beserta `import org.junit.jupiter.params.provider.CsvFileSource;`:

```java
@ParameterizedTest(name = "angka={0}, hasil={1}")
@CsvFileSource(resources = "/data-uji-kecil.csv", numLinesToSkip = 1)
void dariFileCsv(int angka, String hasil) {
    assertEquals(hasil, FizzBuzz.compute(angka));
}
```

* `resources = "/data-uji-kecil.csv"`: lokasi file relatif terhadap `src/test/resources`.
* `numLinesToSkip = 1`: melewati baris *header*.

Jalankan semua test pada package TDD. Setiap baris data muncul sebagai satu hasil test tersendiri.

## 3️⃣ Coba Data yang Salah

Ubah baris `1,1` menjadi `1,Fizz`, lalu jalankan lagi:

```
expected: <Fizz> but was: <1>
```

Hanya baris tersebut yang gagal, sedangkan baris lainnya tetap diuji. Kembalikan data seperti semula.

:::tip
Test yang gagal tidak selalu berarti kodenya salah. **Data ujinya** juga bisa keliru, jadi periksa keduanya.
:::

## 📈 Latihan: Data Lebih Besar

Buat `data-uji-sedang.csv` untuk angka 1–50, dan `data-uji-besar.csv` untuk angka 1–100. Setelah itu buat test untuk masing-masing file. Isi datanya berdasarkan **aturan FizzBuzz**, bukan dengan menyalin output dari program yang sedang diuji.

:::info
**File baru tidak ditemukan?** File resource perlu disalin ke folder build lebih dulu. Di IntelliJ, pilih **Build → Rebuild Project**. Lewat terminal, jalankan `mvn clean test`.
:::
