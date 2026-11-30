---
sidebar_position: 1
title: 'Test Halaman Detail'
---

Di seri ini kita membuat **halaman detail anggota**: data anggota, rata-rata belanja per kategori, serta form untuk menambah dan menghapus transaksi.

Seri ini melanjutkan [TDD Fitur Transaksi Anggota](/spring/springboot-unit-test/tdd-transaksi-anggota/ringkasan-anggota) dan memakai teknik dari [MVC Controller Testing](/spring/springboot-unit-test/mvc-controller-testing/pengenalan-mockmvc).

| Request | Fungsi | Jika gagal |
| --- | --- | --- |
| `GET /anggota/{id}` | Halaman detail | `404` |
| `POST /anggota/{id}/transaksi` | Menambah transaksi | `404` atau `400` |
| `POST /transaksi/{id}/hapus` | Menghapus transaksi | `404` |

## 🔴 Red: Test Lebih Dulu

Buat `DetailAnggotaControllerTest.java`. Data uji dimuat dari [file properties](/spring/springboot-unit-test/sql-script-properties/inject-dan-refactor):

```java
@SpringBootTest
@AutoConfigureMockMvc
@TestPropertySource(locations = "classpath:application-integrasi.properties")
class DetailAnggotaControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private TransaksiRepository repository;

    @Autowired
    private JdbcTemplate jdbc;

    // Field @Value untuk SQL, sama seperti pada LayananTransaksiTest

    @BeforeEach
    void siapkanData() {
        jdbc.execute(sqlAnggotaTambah);
        jdbc.execute(sqlTransaksiTambahBuku);
        jdbc.execute(sqlTransaksiTambahAlatTulis);
        jdbc.execute(sqlTransaksiTambahElektronik);
    }

    @AfterEach
    void bersihkanData() {
        jdbc.execute(sqlTransaksiHapus);
        jdbc.execute(sqlAnggotaHapus);
        jdbc.execute(sqlTransaksiResetId);
        jdbc.execute(sqlAnggotaResetId);
    }

    @Test
    void halamanDetailAnggota() throws Exception {
        mockMvc.perform(get("/anggota/{id}", 1))
                .andExpect(status().isOk())
                .andExpect(view().name("detail-anggota"))
                .andExpect(model().attributeExists("ringkasan", "rataRata", "daftarKategori"))
                .andExpect(content().string(containsString("aco@example.com")))
                .andExpect(content().string(containsString("265000")));
    }

    @Test
    void detailAnggotaYangTidakAda() throws Exception {
        mockMvc.perform(get("/anggota/{id}", 0))
                .andExpect(status().isNotFound())
                .andExpect(view().name("tidak-ditemukan"));
    }

    @Test
    void rataRataPerKategori() throws Exception {
        jdbc.update("INSERT INTO transaksi (anggota_id, kategori, jumlah) VALUES (1, 'BUKU', 25000)");
        jdbc.update("DELETE FROM transaksi WHERE kategori = 'ELEKTRONIK'");

        mockMvc.perform(get("/anggota/{id}", 1))
                .andExpect(model().attribute("rataRata", hasEntry(Kategori.BUKU, "37500.00")))
                .andExpect(model().attribute("rataRata", hasEntry(Kategori.ALAT_TULIS, "15000.00")))
                .andExpect(model().attribute("rataRata", hasEntry(Kategori.ELEKTRONIK, "-")));
    }
}
```

Test `rataRataPerKategori` sengaja menyiapkan tiga kondisi: kategori dengan **dua** transaksi, **satu** transaksi, dan **tanpa** transaksi.

### 📦 Import

Daftar ini sudah mencakup test pada materi berikutnya:

```java
import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.hasEntry;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.model;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.redirectedUrl;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.view;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
```

## 🟢 Green: Controller

Buat `DetailAnggotaController.java`:

```java
package com.timposulabs.toko;

import jakarta.servlet.http.HttpServletResponse;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@Controller
public class DetailAnggotaController {

    private final LayananTransaksi layananTransaksi;
    private final LayananAnggota layananAnggota;
    private final LayananBelanja layananBelanja;

    public DetailAnggotaController(LayananTransaksi layananTransaksi,
                                   LayananAnggota layananAnggota,
                                   LayananBelanja layananBelanja) {
        this.layananTransaksi = layananTransaksi;
        this.layananAnggota = layananAnggota;
        this.layananBelanja = layananBelanja;
    }

    @GetMapping("/anggota/{id}")
    public String detail(@PathVariable("id") int id, Model model,
                         HttpServletResponse response) {
        Optional<RingkasanAnggota> ringkasan = layananTransaksi.ringkasan(id);
        if (ringkasan.isEmpty()) {
            return tidakDitemukan(response);
        }
        model.addAttribute("ringkasan", ringkasan.get());
        model.addAttribute("rataRata", rataRataPerKategori(ringkasan.get()));
        model.addAttribute("daftarKategori", Kategori.values());
        return "detail-anggota";
    }

    private String tidakDitemukan(HttpServletResponse response) {
        response.setStatus(HttpStatus.NOT_FOUND.value());
        return "tidak-ditemukan";
    }

    private Map<Kategori, String> rataRataPerKategori(RingkasanAnggota ringkasan) {
        Map<Kategori, String> hasil = new LinkedHashMap<>();
        for (Kategori kategori : Kategori.values()) {
            List<Integer> jumlah = ringkasan.daftarTransaksi().stream()
                    .filter(t -> t.getKategori() == kategori)
                    .map(Transaksi::getJumlah)
                    .toList();
            hasil.put(kategori, jumlah.isEmpty()
                    ? "-"
                    : String.format(Locale.ROOT, "%.2f", layananBelanja.hitungRataRata(jumlah)));
        }
        return hasil;
    }
}
```

* Kategori tanpa transaksi ditampilkan sebagai `-`, bukan `0`, agar tidak disalahartikan sebagai rata-rata nol.
* `Locale.ROOT` membuat format angkanya sama di komputer mana pun. Tanpa itu, pemisah desimal mengikuti pengaturan bahasa sistem, sehingga test bisa lulus di satu komputer dan gagal di komputer lain.
* `layananAnggota` dipakai pada materi berikutnya.

:::tip
Jika logika pengisian model mulai berulang, pindahkan ke **method `private` di controller**. Hindari mengirim objek `Model` ke service, karena service menjadi bergantung pada lapisan web dan lebih sulit diuji.
:::

## 🖼️ View

`templates/detail-anggota.html`:

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <title>Detail Anggota</title>
</head>
<body>
    <h2 th:text="${ringkasan.nama}"></h2>
    <p th:text="${ringkasan.email}"></p>
    <p>Total belanja: <span th:text="${ringkasan.totalBelanja}"></span></p>

    <h3>Rata-rata per Kategori</h3>
    <ul>
        <li th:each="item : ${rataRata}" th:text="${item.key + ': ' + item.value}"></li>
    </ul>

    <h3>Tambah Transaksi</h3>
    <form th:action="@{/anggota/{id}/transaksi(id=${ringkasan.id})}" method="post">
        <select name="kategori">
            <option th:each="k : ${daftarKategori}" th:value="${k}" th:text="${k}"></option>
        </select>
        <input type="number" name="jumlah" min="1" max="10000000" required />
        <button type="submit">Tambah</button>
    </form>

    <h3>Daftar Transaksi</h3>
    <table>
        <tr th:each="t : ${ringkasan.daftarTransaksi}">
            <td th:text="${t.kategori}"></td>
            <td th:text="${t.jumlah}"></td>
            <td>
                <form th:action="@{/transaksi/{id}/hapus(id=${t.id})}" method="post">
                    <button type="submit">Hapus</button>
                </form>
            </td>
        </tr>
    </table>

    <a th:href="@{/anggota}">Kembali</a>
</body>
</html>
```

Kemudian:

1. Di `tidak-ditemukan.html`, ubah judul `Anggota tidak ditemukan` menjadi **`Data tidak ditemukan`**, karena halaman ini juga dipakai untuk transaksi.
2. Di `anggota.html`, jadikan nama anggota sebagai tautan ke halaman detail:

```html
<td><a th:href="@{/anggota/{id}(id=${a.id})}" th:text="${a.nama}"></a></td>
```

Jalankan test. Ketiga test lulus ✅.

:::info
Validasi `min` dan `max` pada HTML hanya **membantu pengguna**. Request bisa dikirim tanpa browser, sehingga validasi di server tetap wajib ada.
:::
