---
sidebar_position: 4
title: 'Test Hapus dan Halaman Error'
---

## ⚠️ Jangan Hapus Data dengan GET

Menghapus lewat link seperti `/anggota/delete/1` memang praktis, tetapi `GET` seharusnya hanya **membaca** data. Link bisa dibuka tidak sengaja oleh *crawler* atau fitur *prefetch* browser, dan lebih mudah disalahgunakan situs lain (CSRF). Karena itu kita memakai **`POST`** lewat form.

## 1️⃣ Menghapus Anggota

### 🔴 Red

```java
@Test
void hapusAnggotaLewatHttp() throws Exception {
    assertTrue(repository.findById(1).isPresent(), "Data awal harus ada");

    mockMvc.perform(post("/anggota/{id}/hapus", 1))
            .andExpect(status().is3xxRedirection())
            .andExpect(redirectedUrl("/anggota"));

    assertTrue(repository.findById(1).isEmpty());
}
```

Import: `import static org.junit.jupiter.api.Assertions.assertTrue;`

Nilai `{id}` pada URL diisi oleh argumen setelahnya.

### 🟢 Green

```java
@PostMapping("/{id}/hapus")
public String hapus(@PathVariable("id") int id) {
    layananAnggota.hapus(id);
    return "redirect:/anggota";
}
```

## 2️⃣ ID yang Tidak Ada

Jika ID tidak ditemukan, aplikasi harus menampilkan halaman *tidak ditemukan* dengan status **404**.

### 🔴 Red

```java
@Test
void hapusAnggotaYangTidakAda() throws Exception {
    mockMvc.perform(post("/anggota/{id}/hapus", 0))
            .andExpect(status().isNotFound())
            .andExpect(view().name("tidak-ditemukan"));

    assertEquals(1, repository.count());
}
```

Dengan controller saat ini, test gagal:

```
Status expected:<404> but was:<302>
```

### 🟢 Green

Ubah method `hapus` menjadi:

```java
@PostMapping("/{id}/hapus")
public String hapus(@PathVariable("id") int id, HttpServletResponse response) {
    if (!layananAnggota.terdaftar(id)) {
        response.setStatus(HttpStatus.NOT_FOUND.value());
        return "tidak-ditemukan";
    }
    layananAnggota.hapus(id);
    return "redirect:/anggota";
}
```

Import:

```java
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PathVariable;
```

Lalu buat `templates/tidak-ditemukan.html`:

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <title>Tidak Ditemukan</title>
</head>
<body>
    <h2>Anggota tidak ditemukan</h2>
    <a th:href="@{/anggota}">Kembali</a>
</body>
</html>
```

Semua test lulus ✅.

:::tip
Halaman error sebaiknya memakai **status HTTP yang sesuai**. Menampilkan halaman error dengan status `200` membuat browser, alat monitoring, dan test menganggap request tersebut berhasil.
:::

## 3️⃣ Jalankan Aplikasi

```bash
mvn spring-boot:run
```

Buka http://localhost:8080/anggota. Dengan konfigurasi bawaan H2 di memori, data hilang ketika aplikasi dihentikan.
