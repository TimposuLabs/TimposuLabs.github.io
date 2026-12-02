---
sidebar_position: 3
title: 'Memasang WAR ke Tomcat'
---

## 1️⃣ Menyiapkan Tomcat

Unduh Apache Tomcat dari [tomcat.apache.org](https://tomcat.apache.org/) (paket zip atau tar.gz), lalu ekstrak. Struktur pentingnya:

```text
apache-tomcat-11.0.15/
├── bin/          catalina.bat, catalina.sh, startup.*, shutdown.*
├── conf/         server.xml (port dan konfigurasi)
├── logs/         catalina.*.log, localhost*.log
└── webapps/      tempat WAR dipasang
```

:::info Versi Tomcat
Spring Boot 4.0.1 memakai **Tomcat 11** (Servlet 6.1) sebagai Tomcat tertanam. Pada percobaan, dipakai **Tomcat 11.0.15**, versi yang sama. Pemasangan pada Tomcat 10.1 **tidak dicoba**. Tomcat versi lama (9 ke bawah) memakai `javax.*`, bukan `jakarta.*`, dan **tidak cocok** dengan Spring Boot 3 ke atas.
:::

Tomcat butuh Java. Pastikan `JAVA_HOME` menunjuk ke JDK yang sama dengan atau lebih baru dari versi tempat aplikasi dikompilasi (di sini JDK 21 atau lebih baru; pada percobaan JDK 25).

## 2️⃣ Menyalakan Tomcat

Jalankan dari folder `bin`:

| Sistem operasi | Perintah |
| --- | --- |
| Windows | `catalina.bat run` |
| Linux / macOS | `./catalina.sh run` |

`run` menjalankan Tomcat di terminal Anda (log langsung tampil, dan `Ctrl+C` menghentikannya). Pada log muncul:

```text
Starting ProtocolHandler ["http-nio-8080"]
Server startup in [2118] milliseconds
```

Membuka `http://localhost:8080/` menampilkan halaman bawaan Tomcat.

## 3️⃣ Memasang WAR

Cukup **salin** berkas WAR ke `webapps`:

```bash
cp target/halo-war.war apache-tomcat-11.0.15/webapps/
```

Tomcat memantau folder itu dan memasangnya otomatis. Di log:

```text
HostConfig.deployWAR Deploying web application archive [webapps\halo-war.war]
HostConfig.deployWAR Deployment of web application archive [webapps\halo-war.war] has finished in [4,xxx] ms
```

Spring Boot mulai, dan Tomcat membuat folder `webapps/halo-war/` berisi hasil ekstraksi WAR.

## 🌐 Context Path = Nama Berkas

Pada JAR, aplikasi berada di `/`. Pada WAR, aplikasi berada di **`/<nama berkas WAR>`**:

| Alamat | Hasil pada percobaan |
| --- | --- |
| `http://localhost:8080/halo-war/` | 200. Halaman tampil |
| `http://localhost:8080/halo-war/api/halo` | 200. `{"contextPath":"/halo-war","pesan":"Halo dari REST"}` |
| `http://localhost:8080/halo-war/css/gaya.css` | 200 |

Pada HTML yang dihasilkan, tautannya otomatis menyertakan context path:

```html
<link rel="stylesheet" href="/halo-war/css/gaya.css">
<p>Context path: <code>/halo-war</code></p>
<p><a href="/halo-war/api/halo">Panggil REST</a></p>
```

Ini berkat `th:href="@{...}"`. Jika tautan ditulis `href="/css/gaya.css"` biasa, ia menunjuk ke `/css/gaya.css` di server, dan **rusak** setelah aplikasi dipasang di bawah `/halo-war`.

Mengganti nama berkas mengganti context path: `toko.war` menjadi `/toko`.

### Aplikasi di Akar: ROOT.war

Agar aplikasi tampil di `/`, namai WAR-nya **`ROOT.war`** (huruf besar). Hapus dulu folder `webapps/ROOT` bawaan Tomcat, lalu salin:

```bash
rm -rf apache-tomcat-11.0.15/webapps/ROOT
cp target/halo-war.war apache-tomcat-11.0.15/webapps/ROOT.war
```

| Alamat | Hasil pada percobaan |
| --- | --- |
| `http://localhost:8080/` | 200. Halaman aplikasi, `Context path:` kosong |
| `http://localhost:8080/api/halo` | 200 |
| `http://localhost:8080/css/gaya.css` | 200 |

## ⚠️ Properti `server.*` Diabaikan

Ini sumber kebingungan yang paling umum. Pada `application.properties`, tambahkan:

```properties
server.port=9090
server.servlet.context-path=/aplikasi
```

Properti ini mengatur **Tomcat tertanam**. Pada WAR yang dipasang di Tomcat eksternal, Tomcat tertanam **tidak dipakai**. Hasil pada percobaan setelah WAR dibangun ulang dan dipasang:

| Alamat | Hasil |
| --- | --- |
| `http://localhost:8080/halo-war/api/halo` | **200**: tetap di port Tomcat dan nama berkas |
| `http://localhost:8080/aplikasi/api/halo` | **404**: `server.servlet.context-path` tidak berlaku |
| `http://localhost:9090/halo-war/api/halo` | **Tidak ada koneksi**: tidak ada yang mendengarkan port 9090 |

Port diatur di `conf/server.xml` milik Tomcat, dan context path oleh nama berkas WAR.

Di sisi lain, **berkas WAR yang sama tetap bisa dijalankan sendiri** dengan `java -jar`:

```bash
java -jar target/halo-war.war
```

Dengan cara itu, `server.*` berlaku lagi. Pada percobaan, `http://localhost:9090/aplikasi/api/halo` menjawab 200, sedangkan `/halo-war/api/halo` pada port itu 404.

## ♻️ Deploy Ulang

Mengganti berkas `halo-war.war` di `webapps` saat Tomcat menyala membuat Tomcat **mengganti** aplikasinya sendiri. Log menunjukkan:

```text
HostConfig.undeploy Undeploying context [/halo-war]
HostConfig.deployWAR Deploying web application archive [webapps\halo-war.war]
```

Selama proses itu (beberapa detik), alamat aplikasi bisa sementara menjawab 404. Pada percobaan, pengecekan yang dilakukan terlalu cepat memang sempat 404 sebelum akhirnya 200. Tunggu log `has finished`.

## 🧹 Menghapus Aplikasi

Hapus `halo-war.war` **dan** folder `halo-war` dari `webapps`. Jika hanya WAR yang dihapus saat Tomcat berjalan, Tomcat menghapus folder hasil ekstraksinya sendiri. Jika Tomcat mati, hapus keduanya secara manual, supaya tidak ada sisa aplikasi lama.

Bab terakhir merangkum dan membahas masalah yang sering muncul.
