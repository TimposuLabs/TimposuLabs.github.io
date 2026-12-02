---
sidebar_position: 10
---

# Maven Crash Course

## 🤔 Apa itu Maven?

**Maven** adalah alat manajemen proyek. Kegunaan paling populernya: **mengelola build dan dependency**. Anda sudah memakainya di semua seri Spring sebelumnya lewat `pom.xml`. Seri ini menjelaskan apa yang sebenarnya terjadi di baliknya.

Fokusnya praktis: tugas Maven yang paling sering dipakai pada proyek harian. Ini bukan referensi lengkap dari A sampai Z. Untuk itu, buka [dokumentasi resmi Maven](https://maven.apache.org/guides/index.html).

## ✍️ Materi

1. Apa itu Maven dan struktur direktori standar.
2. POM dan koordinat proyek.
3. Mencari dependency.
4. Archetype.
5. Membuat project sederhana.
6. Membuat project aplikasi web.
7. Repository lokal dan Central.
8. Repository tambahan dan privat.
9. Ringkasan dan troubleshooting.

## 🖥️ Eclipse atau Terminal?

Kursus aslinya memakai Eclipse dengan plugin M2Eclipse. Seri ini memakai **terminal**, karena perintahnya sama di semua sistem operasi dan semua IDE. Hasilnya sama, dan project Maven bisa dibuka di Eclipse, IntelliJ IDEA, maupun NetBeans.

## 💻 Prasyarat

JDK dan Maven terpasang. Periksa dengan:

```bash
java -version
mvn -v
```

Kode dicoba dengan JDK 25, Maven **3.9.9**, dan Jetty **12.1.15**.
