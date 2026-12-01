---
sidebar_position: 10
title: 'Validasi Angka dan Pola'
---

Tambahkan **jumlah kursi** (1 sampai 5, wajib) dan **kode pos** (5 digit, boleh kosong).

## 👤 Class Lengkap

```java title="model/Peserta.java"
package com.timposulabs.springmvc.model;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.util.ArrayList;
import java.util.List;

public class Peserta {

    @NotBlank(message = "Nama wajib diisi")
    @Size(max = 50, message = "Nama maksimal 50 karakter")
    private String nama;

    private String email;
    private boolean terverifikasi;
    private String kota;
    private String tingkat;
    private List<String> minat = new ArrayList<>();

    @NotNull(message = "Jumlah kursi wajib diisi")
    @Min(value = 1, message = "Minimal 1 kursi")
    @Max(value = 5, message = "Maksimal 5 kursi")
    private Integer jumlahKursi;

    @Pattern(regexp = "[0-9]{5}", message = "Kode pos harus 5 digit")
    private String kodePos;

    public String getNama() {
        return nama;
    }

    public void setNama(String nama) {
        this.nama = nama;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public boolean isTerverifikasi() {
        return terverifikasi;
    }

    public void setTerverifikasi(boolean terverifikasi) {
        this.terverifikasi = terverifikasi;
    }

    public String getKota() {
        return kota;
    }

    public void setKota(String kota) {
        this.kota = kota;
    }

    public String getTingkat() {
        return tingkat;
    }

    public void setTingkat(String tingkat) {
        this.tingkat = tingkat;
    }

    public List<String> getMinat() {
        return minat;
    }

    public void setMinat(List<String> minat) {
        this.minat = minat;
    }

    public Integer getJumlahKursi() {
        return jumlahKursi;
    }

    public void setJumlahKursi(Integer jumlahKursi) {
        this.jumlahKursi = jumlahKursi;
    }

    public String getKodePos() {
        return kodePos;
    }

    public void setKodePos(String kodePos) {
        this.kodePos = kodePos;
    }
}
```

## 🔢 Mengapa Integer, Bukan int?

`int` tidak bisa bernilai `null`, sehingga tidak bisa menyatakan "belum diisi". Pada percobaan, field `int` yang dikirim kosong menimbulkan error **konversi tipe** dengan pesan teknis yang panjang.

Dengan **`Integer`**, input kosong menjadi `null`, lalu `@NotNull` memberi pesan yang jelas.

## 🧩 Pola dan Nilai Kosong

`@Pattern` **meloloskan `null`**, sehingga kode pos bersifat opsional. Namun teks kosong `""` **bukan** `null`.

Pada percobaan, kode pos kosong:

* **Lolos** jika `StringTrimmerEditor(true)` aktif, karena `""` diubah menjadi `null`.
* **Ditolak** tanpa editor tersebut.

Pola `[0-9]{5}` harus cocok dengan **seluruh** teks.

## 🎮 Controller

Perbarui daftar field yang boleh di-bind, dan pastikan `StringTrimmerEditor` terdaftar:

```java
binder.setAllowedFields("nama", "email", "kota", "tingkat", "minat",
        "jumlahKursi", "kodePos");
binder.registerCustomEditor(String.class, new StringTrimmerEditor(true));
```

Tambahkan di `peserta-form.jsp`, sebelum tombol:

```html
Jumlah kursi: <form:input path="jumlahKursi"/> <form:errors path="jumlahKursi" cssStyle="color:red"/>
<br>
Kode pos: <form:input path="kodePos"/> <form:errors path="kodePos" cssStyle="color:red"/>
<br>
```

## 💬 Pesan untuk Input Bukan Angka

Mengisi jumlah kursi dengan `abc` menimbulkan error **sebelum** aturan validasi berjalan, karena teks itu tidak bisa diubah menjadi angka. Pesan bawaannya teknis. Ganti lewat file pesan:

```properties title="messages.properties"
typeMismatch.peserta.jumlahKursi=Jumlah kursi harus berupa angka bulat
```

Simpan di `src/main/resources/`. Lalu daftarkan `MessageSource` pada `WebConfig`:

```java title="config/WebConfig.java"
package com.timposulabs.springmvc.config;

import org.springframework.context.MessageSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.support.ResourceBundleMessageSource;
import org.springframework.web.servlet.config.annotation.EnableWebMvc;
import org.springframework.web.servlet.config.annotation.ViewResolverRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
@EnableWebMvc
@ComponentScan("com.timposulabs.springmvc")
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void configureViewResolvers(ViewResolverRegistry registry) {
        registry.jsp("/WEB-INF/views/", ".jsp");
    }

    @Bean
    public MessageSource messageSource() {
        ResourceBundleMessageSource sumber = new ResourceBundleMessageSource();
        sumber.setBasename("messages");
        sumber.setDefaultEncoding("UTF-8");
        return sumber;
    }
}
```

Nama bean harus **`messageSource`**.

## 🕵️ Mencari Kode Pesan

Cetak `BindingResult` untuk melihat kode yang dicari Spring. Untuk kasus di atas, kodenya berurutan dari **paling spesifik**:

```text
typeMismatch.peserta.jumlahKursi
typeMismatch.jumlahKursi
typeMismatch.java.lang.Integer
typeMismatch
```

Gunakan kode umum jika satu pesan ingin dipakai untuk banyak field.
