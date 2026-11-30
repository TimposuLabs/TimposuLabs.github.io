---
sidebar_position: 2
title: 'Apa itu Java?'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu mengenal sejarah, edisi, dan cara Java dijalankan.
:::

## Sejarah

Bahasa Pemrograman Java pertama kali dikembangkan oleh perusahaan Sun Microsystems, yang dibuat oleh James Gosling bersama timnya dan diperkenalkan ke publik pada tahun 1995. Bahasa Pemrograman ini awalnya bernama '*Oak*' tetapi karena masalah lisensi (nama tersebut sudah terdaftar oleh perusahaan lain), James Gosling dan timnya mengganti nama Oak menjadi Java.

|![James Gosling](/img/java/james-gosling.jpg "James Gosling")|
|:--:|
|<sup>_James Gosling_</sup>|

## Fitur Java

Java memiliki fitur:

* _Object oriented_, sederhana dan mudah dimengerti.
* Kuat dan aman.
* Netral terhadap arsitektur system (OS, Prosessor) dan bisa dijalankan di manapun.
* Kinerja yang tinggi.
* _Interpreted_, _threaded_ dan dinamis.

Pada tahun 2006 Sun Microsystems merilis sebagian besar source code Java menjadi _free_ dan _opensource_ dibawah lisensi GNU General Public License (GPL). Tahun 2007, Sun Microsystems menyelesaikan prosesnya, membuat semua source code inti Java menjadi free dan opensource, kecuali sebagian kecil kode yang hak ciptanya tidak dimiliki Sun Microsystems.

Pada tahun 2010 Sun Microsystems dibeli oleh Oracle.

## Versi Java

Jika melihat tabel perilisan Java, maka penamaan versi itu mengalami beberapa perubahan dari awalnya _JDK x.x_, menjadi _J2SE x.x_ kemudian menjadi _Java SE x.x_. Jika melihat jadwal perilisan Java dari versi 1 sampai versi 8, dirilis tiap beberapa tahun sekali, tetapi mulai dari versi 9 dirilis tiap 6 bulan sekali. Tetapi terdapat versi yang LTS (_Long Term Support_), yang mendapat dukungan update dan _security patch_ lebih lama dibanding versi non-LTS.

![Java Version](/img/java/java-version.png "Java Version")

Info selengkapnya lihat di [Wikipedia](https://en.wikipedia.org/wiki/Java_version_history) dan [EndOfLife](https://endoflife.date/java).

## Java _Platforms_ / Edisi

Saat ini Java memiliki setidaknya ada 3 platform:

1. **Java SE (_Java Standard Edition_)**, adalah teknologi standard Java yang ditujukan untuk mengembangkan aplikasi Java di desktop maupun di server.
2. **Java EE (_Java Enterprise Edition_)**, adalah teknologi Java yang ditujukan untuk pembuatan aplikasi skala besar (_enterprise_) yang dikembangkan dengan mengintegrasikan fitur-fitur yang selaras dengan kebutuhan industri, contohnya banyak dipakai di perusahaan-perusahaan skala besar seperti perbankan dll. Pada tahun 2017 Oracle menyerahkan __Java EE__ ke Eclipse Foundation, dan pada tahun 2018 namanya diganti menjadi __Jakarta EE__.
3. **Java ME (_Java Micro Edition_)**, adalah teknologi Java untuk  tujuan pembuatan aplikasi pada _Mobile Devices_ dan _Embedded Devices_. Contohnya untuk perangkat seperti micro-controllers, sensors, ATM, telepon seluler, TV set-top boxes, printers dll.

## Java Bisa Bikin Apa Saja?

Saat ini banyak perangkat yang menggunakan aplikasi yang dibuat menggunakan Java di antaranya:

1. Aplikasi Desktop.
2. Aplikasi Web.
3. Aplikasi Backend (contoh perusahaan yang menggunakannya: Netflix, Amazon, dan Alibaba).
4. Big Data (contoh Apache Hadoop, Apache Kafka, Elasticsearch dll)
5. Mobile App dan Android App.
6. Games (contoh Minecraft).
7. Embedded system app.
8. dll.

Bayangkan kita hanya perlu satu bahasa pemrograman tapi bisa membuat banyak jenis aplikasi.

![Applications of java](/img/java/Applications-of-Java.png "Applications of java")
_Sumber: https://softjourn.com/insights/is-java-still-used_

## Java Bisa _Running_ Dimana Saja?

Sejak awal rilis, memang Java dibuat untuk tujuan _cross platform_, agar bisa dijalankan di berbagai sistem operasi maupun perangkat. Itulah mengapa Java memiliki jargon *Write Once, Run Anywhere*. Semua itu bisa terjadi karena Java memiliki teknologi _Java Virtual Machine_ (JVM).

![Java Programming Model](/img/java/java_programming_flow.png "Java Programming Flow Model")

### Bytecode, Interpreter, dan JIT

Kode Java tidak langsung diterjemahkan menjadi instruksi untuk satu jenis komputer:

```mermaid
flowchart LR
    A[Source code<br/>.java] -->|javac| B[Bytecode<br/>.class]
    B --> C[JVM]
    C --> D[Berjalan di<br/>sistem operasi]
```

1. Compiler `javac` mengubah *source code* menjadi **bytecode**.
2. **JVM** menjalankan bytecode tersebut. Awalnya bytecode dapat dijalankan dengan cara **interpretasi**.
3. Bagian kode yang sering dijalankan dapat dikompilasi menjadi kode mesin oleh **JIT (*Just-In-Time*) compiler** agar lebih cepat.

## Kenapa Belajar Java?

Dari berbagai situs pembanding, bahasa pemrograman Java selalu masuk kedalam 5 besar bahasa pemrograman paling populer di dunia dalam kurun waktu 10 tahun terakhir. Banyak perusahaan baik skala kecil maupun besar menggunakan Java, hal ini dikarenakan kemampuan Java untuk membuat aplikasi segala sektor, baik itu untuk Desktop, Backend, Web, Android, Embedded Devices, Game dan lainnya. Selain itu ekosistem Java sudah besar dan kuat serta didukung oleh komunitas yang sudah besar.

[![TIOBE Programming Community Index](/img/java/index.png "TIOBE Programming Community Index")](https://www.tiobe.com/tiobe-index/)

## Logo Java

Logo Java pertama dibuat pada tahun 1996, logo Java diprototipekan sebagai cangkir kopi biru dengan uap merah di atasnya. Konon logo tersebut berasal dari kopi yang James Gosling dan timnya konsumsi, yang biji kopinya berasal dari pulau Jawa. 

![Logo Java](/img/java/java-logo.png "Logo Java")

:::caution
Tidak sedikit yang mengira Java adalah Javascript, padahal kedua bahasa pemrograman ini jelas berbeda.
:::

## Latihan

1. Jelaskan arti *Write Once, Run Anywhere* dengan kata-kata sendiri.
2. Sebutkan perbedaan *source code* dan *bytecode*.

## Referensi

* [https://u-next.com/blogs/java/history-of-java/](https://u-next.com/blogs/java/history-of-java/)
* [https://www.tiobe.com/tiobe-index/](https://www.tiobe.com/tiobe-index/)
* [https://docs.oracle.com/javase/8/embedded/develop-apps-platforms/overview.htm](https://docs.oracle.com/javase/8/embedded/develop-apps-platforms/overview.htm)
* [https://blogs.oracle.com/javamagazine/post/transition-from-java-ee-to-jakarta-ee](https://blogs.oracle.com/javamagazine/post/transition-from-java-ee-to-jakarta-ee)
* [https://www.tug.ca/articles/Volume12/V12N4/V12N4_Javier_Java.html](https://www.tug.ca/articles/Volume12/V12N4/V12N4_Javier_Java.html)
* [https://en.wikipedia.org/wiki/List_of_Java_virtual_machines](https://en.wikipedia.org/wiki/List_of_Java_virtual_machines)
* [https://softjourn.com/insights/is-java-still-used](https://softjourn.com/insights/is-java-still-used)
