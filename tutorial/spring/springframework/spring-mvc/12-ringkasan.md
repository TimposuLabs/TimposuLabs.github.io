---
sidebar_position: 12
title: 'Ringkasan dan Troubleshooting'
---

## 🎨 File Statis: CSS, JavaScript, dan Gambar

Karena `DispatcherServlet` dipetakan ke `/`, file statis perlu diatur. Taruh file di `src/main/webapp/assets/`, lalu tambahkan pada `WebConfig`:

```java
@Override
public void addResourceHandlers(ResourceHandlerRegistry registry) {
    registry.addResourceHandler("/assets/**").addResourceLocations("/assets/");
}
```

Import-nya `org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry`. Rujuk dari JSP:

```html
<link rel="stylesheet" href="<c:url value='/assets/gaya.css'/>">
```

## 📦 Membuat WAR

```bash
mvn package
```

Hasilnya `target/spring-mvc-dasar-1.0-SNAPSHOT.war`. File ini dipasang pada server yang mendukung **Servlet 6.1**, misalnya **Tomcat 11**. Penempatan di Tomcat tidak diuji pada seri ini.

## 💥 Troubleshooting

| Gejala | Periksa |
| --- | --- |
| `404` | Alamat, mapping di level class dan method, dan apakah package controller dipindai |
| `404` atau error view setelah controller jalan | Nama view dan lokasi file JSP |
| `400` | `@RequestParam` wajib tidak dikirim, atau urutan `BindingResult` salah |
| `405` | Metode HTTP tidak cocok, misalnya `GET` ke alamat `@PostMapping` |
| `Ambiguous mapping` saat start | Dua method memakai metode dan alamat yang sama |
| Halaman error saat menampilkan form | Nilai `modelAttribute` dan `path` pada tag form |
| Pesan validasi tidak muncul | `@Valid`, `BindingResult`, `<form:errors>`, dan dependency Hibernate Validator |
| Field tetap kosong setelah dikirim | Setter, nama `path`, dan daftar `setAllowedFields` |
| Port sudah dipakai | Jalankan dengan `-Djetty.http.port=8081` |

Baca log di terminal tempat `mvn jetty:run` berjalan. Penyebab utama biasanya ada pada `Caused by` paling bawah.

## 🔐 Daftar Periksa Keamanan

* **Escape** semua data pengguna saat ditampilkan, misalnya dengan `<c:out>`.
* **Batasi field** data binding, atau gunakan class khusus form.
* **Validasi di server**, termasuk nilai dari dropdown dan checkbox.
* Tambahkan **perlindungan CSRF** dan autentikasi, misalnya dengan Spring Security.
* Gunakan **HTTPS** di produksi.
* Jangan tampilkan *stack trace* kepada pengguna di produksi.

Contoh di seri ini belum memiliki autentikasi, CSRF, atau penyimpanan data.

## 🔗 Referensi

* [Dokumentasi resmi: Spring Web MVC](https://docs.spring.io/spring-framework/reference/web/webmvc.html)
* [Jakarta Bean Validation](https://beanvalidation.org/)
