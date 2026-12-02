---
sidebar_position: 4
title: 'Ringkasan dan Troubleshooting'
---

## ✅ Daftar Periksa Mengubah JAR Menjadi WAR

| # | Langkah | Berkas |
| --- | --- | --- |
| 1 | `<packaging>war</packaging>` | `pom.xml` |
| 2 | `spring-boot-starter-tomcat` dengan scope `provided` | `pom.xml` |
| 3 | `<finalName>` tanpa nomor versi (opsional, tetapi menentukan context path) | `pom.xml` |
| 4 | Class `ServletInitializer extends SpringBootServletInitializer` | Kode |
| 5 | Semua tautan di template memakai `@{...}` | Template |
| 6 | `mvn clean package`, salin `target/*.war` ke `webapps` | Terminal |

## 🆚 JAR vs WAR: Yang Berubah

| Hal | JAR | WAR di Tomcat eksternal |
| --- | --- | --- |
| Pintu masuk | `main()` | `SpringBootServletInitializer` |
| Port | `server.port` | `conf/server.xml` Tomcat |
| Context path | `server.servlet.context-path` | Nama berkas WAR (`ROOT.war` untuk `/`) |
| Log | Terminal aplikasi | `logs/` Tomcat (`catalina.*.log`, `localhost*.log`) |
| Menyalakan | `java -jar` | `catalina run` lalu salin WAR |

## 💥 Troubleshooting

| Gejala | Periksa |
| --- | --- |
| WAR terpasang tetapi semua alamat **404**, tanpa galat | `ServletInitializer` belum ada. Terbukti pada percobaan |
| 404 sesaat setelah mengganti WAR | Tomcat sedang deploy ulang. Tunggu log `has finished` |
| Alamat `/` menampilkan halaman bawaan Tomcat, bukan aplikasi Anda | Aplikasi berada di `/<nama-war>`. Gunakan `ROOT.war` untuk akar |
| CSS atau gambar tidak termuat, tampilan polos | Tautan ditulis `href="/css/..."` biasa. Pakai `th:href="@{/css/...}"` |
| `server.port` dan `server.servlet.context-path` tidak berpengaruh | Wajar: itu untuk Tomcat tertanam. Atur port di `server.xml`, dan context path lewat nama WAR |
| Aplikasi bentrok dengan class Tomcat saat startup | `spring-boot-starter-tomcat` belum `provided`, sehingga Tomcat tertanam ikut dikemas |
| Aplikasi tidak mau berjalan di Tomcat versi lama | Spring Boot 3 ke atas memakai `jakarta.*`. Butuh Tomcat 10.1 ke atas (Boot 4: Tomcat 11) |
| Perubahan tidak tampak setelah deploy | Folder `webapps/<nama>` lama masih ada atau cache browser. Hapus WAR dan foldernya, deploy ulang |
| Salah versi Java pada Tomcat | `JAVA_HOME` terlalu rendah dari versi kompilasi (`java.version`) |

Yang direproduksi pada percobaan: 404 tanpa `ServletInitializer`, 404 sesaat saat deploy ulang, aplikasi di `/<nama-war>` (dan `ROOT.war` untuk akar), serta properti `server.*` yang diabaikan. Baris lain adalah penyebab umum yang tidak dicoba satu per satu.

## ⚠️ Yang Tidak Diuji

* **JSP pada WAR.** Butuh dependency Jasper dan JSTL.
* **Tomcat 10.1** dan versi Tomcat lain selain 11.0.15.
* **Deploy lewat Tomcat Manager** (antarmuka web) atau lewat plugin Maven.
* **Server aplikasi lain** (Jetty, WildFly).
* **Konfigurasi HTTPS, pool koneksi pada `context.xml`**, dan variabel lingkungan produksi.
* **Systemd/service Windows** untuk Tomcat.

## 🏋️ Latihan

1. Ubah nama berkas menjadi `toko.war`, dan pastikan aplikasi tampil di `/toko`.
2. Tambahkan halaman kedua dengan tautan antarhalaman memakai `@{...}`, dan periksa tautannya di bawah `/toko`.
3. Ganti port Tomcat menjadi 8090 lewat `conf/server.xml`.
4. Pasang aplikasi yang memakai database ([seri registrasi pengguna](/spring/springboot/springboot-registrasi-user)) dan atur `DB_PASSWORD` pada lingkungan Tomcat.
5. Coba hapus `ServletInitializer`, dan amati kembali gejalanya.
