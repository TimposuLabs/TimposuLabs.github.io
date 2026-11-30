---
sidebar_position: 5
title: 'Test Hapus dan Ambil Data'
---

## 1️⃣ Menghapus Anggota

### 🔴 Red

```java
@Test
void hapusAnggota() {
    assertTrue(repository.findById(1).isPresent(), "Data awal harus ada");

    layananAnggota.hapus(1);

    assertTrue(repository.findById(1).isEmpty());
}
```

Test ini memeriksa kondisi **sebelum dan sesudah** penghapusan. Pemeriksaan pertama penting. Tanpanya, test bisa lulus walaupun datanya memang tidak pernah ada.

### 🟢 Green

```java
public void hapus(int id) {
    repository.deleteById(id);
}
```

## 2️⃣ Mengambil Semua Anggota

### 🔴 Red

```java
@Test
void ambilSemuaAnggota() {
    List<Anggota> hasil = layananAnggota.semuaAnggota();

    assertEquals(1, hasil.size());
}
```

Jumlah yang diharapkan adalah **1**, sesuai data yang dimasukkan di `@BeforeEach`.

### 🟢 Green

`findAll()` pada `CrudRepository` mengembalikan `Iterable`, sehingga hasilnya dipindahkan ke `List`:

```java
@Transactional(readOnly = true)
public List<Anggota> semuaAnggota() {
    List<Anggota> hasil = new ArrayList<>();
    repository.findAll().forEach(hasil::add);
    return hasil;
}
```

Import yang diperlukan:

```java
// LayananAnggota
import java.util.ArrayList;
import java.util.List;

// LayananAnggotaTest
import java.util.List;
```

Jalankan semua test pada class tersebut. Semuanya lulus ✅.

:::tip
**Pastikan test bisa gagal.** Ubah sementara angka harapan menjadi `5`. Test akan gagal karena di database hanya ada satu anggota. Kembalikan setelahnya.
:::
