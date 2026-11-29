---
sidebar_position: 5
---

# Java Standard Library

Seri ini membahas **Java Standard Library**, yaitu kumpulan class siap pakai yang sudah tersedia bersama JDK. Dengan memahaminya, kita tidak perlu menulis ulang hal yang sudah disediakan Java, misalnya mengolah tanggal, membaca file, atau mengirim request HTTP.

## Prasyarat

Pahami [Java Dasar](/java/java-dasar) dan [Java OOP](/java/java-oop) terlebih dahulu, terutama class, object, interface, dan exception handling.

Contoh pada seri ini membutuhkan **JDK 21 atau lebih baru**. Tidak ada library tambahan yang perlu diunduh.

## Tujuan Belajar

Setelah menyelesaikan seri ini, Anda diharapkan mampu:

* membaca dokumentasi API Java;
* mengolah teks, angka, serta tanggal dan waktu dengan class yang tepat;
* membaca dan menulis file;
* memakai utilitas seperti `Random`, `UUID`, `Base64`, dan `Properties`;
* mencatat log serta mengirim request HTTP;
* menggabungkan beberapa API dalam satu program.

## Isi Materi

| Modul | Materi |
| --- | --- |
| **1. Pengenalan** | Standard Library, package, module, dan dokumentasi API |
| **2. Object dan teks** | `Objects`, wrapper class, pengolahan teks, regular expression |
| **3. Angka dan format** | `BigInteger`, `BigDecimal`, format angka, `Locale` |
| **4. Tanggal dan waktu** | `java.time`, `Duration`, `Period`, zona waktu, `DateTimeFormatter` |
| **5. File dan I/O** | `Path`, `Files`, I/O stream, `Properties` |
| **6. Utilitas dan sistem** | `Random`, `UUID`, Base64, hashing, `System`, logging, HTTP Client |
| **7. Penerapan** | Mini project dan penutup |

## Yang Dibahas di Seri Lain

Beberapa bagian penting Standard Library dibahas pada seri tersendiri.

| Topik | Seri |
| --- | --- |
| `List`, `Set`, `Map`, dan struktur data lain | [Java Collection](/java/java-collection) |
| Functional interface dan `java.util.function` | [Java Lambda](/java/java-lambda) |
| `java.util.stream` | [Java Stream](/java/java-stream) |
| `String` dan `Math` tingkat dasar | [Java Dasar](/java/java-dasar) |

## Cara Menjalankan Contoh

Simpan setiap contoh yang memiliki `public class Main` ke file `Main.java`, termasuk baris `import`-nya, lalu jalankan:

```bash
javac Main.java
java Main
```

Contoh yang tidak memiliki `main` adalah potongan kode untuk menjelaskan satu konsep.

## Source Kode

Source kode seri tutorial Java dapat dilihat di [https://github.com/TimposuLabs](https://github.com/TimposuLabs).
